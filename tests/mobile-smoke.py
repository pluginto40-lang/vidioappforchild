"""Run with: python -m http.server 8765 --bind 127.0.0.1; python tests/mobile-smoke.py."""
import os
from playwright.sync_api import expect, sync_playwright

base = os.getenv("APP_URL", "http://127.0.0.1:8765/")
api = """window.YT={PlayerState:{PLAYING:1,ENDED:0},Player:function(frame,c){
window.playerEvents=c.events; c.events.onReady();}};window.onYouTubeIframeAPIReady();"""
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
    page = browser.new_page(**p.devices["iPhone 13"], service_workers="block")
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    # Simulate YouTube callbacks, not real streaming. The app still creates the official iframe.
    page.route("https://www.youtube.com/iframe_api", lambda route: route.fulfill(
        status=200, content_type="text/javascript", body=api
    ))
    page.route("https://www.youtube-nocookie.com/**", lambda route: route.fulfill(status=200, body=""))
    page.goto(base, wait_until="domcontentloaded")
    for name in ("12~24개월", None, None, "한국어 단어·말하기"):
        if name:
            page.get_by_role("button", name=name, exact=False).first.click()
        action = "추천 영상 보기" if name == "한국어 단어·말하기" else "다음"
        page.get_by_role("button", name=action, exact=True).click()
    assert page.locator(".card").count() >= 10
    assert page.evaluate("document.documentElement.scrollWidth === window.innerWidth")
    cards = page.locator(".card")
    page.get_by_role("button", name="3편", exact=True).click()
    picked = [cards.nth(i) for i in (4, 1, 6)]
    assert page.locator("#start-selected").is_disabled()
    picked[0].click()
    picked[0].click()
    expect(page.locator("#queue-status")).to_contain_text("0/3")
    for card in picked:
        card.click()
    expect(page.locator("#selected-videos li")).to_have_text([c.locator("strong").inner_text() for c in picked])
    seconds = page.evaluate("""() => [4,1,6].map(i => {
      const {direct,related}=recommend(profile);return [...direct,...related][i].durationSeconds;
    })""")
    assert all(seconds), seconds
    length = page.evaluate("(seconds) => durationLabel(seconds)", sum(seconds))
    expect(page.locator("#queue-status")).to_have_text(f"3/3편 선택 · 총 {length}")
    cards.nth(8).click()
    expect(cards.nth(8)).to_have_attribute("aria-pressed", "false")
    expect(page.locator("#queue-status")).to_contain_text(f"총 {length}")
    titles = [c.locator("strong").inner_text() for c in picked]
    page.get_by_role("button", name="선택한 3편 재생").click()
    expect(page.locator(".now h1")).to_have_text(titles[0])
    source = page.locator("iframe#yt").get_attribute("src")
    assert source.startswith("https://www.youtube-nocookie.com/embed/")
    assert "playsinline=1" in source and "origin=" in source
    assert page.locator("iframe#yt").get_attribute("referrerpolicy") == "strict-origin-when-cross-origin"
    expect(page.locator("#notice")).to_contain_text("▶")
    page.wait_for_function("window.playerEvents !== undefined")
    page.evaluate("playerEvents.onError({data:153})")
    expect(page.locator("#notice")).to_contain_text("(153)")
    expect(page.get_by_role("button", name="다시 시도")).to_be_visible()
    assert page.evaluate("JSON.parse(localStorage.getItem('skipped') || '[]').length") == 0
    page.get_by_role("button", name="다시 시도").click()
    expect(page.locator("iframe#yt")).to_have_attribute("src", source)
    expect(page.locator("#notice")).not_to_contain_text("(153)")
    page.evaluate("playerEvents.onError({data:101})")
    expect(page.get_by_role("button", name="다음 선택 영상 보기")).to_be_visible()
    expect(page.get_by_role("button", name="다시 시도")).to_be_hidden()
    assert page.evaluate("JSON.parse(localStorage.getItem('skipped')).length") == 1
    page.get_by_role("button", name="다음 선택 영상 보기").click()
    expect(page.locator(".now h1")).to_have_text(titles[1])
    expect(page.locator("iframe#yt")).not_to_have_attribute("src", source)
    page.wait_for_function("!document.getElementById('notice').textContent.includes('여는 중')")
    page.evaluate("playerEvents.onStateChange({data:0})")
    expect(page.locator(".now h1")).to_have_text(titles[2])
    page.wait_for_function("!document.getElementById('notice').textContent.includes('여는 중')")
    page.evaluate("playerEvents.onStateChange({data:0})")
    expect(page.get_by_role("heading", name="오늘은 여기까지")).to_be_visible()
    assert not errors, errors
    print("Mobile questionnaire, recommendation, official embed URL, 153/retry, blocked video/skip and session end passed.")

    offline_api = browser.new_page(**p.devices["iPhone 13"], service_workers="block")
    offline_api.route("https://www.youtube.com/iframe_api", lambda route: route.abort())
    offline_api.route("https://www.youtube-nocookie.com/**", lambda route: route.fulfill(status=200, body=""))
    offline_api.add_init_script("""localStorage.setItem('profile', JSON.stringify(
      {age:'12~24개월',helps:['한국어 단어·말하기'],problems:[],etc:{}}));""")
    offline_api.goto(base, wait_until="domcontentloaded")
    offline_api.locator(".card").first.click()
    offline_api.get_by_role("button", name="선택한 1편 재생").click()
    expect(offline_api.locator("#notice")).to_contain_text("인터넷 연결")
    expect(offline_api.get_by_role("button", name="다시 시도")).to_be_visible()
    offline_api.unroute("https://www.youtube.com/iframe_api")
    offline_api.route("https://www.youtube.com/iframe_api", lambda route: route.fulfill(
        status=200, content_type="text/javascript", body=api
    ))
    offline_api.get_by_role("button", name="다시 시도").click()
    offline_api.wait_for_function("window.playerEvents !== undefined")
    expect(offline_api.locator("#notice")).to_contain_text("▶")
    print("Temporary YouTube API failure and retry passed.")
