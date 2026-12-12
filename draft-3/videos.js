// 영상 목록은 이 파일 하나에서 관리합니다.
// 해당 분류의 [ ] 안에 한 줄씩 추가하세요.
// { title: "영상 제목", url: "유튜브 주소", language: "ko", source: "제목과 주소를 확인한 출처" },
// 영어는 language: "en" 으로 쓰고 '영어 노출, 영어 동요' 분류에만 넣습니다.
// durationSeconds: 86 처럼 확인한 영상 길이를 초 단위로 적습니다. 길이를 확인할 수 없다면 등록하지 않습니다.
// ages: ["12~24개월"] 을 추가하면 나이를 제한합니다. 생략하면 모든 나이에 표시됩니다.
// 분류별 서로 다른 직접 영상 6편 이상 + 연관 영상 최대 4편으로 최소 10편을 구성합니다.
// source는 제목·주소의 확인 출처입니다. 실제 재생 가능 여부는 유튜브 설정에 따라 바뀔 수 있습니다.

const VIDEOS = {
  "한국어 단어·말하기": [
    {
      "title": "곰 세 마리",
      "url": "https://www.youtube.com/watch?v=L6_y2KvGNts",
      "durationSeconds": 86,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=L6_y2KvGNts"
    },
    {
      "title": "머리 어깨 무릎 발 · 한글 단어 놀이",
      "url": "https://www.youtube.com/watch?v=i_xeXXEd5R4",
      "durationSeconds": 83,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=i_xeXXEd5R4"
    },
    {
      "title": "머리 어깨 무릎 발! · 호기와 노래해요",
      "url": "https://www.youtube.com/watch?v=5fP1lCU_mwY",
      "durationSeconds": 193,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=5fP1lCU_mwY"
    },
    {
      "title": "나 | 나처럼 해 봐요",
      "url": "https://www.youtube.com/watch?v=q-jHQIUB69s",
      "durationSeconds": 97,
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=758"
    },
    {
      "title": "라 | 라라라 고릴라",
      "url": "https://www.youtube.com/watch?v=sBedYhm1Dgo",
      "durationSeconds": 102,
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=758"
    },
    {
      "title": "마 | 마법사가 마수리",
      "url": "https://www.youtube.com/watch?v=OBDHIB4gmdE",
      "durationSeconds": 117,
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=758"
    },
    {
      "title": "바 | 바다의 왕자 바다사자",
      "url": "https://www.youtube.com/watch?v=wrccK17KE7o",
      "durationSeconds": 100,
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=758"
    },
    {
      "title": "가나다 말놀이 | 핑크퐁 한글송",
      "url": "https://www.youtube.com/watch?v=SEup-OklVTo",
      "durationSeconds": 151,
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=758"
    },
    {
      "title": "다섯 가지 감각",
      "url": "https://www.youtube.com/watch?v=Vr7YVDiDTjQ",
      "durationSeconds": 83,
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPeXHiv7gjfu_I8SQk0Pzhw",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "사",
      "url": "https://www.youtube.com/watch?v=Qnwrhbke4EA",
      "durationSeconds": 114,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=Qnwrhbke4EA",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "자",
      "url": "https://www.youtube.com/watch?v=c3XMVcoNX2U",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=c3XMVcoNX2U",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 95,
      "durationSource": "https://www.youtube.com/watch?v=c3XMVcoNX2U"
    },
    {
      "title": "차",
      "url": "https://www.youtube.com/watch?v=YPl3ICQISKQ",
      "durationSeconds": 116,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=YPl3ICQISKQ",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "가",
      "url": "https://www.youtube.com/watch?v=5gL8MBcJbyU",
      "durationSeconds": 87,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=5gL8MBcJbyU",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "매일매일 가나다",
      "url": "https://www.youtube.com/watch?v=FV4A85PX_90",
      "durationSeconds": 92,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=FV4A85PX_90",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "파",
      "url": "https://www.youtube.com/watch?v=Wx-KAAe5zKc",
      "durationSeconds": 87,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=Wx-KAAe5zKc",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "타",
      "url": "https://www.youtube.com/watch?v=qJfiEQrg35A",
      "durationSeconds": 105,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=qJfiEQrg35A",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {"title":"예쁜 아기 곰","url":"https://www.youtube.com/watch?v=DPgTQnsVy-M","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=768","publisher":"린이키즈","durationSeconds":55,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"ㄱㄴㄷ 한글과 동물 이름 배우기 한글공부","url":"https://www.youtube.com/watch?v=aGBVckVKWIM","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=832","publisher":"HOTSON KIDS TV핫슨키즈티비","durationSeconds":392,"ages":["3~5세"]},
    {"title":"요일 송","url":"https://www.youtube.com/watch?v=EAsfQRenaMU","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=833","publisher":"누리놀이","durationSeconds":60,"ages":["3~5세"]},
    {"title":"청개구리","url":"https://www.youtube.com/watch?v=Bhb5DovdzvA","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=756","publisher":"핑크퐁","durationSeconds":195,"ages":["3~5세"]},
    {"title":"아기 돼지 삼형제","url":"https://www.youtube.com/watch?v=0asHYnO-EFs","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=768","publisher":"린이키즈","durationSeconds":60,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"한글공부 한글놀이 모음21자","url":"https://www.youtube.com/watch?v=FcstR-qj1sM","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=832","publisher":"HOTSON KIDS TV핫슨키즈티비","durationSeconds":218,"ages":["3~5세"]},
    {"title":"자린고비와 달랑곱재기","url":"https://www.youtube.com/watch?v=fXfRVCLR9Zg","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=756","publisher":"핑크퐁","durationSeconds":235,"ages":["3~5세"]},
    {"title":"그런 집 보았니?","url":"https://www.youtube.com/watch?v=JFvoUp5mvMs","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=768","publisher":"린이키즈","durationSeconds":92,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"과일과 채소 한글공부 한국어 - fruits and vegetables","url":"https://www.youtube.com/watch?v=32Sx4BO8MzA","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=832","publisher":"HOTSON KIDS TV핫슨키즈티비","durationSeconds":513,"ages":["3~5세"]},
    {"title":"개와 고양이","url":"https://www.youtube.com/watch?v=j5_0BaMNpqw","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=756","publisher":"핑크퐁","durationSeconds":255,"ages":["3~5세"]},
    {"title":"한글 낱말 · 탈것","url":"https://www.youtube.com/watch?v=WJ66wAN2-ho","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=832","publisher":"HOTSON KIDS TV핫슨키즈티비","durationSeconds":164,"ages":["3~5세"]},
    {"title":"토끼의 재판","url":"https://www.youtube.com/watch?v=T4cENiatmKs","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=756","publisher":"핑크퐁","durationSeconds":223,"ages":["3~5세"]},
    {"title":"동물과 동물 소리와 함께하는 한글 ㄱ ㄴ ㄷ","url":"https://www.youtube.com/watch?v=hO6Q4HXhj8g","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=832","publisher":"HOTSON KIDS TV핫슨키즈티비","durationSeconds":329,"ages":["3~5세"]},
    {"title":"요술 맷돌","url":"https://www.youtube.com/watch?v=a1xrd0lSnQA","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=756","publisher":"핑크퐁","durationSeconds":224,"ages":["3~5세"]},
    {"title":"한글공부 읽기 쓰기","url":"https://www.youtube.com/watch?v=lu2-q-UfFVA","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=832","publisher":"HOTSON KIDS TV핫슨키즈티비","durationSeconds":710,"ages":["3~5세"]},
    {"title":"학과 공작새","url":"https://www.youtube.com/watch?v=FqReuPbhTjg","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=756","publisher":"핑크퐁","durationSeconds":218,"ages":["3~5세"]},
    {"title":"어린이 한글쓰기","url":"https://www.youtube.com/watch?v=gE6L82vOOk8","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=832","publisher":"HOTSON KIDS TV핫슨키즈티비","durationSeconds":437,"ages":["3~5세"]},
    {"title":"고양이 목에 방울달기","url":"https://www.youtube.com/watch?v=VrLLVCltEr0","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=756","publisher":"핑크퐁","durationSeconds":128,"ages":["3~5세"]},
    {"title":"어린이 한글교육","url":"https://www.youtube.com/watch?v=GMF3kNhlUR0","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=832","publisher":"HOTSON KIDS TV핫슨키즈티비","durationSeconds":156,"ages":["3~5세"]},
    {"title":"커다란 순무","url":"https://www.youtube.com/watch?v=De81c6CJfIk","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=756","publisher":"핑크퐁","durationSeconds":289,"ages":["3~5세"]},
    {"title":"한글공부 한글놀이","url":"https://www.youtube.com/watch?v=hJelU6n1qvQ","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=832","publisher":"HOTSON KIDS TV핫슨키즈티비","durationSeconds":174,"ages":["3~5세"]},
    {"title":"구둣방 할아버지와 꼬마 요정","url":"https://www.youtube.com/watch?v=NemYElQaTSo","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=756","publisher":"핑크퐁","durationSeconds":350,"ages":["3~5세"]},
    {"title":"한글 낱말 · 모음 자음","url":"https://www.youtube.com/watch?v=VbCc1__GRts","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=832","publisher":"HOTSON KIDS TV핫슨키즈티비","durationSeconds":277,"ages":["3~5세"]},
    {"title":"행복한 왕자","url":"https://www.youtube.com/watch?v=LzM9tmEo1Og","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=756","publisher":"핑크퐁","durationSeconds":370,"ages":["3~5세"]},
    {"title":"한글공부 별자리","url":"https://www.youtube.com/watch?v=kwn6Z4TzOf0","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=832","publisher":"HOTSON KIDS TV핫슨키즈티비","durationSeconds":217,"ages":["3~5세"]},
    {"title":"백조 왕자","url":"https://www.youtube.com/watch?v=YKLBqXUxmTQ","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=756","publisher":"핑크퐁","durationSeconds":307,"ages":["3~5세"]},
    {"title":"한글 낱말 · 여러 직업","url":"https://www.youtube.com/watch?v=OkE7xhMybEI","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=832","publisher":"HOTSON KIDS TV핫슨키즈티비","durationSeconds":191,"ages":["3~5세"]},
    {"title":"톰토미 한글송","url":"https://www.youtube.com/watch?v=Hn-d2hrVPiY","language":"ko","durationSeconds":87,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=783","publisher":"톰토미","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=783"}
  ],
  "영어 노출, 영어 동요": [
    {
      "title": "Hello Hello! (Super Simple Puppets)",
      "url": "https://www.youtube.com/watch?v=dNBC8jQFgHo",
      "durationSeconds": 81,
      "language": "en",
      "source": "https://www.youtube.com/watch?v=dNBC8jQFgHo"
    },
    {
      "title": "Hello! (Super Simple Puppets)",
      "url": "https://www.youtube.com/watch?v=32ysrBC6B6k",
      "durationSeconds": 84,
      "language": "en",
      "source": "https://www.youtube.com/watch?v=32ysrBC6B6k"
    },
    {
      "title": "Open Shut Them (Noodle & Pals)",
      "url": "https://www.youtube.com/watch?v=hXxHonmYz6c",
      "durationSeconds": 151,
      "language": "en",
      "source": "https://www.youtube.com/watch?v=hXxHonmYz6c"
    },
    {
      "title": "Open Shut Them (& Other Opposites)",
      "url": "https://www.youtube.com/watch?v=M55R32lQvLg",
      "durationSeconds": 160,
      "language": "en",
      "source": "https://www.youtube.com/watch?v=M55R32lQvLg"
    },
    {
      "title": "Five Little Ducks",
      "url": "https://www.youtube.com/watch?v=pZw9veQ76fo",
      "durationSeconds": 174,
      "language": "en",
      "source": "https://www.youtube.com/watch?v=pZw9veQ76fo"
    },
    {
      "title": "Twinkle Twinkle Little Star",
      "url": "https://www.youtube.com/watch?v=yCjJyiqpAuU",
      "durationSeconds": 154,
      "language": "en",
      "source": "https://www.youtube.com/watch?v=yCjJyiqpAuU"
    },
    {
      "title": "Do You Like Broccoli Ice Cream?",
      "url": "https://www.youtube.com/watch?v=frN3nvhIHUk",
      "durationSeconds": 163,
      "language": "en",
      "source": "https://www.youtube.com/watch?v=frN3nvhIHUk"
    },
    {
      "title": "Head Shoulders Knees & Toes (Sing It)",
      "url": "https://www.youtube.com/watch?v=ZanHgPprl-0",
      "durationSeconds": 61,
      "language": "en",
      "source": "https://www.youtube.com/watch?v=ZanHgPprl-0"
    },
    {
      "title": "Head Shoulders Knees & Toes (Learn It)",
      "url": "https://www.youtube.com/watch?v=lMQcwNZVUO8",
      "durationSeconds": 71,
      "language": "en",
      "source": "https://www.youtube.com/watch?v=lMQcwNZVUO8"
    },
    {
      "title": "Walking In The Jungle (Noodle & Pals)",
      "url": "https://www.youtube.com/watch?v=HRWduGnuH-4",
      "durationSeconds": 2964,
      "language": "en",
      "source": "https://www.youtube.com/watch?v=HRWduGnuH-4"
    },
    {
      "title": "Walking In The Jungle",
      "url": "https://www.youtube.com/watch?v=GoSq-yZcJ-4",
      "durationSeconds": 205,
      "language": "en",
      "source": "https://www.youtube.com/watch?v=GoSq-yZcJ-4"
    },
    {
      "title": "If You're Happy",
      "url": "https://www.youtube.com/watch?v=l4WNrvVjiTw",
      "durationSeconds": 124,
      "language": "en",
      "source": "https://www.youtube.com/watch?v=l4WNrvVjiTw"
    },
    {
      "title": "I See Something Blue",
      "url": "https://www.youtube.com/watch?v=jYAWf8Y91hA",
      "durationSeconds": 183,
      "language": "en",
      "source": "https://www.youtube.com/watch?v=jYAWf8Y91hA"
    },
    {
      "title": "One Little Finger",
      "url": "https://www.youtube.com/watch?v=eBVqcTEC3zQ",
      "durationSeconds": 145,
      "language": "en",
      "source": "https://www.youtube.com/watch?v=eBVqcTEC3zQ"
    },
    {"title":"ABC 송","url":"https://www.youtube.com/watch?v=JBvlYdEm2Ng","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=828","publisher":"규리야 놀자!","durationSeconds":245,"ages":["3~5세"]},
    {"title":"Hello! How are you?","url":"https://www.youtube.com/watch?v=ez364YeFGkc","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=814","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":52,"ages":["24~36개월","3~5세"]},
    {"title":"ABC Alphabet A to Z","url":"https://www.youtube.com/watch?v=8AjrcBIkGOQ","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=831","publisher":"HOTSON KIDS TV핫슨키즈티비","durationSeconds":152,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"Baa, Baa, Black Sheep","url":"https://www.youtube.com/watch?v=iclS0DwbStU","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=757","publisher":"핑크퐁 (인기 동요・동화)","durationSeconds":92,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"Baa Baa Black Sheep","url":"https://www.youtube.com/watch?v=yjWUDlgMmF8","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=719","publisher":"Super JoJo-인기동요","durationSeconds":145,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"Phonics A · an, ap, at","url":"https://www.youtube.com/watch?v=Ap-7hI1mcxM","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=828","publisher":"규리야 놀자!","durationSeconds":250,"ages":["3~5세"]},
    {"title":"What is your name?","url":"https://www.youtube.com/watch?v=TEVRkY88Gwc","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=814","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":70,"ages":["24~36개월","3~5세"]},
    {"title":"Counting 1 to 10","url":"https://www.youtube.com/watch?v=0ijAYDaZrNQ","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=831","publisher":"HOTSON KIDS TV핫슨키즈티비","durationSeconds":136,"ages":["24~36개월","3~5세"]},
    {"title":"This Little Piggy","url":"https://www.youtube.com/watch?v=jC9ng-3uA7g","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=757","publisher":"핑크퐁 (인기 동요・동화)","durationSeconds":101,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"The Wheels on the Bus","url":"https://www.youtube.com/watch?v=8XYAEfkKpyE","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=719","publisher":"Super JoJo-인기동요","durationSeconds":147,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"Phonics E · ed, en, et","url":"https://www.youtube.com/watch?v=oIIrjpeV0F8","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=828","publisher":"규리야 놀자!","durationSeconds":240,"ages":["3~5세"]},
    {"title":"What is this?","url":"https://www.youtube.com/watch?v=sW9mbFVGCx8","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=814","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":58,"ages":["24~36개월","3~5세"]},
    {"title":"Animal Alphabet","url":"https://www.youtube.com/watch?v=5KaDvMsaExc","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=831","publisher":"HOTSON KIDS TV핫슨키즈티비","durationSeconds":139,"ages":["24~36개월","3~5세"]},
    {"title":"Little Bo-Peep","url":"https://www.youtube.com/watch?v=GsBJti4rU8o","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=757","publisher":"핑크퐁 (인기 동요・동화)","durationSeconds":87,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"If You’re Happy and You Know It","url":"https://www.youtube.com/watch?v=ZzDkZaUQoOM","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=719","publisher":"Super JoJo-인기동요","durationSeconds":154,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"Phonics I · in, ig, ing","url":"https://www.youtube.com/watch?v=SuzFVQm6-p4","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=828","publisher":"규리야 놀자!","durationSeconds":241,"ages":["3~5세"]},
    {"title":"Let’s play!","url":"https://www.youtube.com/watch?v=38UO_0gBvLI","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=814","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":64,"ages":["24~36개월","3~5세"]},
    {"title":"Musical Instruments A to Z","url":"https://www.youtube.com/watch?v=gljeqMva87Q","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=831","publisher":"HOTSON KIDS TV핫슨키즈티비","durationSeconds":162,"ages":["24~36개월","3~5세"]},
    {"title":"Where Is Daddy?","url":"https://www.youtube.com/watch?v=7c01rSMO2Uk","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=757","publisher":"핑크퐁 (인기 동요・동화)","durationSeconds":130,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"Hokey Pokey (아기양과 율동)","url":"https://www.youtube.com/watch?v=gkd6jqaAvkw","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=719","publisher":"Super JoJo-인기동요","durationSeconds":121,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"Phonics O · og, ot, ock","url":"https://www.youtube.com/watch?v=JOqCVqTpz8c","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=828","publisher":"규리야 놀자!","durationSeconds":237,"ages":["3~5세"]},
    {"title":"Sit down. Be quiet!","url":"https://www.youtube.com/watch?v=5gnkI-eB_EM","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=814","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":53,"ages":["24~36개월","3~5세"]},
    {"title":"Fruits and Vegetables","url":"https://www.youtube.com/watch?v=7CdtjI8UjnU","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=831","publisher":"HOTSON KIDS TV핫슨키즈티비","durationSeconds":136,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"Teddy Bear","url":"https://www.youtube.com/watch?v=4pAG582Vbqw","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=757","publisher":"핑크퐁 (인기 동요・동화)","durationSeconds":91,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"Itsy Bitsy Spider (율동)","url":"https://www.youtube.com/watch?v=Q57nFyOt_xQ","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=719","publisher":"Super JoJo-인기동요","durationSeconds":111,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"Phonics A–E","url":"https://www.youtube.com/watch?v=UNk5yK7aWCQ","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=828","publisher":"규리야 놀자!","durationSeconds":404,"ages":["3~5세"]},
    {"title":"What color is this?","url":"https://www.youtube.com/watch?v=Gw8nERIC7i4","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=814","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":70,"ages":["24~36개월","3~5세"]},
    {"title":"Vehicles","url":"https://www.youtube.com/watch?v=wRAcyD3omeI","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=831","publisher":"HOTSON KIDS TV핫슨키즈티비","durationSeconds":146,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"Good Morning","url":"https://www.youtube.com/watch?v=Xv7sO16Dzt8","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=757","publisher":"핑크퐁 (인기 동요・동화)","durationSeconds":119,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"Phonics F–K","url":"https://www.youtube.com/watch?v=eMOOQB6y5d8","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=828","publisher":"규리야 놀자!","durationSeconds":371,"ages":["3~5세"]},
    {"title":"How old are you?","url":"https://www.youtube.com/watch?v=sYTApQxTsyY","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=814","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":56,"ages":["24~36개월","3~5세"]},
    {"title":"Parts of the Body","url":"https://www.youtube.com/watch?v=1Hc6RT4HOb4","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=831","publisher":"HOTSON KIDS TV핫슨키즈티비","durationSeconds":127,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"Hickory, Dickory, Dock","url":"https://www.youtube.com/watch?v=PJ2YuVQ3wtk","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=757","publisher":"핑크퐁 (인기 동요・동화)","durationSeconds":65,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"Phonics L–P","url":"https://www.youtube.com/watch?v=-0ImILFg89U","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=828","publisher":"규리야 놀자!","durationSeconds":300,"ages":["3~5세"]},
    {"title":"She is my mother.","url":"https://www.youtube.com/watch?v=81jg2nLxuPw","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=814","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":50,"ages":["24~36개월","3~5세"]},
    {"title":"Sea Animals","url":"https://www.youtube.com/watch?v=t0UhJ9-R7xo","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=831","publisher":"HOTSON KIDS TV핫슨키즈티비","durationSeconds":145,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"ABC","url":"https://www.youtube.com/watch?v=jf6Qai6PDUQ","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=757","publisher":"핑크퐁 (인기 동요・동화)","durationSeconds":81,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"Phonics Q–S","url":"https://www.youtube.com/watch?v=gVhEIGdz-zU","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=828","publisher":"규리야 놀자!","durationSeconds":185,"ages":["3~5세"]},
    {"title":"Good-bye! See you tomorrow.","url":"https://www.youtube.com/watch?v=gzGRck3Su_s","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=814","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":56,"ages":["24~36개월","3~5세"]},
    {"title":"Jobs","url":"https://www.youtube.com/watch?v=IlDMe2oPQWg","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=831","publisher":"HOTSON KIDS TV핫슨키즈티비","durationSeconds":159,"ages":["24~36개월","3~5세"]},
    {"title":"The Bremen Town Musicians","url":"https://www.youtube.com/watch?v=yo-sInkKwS4","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=756","publisher":"핑크퐁 (인기 동요・동화)","durationSeconds":691,"ages":["3~5세"]},
    {"title":"Phonics T–V","url":"https://www.youtube.com/watch?v=HluyP9eNu5Q","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=828","publisher":"규리야 놀자!","durationSeconds":190,"ages":["3~5세"]},
    {"title":"Water, please.","url":"https://www.youtube.com/watch?v=eOBjoLQu5AU","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=814","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":75,"ages":["24~36개월","3~5세"]},
    {"title":"Clothing","url":"https://www.youtube.com/watch?v=D5H_ahJYbws","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=831","publisher":"HOTSON KIDS TV핫슨키즈티비","durationSeconds":104,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"The Gingerbread Man","url":"https://www.youtube.com/watch?v=Roa-vQ0qrE8","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=756","publisher":"핑크퐁 (인기 동요・동화)","durationSeconds":561,"ages":["3~5세"]},
    {"title":"Phonics W–Z","url":"https://www.youtube.com/watch?v=LJ-dzqugLZ4","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=828","publisher":"규리야 놀자!","durationSeconds":191,"ages":["3~5세"]},
    {"title":"5가지 영어 기초표현 #1","url":"https://www.youtube.com/watch?v=tVYYsw4OI7s","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=814","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":501,"ages":["3~5세"]},
    {"title":"Accessories","url":"https://www.youtube.com/watch?v=blXsPOJ22tY","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=831","publisher":"HOTSON KIDS TV핫슨키즈티비","durationSeconds":126,"ages":["24~36개월","3~5세"]},
    {"title":"The Shoemaker and the Elves","url":"https://www.youtube.com/watch?v=zqEYRUMtSRw","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=756","publisher":"핑크퐁 (인기 동요・동화)","durationSeconds":682,"ages":["3~5세"]},
    {"title":"5가지 영어 기초표현 #2","url":"https://www.youtube.com/watch?v=Ld7NgVA79l0","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=814","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":571,"ages":["3~5세"]},
    {"title":"Constellations","url":"https://www.youtube.com/watch?v=B_uqgUz8a0w","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=831","publisher":"HOTSON KIDS TV핫슨키즈티비","durationSeconds":140,"ages":["24~36개월","3~5세"]},
    {"title":"The Sleeping Beauty","url":"https://www.youtube.com/watch?v=FbOcEYX9xJ4","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=756","publisher":"핑크퐁 (인기 동요・동화)","durationSeconds":561,"ages":["3~5세"]},
    {"title":"5가지 영어 기초표현 #4","url":"https://www.youtube.com/watch?v=XwaxCn8y744","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=814","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":562,"ages":["3~5세"]},
    {"title":"Planets and Space","url":"https://www.youtube.com/watch?v=T-mJPlQEXDI","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=831","publisher":"HOTSON KIDS TV핫슨키즈티비","durationSeconds":109,"ages":["24~36개월","3~5세"]},
    {"title":"Cinderella (Musical)","url":"https://www.youtube.com/watch?v=Mwm2p75vqbU","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=756","publisher":"핑크퐁 (인기 동요・동화)","durationSeconds":615,"ages":["3~5세"]},
    {"title":"Peter Rabbit 1-1","url":"https://www.youtube.com/watch?v=1Mjh2bx0ysY","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=813","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":153,"ages":["3~5세"]},
    {"title":"Classroom Things","url":"https://www.youtube.com/watch?v=-ZgaBTPeCR8","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=831","publisher":"HOTSON KIDS TV핫슨키즈티비","durationSeconds":116,"ages":["24~36개월","3~5세"]},
    {"title":"Little Red Riding Hood","url":"https://www.youtube.com/watch?v=iNWQMYVqnao","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=756","publisher":"핑크퐁 (인기 동요・동화)","durationSeconds":671,"ages":["3~5세"]},
    {"title":"Peter Rabbit 1-2","url":"https://www.youtube.com/watch?v=vVoUo-78-3k","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=813","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":191,"ages":["3~5세"]},
    {"title":"Kitchen Things","url":"https://www.youtube.com/watch?v=RPiNM86Y8f8","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=831","publisher":"HOTSON KIDS TV핫슨키즈티비","durationSeconds":113,"ages":["24~36개월","3~5세"]},
    {"title":"Pinocchio","url":"https://www.youtube.com/watch?v=jrRu4MYok6s","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=756","publisher":"핑크퐁 (인기 동요・동화)","durationSeconds":680,"ages":["3~5세"]},
    {"title":"Peter Rabbit 1-3","url":"https://www.youtube.com/watch?v=rWkFEI8VMmw","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=813","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":163,"ages":["3~5세"]},
    {"title":"Peter Rabbit 1-4","url":"https://www.youtube.com/watch?v=RQ1sZYE49Bc","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=813","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":231,"ages":["3~5세"]},
    {"title":"Peter Rabbit & Benjamin 1","url":"https://www.youtube.com/watch?v=tGHPQJ87Zak","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=813","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":171,"ages":["3~5세"]},
    {"title":"Peter Rabbit & Benjamin 2","url":"https://www.youtube.com/watch?v=vcaOCgFSlZY","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=813","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":174,"ages":["3~5세"]},
    {"title":"Peter Rabbit & Benjamin 3","url":"https://www.youtube.com/watch?v=XDiAVYt3Sv4","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=813","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":194,"ages":["3~5세"]},
    {"title":"Peter Rabbit & Benjamin 4","url":"https://www.youtube.com/watch?v=xvawZBv_uO8","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=813","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":185,"ages":["3~5세"]},
    {"title":"Jemima Puddle-Duck 1","url":"https://www.youtube.com/watch?v=uiUvvXUX5T8","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=813","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":216,"ages":["3~5세"]},
    {"title":"Jemima Puddle-Duck 2","url":"https://www.youtube.com/watch?v=O_xq8vb_WZ4","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=813","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":154,"ages":["3~5세"]},
    {"title":"Jemima Puddle-Duck 3","url":"https://www.youtube.com/watch?v=V5TIai73b5c","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=813","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":202,"ages":["3~5세"]},
    {"title":"Jemima Puddle-Duck 4","url":"https://www.youtube.com/watch?v=dV98kZhvdtI","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=813","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":237,"ages":["3~5세"]},
    {"title":"Cinderella 1","url":"https://www.youtube.com/watch?v=m7VDXjiePRs","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=813","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":188,"ages":["3~5세"]},
    {"title":"Cinderella 2","url":"https://www.youtube.com/watch?v=Dk14Btlb8j0","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=813","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":210,"ages":["3~5세"]},
    {"title":"Cinderella 3","url":"https://www.youtube.com/watch?v=liSzoJwjHVE","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=813","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":173,"ages":["3~5세"]},
    {"title":"Cinderella 4","url":"https://www.youtube.com/watch?v=fg8hUtxYwN4","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=813","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":174,"ages":["3~5세"]},
    {"title":"Cinderella 5","url":"https://www.youtube.com/watch?v=5pL2FQ0Fi-M","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=813","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":167,"ages":["3~5세"]},
    {"title":"Cinderella 6","url":"https://www.youtube.com/watch?v=BB1spv5lXm8","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=813","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":209,"ages":["3~5세"]},
    {"title":"Cinderella 7","url":"https://www.youtube.com/watch?v=qVuJYy17njg","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=813","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":206,"ages":["3~5세"]},
    {"title":"Cinderella 8","url":"https://www.youtube.com/watch?v=gFOEbVIgDLE","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=813","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":236,"ages":["3~5세"]},
    {"title":"Phonics Song · Aa","url":"https://www.youtube.com/watch?v=UYgQxR1Bo6M","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=815","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":86,"ages":["3~5세"]},
    {"title":"Phonics Song · Bb","url":"https://www.youtube.com/watch?v=oE1d0kO3i5E","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=815","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":113,"ages":["3~5세"]},
    {"title":"Phonics Song · Cc","url":"https://www.youtube.com/watch?v=zKnvURB45cE","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=815","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":98,"ages":["3~5세"]},
    {"title":"Phonics Song · Dd","url":"https://www.youtube.com/watch?v=hjjS-zDMm_w","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=815","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":93,"ages":["3~5세"]},
    {"title":"Phonics Song · Ee","url":"https://www.youtube.com/watch?v=xtVD0HNyxEU","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=815","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":97,"ages":["3~5세"]},
    {"title":"Phonics Song · Ff","url":"https://www.youtube.com/watch?v=K2Fs0JcYMiQ","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=815","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":86,"ages":["3~5세"]},
    {"title":"Phonics Song · Gg","url":"https://www.youtube.com/watch?v=686i7fKAbAI","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=815","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":88,"ages":["3~5세"]},
    {"title":"Phonics Song · Hh","url":"https://www.youtube.com/watch?v=lqH3UIaeAkY","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=815","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":90,"ages":["3~5세"]},
    {"title":"Phonics Song · Ii","url":"https://www.youtube.com/watch?v=LTNDCcr37Mc","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=815","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":102,"ages":["3~5세"]},
    {"title":"Phonics Song · Jj","url":"https://www.youtube.com/watch?v=6yN_IX6c4A8","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=815","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":102,"ages":["3~5세"]},
    {"title":"Phonics Song · Kk","url":"https://www.youtube.com/watch?v=dCWRSnLNq04","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=815","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":96,"ages":["3~5세"]},
    {"title":"Phonics Song · Ll","url":"https://www.youtube.com/watch?v=-zpLvzs3ZAg","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=815","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":112,"ages":["3~5세"]},
    {"title":"Phonics Song · Mm","url":"https://www.youtube.com/watch?v=37wr3nihwxw","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=815","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":121,"ages":["3~5세"]},
    {"title":"Phonics Song · Nn","url":"https://www.youtube.com/watch?v=uAOYAtYiCjo","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=815","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":105,"ages":["3~5세"]},
    {"title":"Phonics Song · Oo","url":"https://www.youtube.com/watch?v=VjddRFdsw_Y","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=815","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":119,"ages":["3~5세"]},
    {"title":"Phonics Song · Pp","url":"https://www.youtube.com/watch?v=IWdMZy88G7A","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=815","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":108,"ages":["3~5세"]},
    {"title":"Phonics Song · Qq","url":"https://www.youtube.com/watch?v=G57L92cACWA","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=815","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":109,"ages":["3~5세"]},
    {"title":"Phonics Song · Rr","url":"https://www.youtube.com/watch?v=yFJrr9EcLYY","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=815","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":107,"ages":["3~5세"]},
    {"title":"Phonics Song · Ss","url":"https://www.youtube.com/watch?v=Ib8kD2Au_9M","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=815","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":104,"ages":["3~5세"]},
    {"title":"Phonics Song · Tt","url":"https://www.youtube.com/watch?v=XkQ0bZENaVE","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=815","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":109,"ages":["3~5세"]},
    {"title":"Phonics Song · Uu","url":"https://www.youtube.com/watch?v=MZtYHwSJmtg","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=815","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":94,"ages":["3~5세"]},
    {"title":"Phonics Song · Vv","url":"https://www.youtube.com/watch?v=xakQsUPaTe8","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=815","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":126,"ages":["3~5세"]},
    {"title":"Phonics Song · Ww","url":"https://www.youtube.com/watch?v=fcYA29X-je8","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=815","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":112,"ages":["3~5세"]},
    {"title":"Phonics Song · Xx","url":"https://www.youtube.com/watch?v=JGB_sOv28lE","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=815","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":107,"ages":["3~5세"]},
    {"title":"Phonics Song · Yy","url":"https://www.youtube.com/watch?v=m-AV_Qc8_j8","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=815","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":129,"ages":["3~5세"]},
    {"title":"Phonics Song · Zz","url":"https://www.youtube.com/watch?v=DasK-vLpmvQ","language":"en","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=815","publisher":"리틀팍스 - 재밌는 영어","durationSeconds":103,"ages":["3~5세"]},
    {"title":"Let's Count 1 to 10","url":"https://www.youtube.com/watch?v=85M1yxIcHpw","language":"en","source":"https://dreamenglish.com/showsongs","publisher":"Dream English Kids","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":113,"durationSource":"https://www.youtube.com/watch?v=85M1yxIcHpw"},
    {"title":"Teeth Brushing with Elmo","url":"https://www.youtube.com/watch?v=XFCzM0wXTp8","language":"en","source":"https://sesameworkshop.org/resources/teeth-brushing-elmo/","publisher":"Sesame Street","durationSeconds":90,"durationSource":"https://www.youtube.com/watch?v=XFCzM0wXTp8"},
    {"title":"Alphabet Sounds","url":"https://www.youtube.com/watch?v=H1JdFLkVWNg","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-learn-orange/song/alphabet-sounds","publisher":"Maple Leaf Learning","ages":["24~36개월","3~5세"],"durationSeconds":84,"durationSource":"https://www.youtube.com/watch?v=H1JdFLkVWNg"},
    {"title":"The Wheels On The Bus","url":"https://www.youtube.com/watch?v=9UasekNr8KI","language":"en","source":"https://supersimple.com/song/wheels-on-the-bus/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":156,"durationSource":"https://www.youtube.com/watch?v=9UasekNr8KI"},
    {"title":"Head, Shoulders, Knees, and Toes","url":"https://www.youtube.com/watch?v=UMxFuZ2uKWE","language":"en","source":"https://dreamenglish.com/showsongs","publisher":"Dream English Kids","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":148,"durationSource":"https://www.youtube.com/watch?v=UMxFuZ2uKWE"},
    {"title":"Elmo Isn't Sleepy","url":"https://www.youtube.com/watch?v=SWBQ1CFX__k","language":"en","source":"https://sesameworkshop.org/resources/elmo-isnt-sleepy/","publisher":"Sesame Street","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":209,"durationSource":"https://www.youtube.com/watch?v=SWBQ1CFX__k"},
    {"title":"Aquarium","url":"https://www.youtube.com/watch?v=6fG6vcjkznA","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-learn-yellow/song/aquarium","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":73,"durationSource":"https://www.youtube.com/watch?v=6fG6vcjkznA"},
    {"title":"Forward And Back","url":"https://www.youtube.com/watch?v=WOIvLzsFqtk","language":"en","source":"https://supersimple.com/song/forward-and-back-noodle-and-pals/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":162,"durationSource":"https://www.youtube.com/watch?v=WOIvLzsFqtk"},
    {"title":"Weather Song - Sun Comes Up","url":"https://www.youtube.com/watch?v=XcW9Ct000yY","language":"en","source":"https://dreamenglish.com/showsongs","publisher":"Dream English Kids","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":156,"durationSource":"https://www.youtube.com/watch?v=XcW9Ct000yY"},
    {"title":"Elmo’s Toothy Dance","url":"https://www.youtube.com/watch?v=_vM5dcHXE_U","language":"en","source":"https://sesameworkshop.org/resources/elmos-toothy-dance/","publisher":"Sesame Street","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":127,"durationSource":"https://www.youtube.com/watch?v=_vM5dcHXE_U"},
    {"title":"B.B.Q.","url":"https://www.youtube.com/watch?v=WFFin4WDJUI","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-blue/song/b-b-q","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":110,"durationSource":"https://www.youtube.com/watch?v=WFFin4WDJUI"},
    {"title":"Hey-O We Want To Play-O","url":"https://www.youtube.com/watch?v=qiSHiU_b7Ac","language":"en","source":"https://supersimple.com/song/hey-o-we-want-to-play-o-caitie/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":143,"durationSource":"https://www.youtube.com/watch?v=qiSHiU_b7Ac"},
    {"title":"Baby Shark Song","url":"https://www.youtube.com/watch?v=Bl2iVXFGipY","language":"en","source":"https://dreamenglish.com/showsongs","publisher":"Dream English Kids","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":109,"durationSource":"https://www.youtube.com/watch?v=Bl2iVXFGipY"},
    {"title":"Let’s Move Together","url":"https://www.youtube.com/watch?v=SqDlBshJKSY","language":"en","source":"https://sesameworkshop.org/resources/lets-move-together/","publisher":"Sesame Street","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":29,"durationSource":"https://www.youtube.com/watch?v=SqDlBshJKSY"},
    {"title":"Banana Tree","url":"https://www.youtube.com/watch?v=_zA_kHL8_t0","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-learn-yellow/song/banana-tree","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":89,"durationSource":"https://www.youtube.com/watch?v=_zA_kHL8_t0"},
    {"title":"Counting Up To 20","url":"https://www.youtube.com/watch?v=-HOQGg7uuQQ","language":"en","source":"https://supersimple.com/song/counting-up-to-20-noodle-and-pals/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":154,"durationSource":"https://www.youtube.com/watch?v=-HOQGg7uuQQ"},
    {"title":"Big Big Big","url":"https://www.youtube.com/watch?v=3JZi2oDvPs4","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-green/song/big-big-big","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":88,"durationSource":"https://www.youtube.com/watch?v=3JZi2oDvPs4"},
    {"title":"10 Little Dinosaurs","url":"https://www.youtube.com/watch?v=F9c8E5KfE8k","language":"en","source":"https://supersimple.com/song/10-little-dinosaurs-noodle-and-pals/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":132,"durationSource":"https://www.youtube.com/watch?v=F9c8E5KfE8k"},
    {"title":"Days of the Week Song","url":"https://www.youtube.com/watch?v=36n93jvjkDs","language":"en","source":"https://dreamenglish.com/showsongs","publisher":"Dream English Kids","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":129,"durationSource":"https://www.youtube.com/watch?v=36n93jvjkDs"},
    {"title":"Bugs","url":"https://www.youtube.com/watch?v=O4WRCImb1e8","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-learn-yellow/song/bugs","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":94,"durationSource":"https://www.youtube.com/watch?v=O4WRCImb1e8"},
    {"title":"Driving In My Tractor","url":"https://www.youtube.com/watch?v=15qy5X16tdc","language":"en","source":"https://supersimple.com/song/driving-in-my-tractor/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":136,"durationSource":"https://www.youtube.com/watch?v=15qy5X16tdc"},
    {"title":"Do You Have A Pet Song","url":"https://www.youtube.com/watch?v=RAObh4cLDAI","language":"en","source":"https://dreamenglish.com/showsongs","publisher":"Dream English Kids","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":128,"durationSource":"https://www.youtube.com/watch?v=RAObh4cLDAI"},
    {"title":"Can You Jump?","url":"https://www.youtube.com/watch?v=Q3x4ns95WiE","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-blue/song/can-you-jump","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":95,"durationSource":"https://www.youtube.com/watch?v=Q3x4ns95WiE"},
    {"title":"I'm A Little Train","url":"https://www.youtube.com/watch?v=qh0u5-Q53pY","language":"en","source":"https://supersimple.com/song/im-a-little-train/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":149,"durationSource":"https://www.youtube.com/watch?v=qh0u5-Q53pY"},
    {"title":"Shake It Out Body Parts Song","url":"https://www.youtube.com/watch?v=1cqLp1RqHl8","language":"en","source":"https://dreamenglish.com/showsongs","publisher":"Dream English Kids","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":193,"durationSource":"https://www.youtube.com/watch?v=1cqLp1RqHl8"},
    {"title":"Cheeks and Chin","url":"https://www.youtube.com/watch?v=sTghLjkJF9A","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-learn-orange/song/cheeks-and-chin","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":100,"durationSource":"https://www.youtube.com/watch?v=sTghLjkJF9A"},
    {"title":"At The Construction Site","url":"https://www.youtube.com/watch?v=bGeWTQPKGZ4","language":"en","source":"https://supersimple.com/song/at-the-construction-site/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":171,"durationSource":"https://www.youtube.com/watch?v=bGeWTQPKGZ4"},
    {"title":"Goodbye Song","url":"https://www.youtube.com/watch?v=Xcws7UWWDEs","language":"en","source":"https://dreamenglish.com/showsongs","publisher":"Dream English Kids","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":122,"durationSource":"https://www.youtube.com/watch?v=Xcws7UWWDEs"},
    {"title":"Cut the Carrot","url":"https://www.youtube.com/watch?v=94Hb6POrUEk","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-blue/song/cut-the-carrot","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":97,"durationSource":"https://www.youtube.com/watch?v=94Hb6POrUEk"},
    {"title":"Yo Ho!","url":"https://www.youtube.com/watch?v=cztqroztDB4","language":"en","source":"https://supersimple.com/song/yo-ho/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":133,"durationSource":"https://www.youtube.com/watch?v=cztqroztDB4"},
    {"title":"Hello Song","url":"https://www.youtube.com/watch?v=aeQlnlMpizI","language":"en","source":"https://dreamenglish.com/hellosong.html","publisher":"Dream English Kids","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":165,"durationSource":"https://www.youtube.com/watch?v=aeQlnlMpizI"},
    {"title":"Every Day","url":"https://www.youtube.com/watch?v=BYZ0PCVd6wk","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-learn-yellow/song/every-day","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":62,"durationSource":"https://www.youtube.com/watch?v=BYZ0PCVd6wk"},
    {"title":"Clam In The Sand","url":"https://www.youtube.com/watch?v=Yq0fOD5M5fA","language":"en","source":"https://supersimple.com/song/clam-in-the-sand/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":122,"durationSource":"https://www.youtube.com/watch?v=Yq0fOD5M5fA"},
    {"title":"Eyebrows Up!","url":"https://www.youtube.com/watch?v=uXGM8or8orM","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-purple/song/eyebrows-up","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":97,"durationSource":"https://www.youtube.com/watch?v=uXGM8or8orM"},
    {"title":"This Is The Way We Go To Bed","url":"https://www.youtube.com/watch?v=0LVUpH-p5Gg","language":"en","source":"https://supersimple.com/song/this-is-the-way-we-go-to-bed-noodle-and-pals/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":122,"durationSource":"https://www.youtube.com/watch?v=0LVUpH-p5Gg"},
    {"title":"Soft Lullaby ABC","url":"https://www.youtube.com/watch?v=EOPCkVmNaBU","language":"en","source":"https://dreamenglish.com/englishkidsvideo","publisher":"Dream English Kids","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":80,"durationSource":"https://www.youtube.com/watch?v=EOPCkVmNaBU"},
    {"title":"Eyes Nose Mouth and Ears","url":"https://www.youtube.com/watch?v=B2pmcJPQW3Q","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-blue/song/eyes-nose-mouth-and-ears","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":98,"durationSource":"https://www.youtube.com/watch?v=B2pmcJPQW3Q"},
    {"title":"Our Shopping List","url":"https://www.youtube.com/watch?v=D7TX3-N2oV4","language":"en","source":"https://supersimple.com/song/our-shopping-list/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":174,"durationSource":"https://www.youtube.com/watch?v=D7TX3-N2oV4"},
    {"title":"ABC Song in Space","url":"https://www.youtube.com/watch?v=mpTOriqvgV4","language":"en","source":"https://dreamenglish.com/englishkidsvideo","publisher":"Dream English Kids","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":122,"durationSource":"https://www.youtube.com/watch?v=mpTOriqvgV4"},
    {"title":"Finger Family","url":"https://www.youtube.com/watch?v=VwN7EUP-B18","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-learn-orange/song/finger-family","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":99,"durationSource":"https://www.youtube.com/watch?v=VwN7EUP-B18"},
    {"title":"Scrubbity Rubbity Doo","url":"https://www.youtube.com/watch?v=PIWYVP6hBEM","language":"en","source":"https://supersimple.com/song/scrubbity-rubbity-doo/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":127,"durationSource":"https://www.youtube.com/watch?v=PIWYVP6hBEM"},
    {"title":"Let’s Count to 20","url":"https://www.youtube.com/watch?v=0VLxWIHRD4E","language":"en","source":"https://dreamenglish.com/englishkidsvideo","publisher":"Dream English Kids","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":80,"durationSource":"https://www.youtube.com/watch?v=0VLxWIHRD4E"},
    {"title":"Forest Dance","url":"https://www.youtube.com/watch?v=rwxi2y-E2Ds","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-green/song/forest-dance","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":93,"durationSource":"https://www.youtube.com/watch?v=rwxi2y-E2Ds"},
    {"title":"12 Days of Christmas","url":"https://www.youtube.com/watch?v=dsbalSkvOVk","language":"en","source":"https://supersimple.com/song/12-days-of-christmas-noodle-and-pals/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":258,"durationSource":"https://www.youtube.com/watch?v=dsbalSkvOVk"},
    {"title":"Balloon Color Song","url":"https://www.youtube.com/watch?v=z0HZNaM7gTg","language":"en","source":"https://dreamenglish.com/englishkidsvideo","publisher":"Dream English Kids","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":125,"durationSource":"https://www.youtube.com/watch?v=z0HZNaM7gTg"},
    {"title":"Good Bye Friends","url":"https://www.youtube.com/watch?v=EkcWe12ENH0","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-green/song/good-bye-friends","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":88,"durationSource":"https://www.youtube.com/watch?v=EkcWe12ENH0"},
    {"title":"Little Dino Dinosaur","url":"https://www.youtube.com/watch?v=9mF3VAs1SO0","language":"en","source":"https://supersimple.com/song/little-dino-dinosaur/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":186,"durationSource":"https://www.youtube.com/watch?v=9mF3VAs1SO0"},
    {"title":"Wake Up Song","url":"https://www.youtube.com/watch?v=eUXkj6j6Ezw","language":"en","source":"https://dreamenglish.com/englishkidsvideo","publisher":"Dream English Kids","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":172,"durationSource":"https://www.youtube.com/watch?v=eUXkj6j6Ezw"},
    {"title":"H.E.L.L.O.","url":"https://www.youtube.com/watch?v=24TiN8Rr2Yg","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-purple/song/h-e-l-l-o","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":131,"durationSource":"https://www.youtube.com/watch?v=24TiN8Rr2Yg"},
    {"title":"10 Apples On My Head","url":"https://www.youtube.com/watch?v=BTlmy8LZO_8","language":"en","source":"https://supersimple.com/song/ten-apples-on-my-head-noodle/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":326,"durationSource":"https://www.youtube.com/watch?v=BTlmy8LZO_8"},
    {"title":"How’s The Weather Song (Cartoon)","url":"https://www.youtube.com/watch?v=b18TDfk5Ppw","language":"en","source":"https://dreamenglish.com/englishkidsvideo","publisher":"Dream English Kids","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":143,"durationSource":"https://www.youtube.com/watch?v=b18TDfk5Ppw"},
    {"title":"Head and Shoulders","url":"https://www.youtube.com/watch?v=UEOg4RqkHh8","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-blue/song/head-and-shoulders","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":110,"durationSource":"https://www.youtube.com/watch?v=UEOg4RqkHh8"},
    {"title":"Our Listening Ears","url":"https://www.youtube.com/watch?v=uBweptmCYZg","language":"en","source":"https://supersimple.com/song/our-listening-ears/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":139,"durationSource":"https://www.youtube.com/watch?v=uBweptmCYZg"},
    {"title":"It’s a Dog","url":"https://www.youtube.com/watch?v=tNK0ToOgntw","language":"en","source":"https://dreamenglish.com/englishkidsvideo","publisher":"Dream English Kids","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":118,"durationSource":"https://www.youtube.com/watch?v=tNK0ToOgntw"},
    {"title":"Hop Little Rabbit","url":"https://www.youtube.com/watch?v=qrNTBtkOk8k","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-purple/song/hop-little-rabbit","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":94,"durationSource":"https://www.youtube.com/watch?v=qrNTBtkOk8k"},
    {"title":"This Is My Face","url":"https://www.youtube.com/watch?v=TNwUe8RghO8","language":"en","source":"https://supersimple.com/song/this-is-my-face-caitie/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":128,"durationSource":"https://www.youtube.com/watch?v=TNwUe8RghO8"},
    {"title":"I’m a Big Kid","url":"https://www.youtube.com/watch?v=_Semo3zTJMY","language":"en","source":"https://dreamenglish.com/englishkidsvideo","publisher":"Dream English Kids","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":113,"durationSource":"https://www.youtube.com/watch?v=_Semo3zTJMY"},
    {"title":"How Many Fingers?","url":"https://www.youtube.com/watch?v=5jbuDe0s72k","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-learn-yellow/song/how-many-fingers","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":86,"durationSource":"https://www.youtube.com/watch?v=5jbuDe0s72k"},
    {"title":"Happy Birthday To You","url":"https://www.youtube.com/watch?v=avAR7wcnhyg","language":"en","source":"https://supersimple.com/song/happy-birthday-to-you-noodle/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":128,"durationSource":"https://www.youtube.com/watch?v=avAR7wcnhyg"},
    {"title":"Apples Are Good For You","url":"https://www.youtube.com/watch?v=9nyW8ZIACKs","language":"en","source":"https://dreamenglish.com/englishkidsvideo","publisher":"Dream English Kids","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":64,"durationSource":"https://www.youtube.com/watch?v=9nyW8ZIACKs"},
    {"title":"How’s The Weather?","url":"https://www.youtube.com/watch?v=I8GeA3anPdo","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-green/song/hows-the-weather","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":104,"durationSource":"https://www.youtube.com/watch?v=I8GeA3anPdo"},
    {"title":"Everybody Celebrate","url":"https://www.youtube.com/watch?v=iHP8FGwzjJg","language":"en","source":"https://supersimple.com/song/everybody-celebrate/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":153,"durationSource":"https://www.youtube.com/watch?v=iHP8FGwzjJg"},
    {"title":"I Can Hop","url":"https://www.youtube.com/watch?v=QFCkONe4J_8","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-purple/song/i-can-hop","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":131,"durationSource":"https://www.youtube.com/watch?v=QFCkONe4J_8"},
    {"title":"I'm Going On A Trip","url":"https://www.youtube.com/watch?v=wtX9hMdLuew","language":"en","source":"https://supersimple.com/song/im-going-on-a-trip/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":196,"durationSource":"https://www.youtube.com/watch?v=wtX9hMdLuew"},
    {"title":"I Can See a Rainbow","url":"https://www.youtube.com/watch?v=fmr9JBacbD0","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-purple/song/i-can-see-a-rainbow","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":109,"durationSource":"https://www.youtube.com/watch?v=fmr9JBacbD0"},
    {"title":"I Want Stew","url":"https://www.youtube.com/watch?v=p_oOrD1JsGA","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-purple/song/i-want-stew","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":148,"durationSource":"https://www.youtube.com/watch?v=p_oOrD1JsGA"},
    {"title":"I Spy","url":"https://www.youtube.com/watch?v=9IaCGypvb7Y","language":"en","source":"https://supersimple.com/song/i-spy-caitie/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":195,"durationSource":"https://www.youtube.com/watch?v=9IaCGypvb7Y"},
    {"title":"If You’re Happy","url":"https://www.youtube.com/watch?v=Rz1Xn1vzOM4","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-learn-orange/song/if-youre-happy","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":273,"durationSource":"https://www.youtube.com/watch?v=Rz1Xn1vzOM4"},
    {"title":"Fruit Is Yummy","url":"https://www.youtube.com/watch?v=DDjOLRNby20","language":"en","source":"https://supersimple.com/song/fruit-is-yummy/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":164,"durationSource":"https://www.youtube.com/watch?v=DDjOLRNby20"},
    {"title":"I Love Eating Vegetables","url":"https://www.youtube.com/watch?v=tjT_nFtKTas","language":"en","source":"https://supersimple.com/song/i-love-eating-vegetables/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":129,"durationSource":"https://www.youtube.com/watch?v=tjT_nFtKTas"},
    {"title":"I’m H.A.P.P.Y.","url":"https://www.youtube.com/watch?v=zZMXgDFZwv0","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-learn-orange/song/im-h-a-p-p-y","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":101,"durationSource":"https://www.youtube.com/watch?v=zZMXgDFZwv0"},
    {"title":"If You Like Pasta","url":"https://www.youtube.com/watch?v=UXt2bNp77u0","language":"en","source":"https://supersimple.com/song/if-you-like-pasta/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":138,"durationSource":"https://www.youtube.com/watch?v=UXt2bNp77u0"},
    {"title":"I’m Hungry","url":"https://www.youtube.com/watch?v=CCke0NvGy70","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-purple/song/im-hungry","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":80,"durationSource":"https://www.youtube.com/watch?v=CCke0NvGy70"},
    {"title":"Are You Hungry? #2","url":"https://www.youtube.com/watch?v=34P24YLCRhM","language":"en","source":"https://supersimple.com/song/are-you-hungry-2/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":120,"durationSource":"https://www.youtube.com/watch?v=34P24YLCRhM"},
    {"title":"I’m Thirsty","url":"https://www.youtube.com/watch?v=fFjM28h5TuQ","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-learn-yellow/song/im-thirsty","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":81,"durationSource":"https://www.youtube.com/watch?v=fFjM28h5TuQ"},
    {"title":"One For You, One For Me","url":"https://www.youtube.com/watch?v=u9K7gO3Onro","language":"en","source":"https://supersimple.com/song/one-for-you-one-for-me-featuring-noodle-pals/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":161,"durationSource":"https://www.youtube.com/watch?v=u9K7gO3Onro"},
    {"title":"Jack in the Box","url":"https://www.youtube.com/watch?v=kntNwKck4ME","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-blue/song/jack-in-the-box","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":110,"durationSource":"https://www.youtube.com/watch?v=kntNwKck4ME"},
    {"title":"Pizza Party (Caitie)","url":"https://www.youtube.com/watch?v=KT8EXcf6Ixs","language":"en","source":"https://supersimple.com/song/pizza-party-featuring-caitie/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":125,"durationSource":"https://www.youtube.com/watch?v=KT8EXcf6Ixs"},
    {"title":"Jelly Beans","url":"https://www.youtube.com/watch?v=6k2ZWoLZDuo","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-learn-yellow/song/jelly-beans","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":86,"durationSource":"https://www.youtube.com/watch?v=6k2ZWoLZDuo"},
    {"title":"Peanut Butter & Jelly","url":"https://www.youtube.com/watch?v=oZa415bNvSA","language":"en","source":"https://supersimple.com/song/peanut-butter-and-jelly-featuring-the-super-simple-puppets/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":119,"durationSource":"https://www.youtube.com/watch?v=oZa415bNvSA"},
    {"title":"Jump Around!","url":"https://www.youtube.com/watch?v=rnV4EEKXw-g","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-learn-orange/song/jump-around","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":64,"durationSource":"https://www.youtube.com/watch?v=rnV4EEKXw-g"},
    {"title":"Picked A Strawberry","url":"https://www.youtube.com/watch?v=DW92lXc10cQ","language":"en","source":"https://supersimple.com/song/picked-a-strawberry/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":188,"durationSource":"https://www.youtube.com/watch?v=DW92lXc10cQ"},
    {"title":"Jump Up High!","url":"https://www.youtube.com/watch?v=E7GiYRJY7Cw","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-green/song/jump-up-high","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":97,"durationSource":"https://www.youtube.com/watch?v=E7GiYRJY7Cw"},
    {"title":"The Muffin Man","url":"https://www.youtube.com/watch?v=fXFg5QsTcLQ","language":"en","source":"https://supersimple.com/song/muffin-man/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":127,"durationSource":"https://www.youtube.com/watch?v=fXFg5QsTcLQ"},
    {"title":"Let’s Be Planes","url":"https://www.youtube.com/watch?v=YU8VOhXpLi0","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-green/song/lets-be-planes","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":121,"durationSource":"https://www.youtube.com/watch?v=YU8VOhXpLi0"},
    {"title":"Apples & Bananas","url":"https://www.youtube.com/watch?v=Ir_aVUKUCQs","language":"en","source":"https://supersimple.com/song/apples-and-bananas/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":187,"durationSource":"https://www.youtube.com/watch?v=Ir_aVUKUCQs"},
    {"title":"Let’s Go Shopping","url":"https://www.youtube.com/watch?v=hugeGgKsYCA","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-purple/song/lets-go-shopping","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":107,"durationSource":"https://www.youtube.com/watch?v=hugeGgKsYCA"},
    {"title":"The Ice Cream Song","url":"https://www.youtube.com/watch?v=KbrSWbuWtmc","language":"en","source":"https://supersimple.com/song/the-ice-cream-song/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":200,"durationSource":"https://www.youtube.com/watch?v=KbrSWbuWtmc"},
    {"title":"Let’s Go To The Farm","url":"https://www.youtube.com/watch?v=7HXKhuw6ekU","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-green/song/lets-go-to-the-farm","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":82,"durationSource":"https://www.youtube.com/watch?v=7HXKhuw6ekU"},
    {"title":"Who Took The Cookie?","url":"https://www.youtube.com/watch?v=OzKY5YHnOTg","language":"en","source":"https://supersimple.com/song/who-took-the-cookie/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":122,"durationSource":"https://www.youtube.com/watch?v=OzKY5YHnOTg"},
    {"title":"Let’s Make a Pizza","url":"https://www.youtube.com/watch?v=wkvfztlC2ho","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-green/song/lets-make-a-pizza","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":108,"durationSource":"https://www.youtube.com/watch?v=wkvfztlC2ho"},
    {"title":"One Potato, Two Potatoes","url":"https://www.youtube.com/watch?v=efMHLkyb7ho","language":"en","source":"https://supersimple.com/song/one-potato-two-potatoes/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":97,"durationSource":"https://www.youtube.com/watch?v=efMHLkyb7ho"},
    {"title":"Let’s Make a Sandwich","url":"https://www.youtube.com/watch?v=mK4O8hi30UA","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-purple/song/lets-make-a-sandwich","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":110,"durationSource":"https://www.youtube.com/watch?v=mK4O8hi30UA"},
    {"title":"In The Kitchen","url":"https://www.youtube.com/watch?v=2sClBxucyf8","language":"en","source":"https://supersimple.com/song/in-the-kitchen/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":135,"durationSource":"https://www.youtube.com/watch?v=2sClBxucyf8"},
    {"title":"Let’s Shake Hands","url":"https://www.youtube.com/watch?v=IsN80FCFLYQ","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-green/song/lets-shake-hands","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":122,"durationSource":"https://www.youtube.com/watch?v=IsN80FCFLYQ"},
    {"title":"Clean Up!","url":"https://www.youtube.com/watch?v=IMd3oj7W4FU","language":"en","source":"https://supersimple.com/song/clean-up-featuring-noodle-pals/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":111,"durationSource":"https://www.youtube.com/watch?v=IMd3oj7W4FU"},
    {"title":"Octopus","url":"https://www.youtube.com/watch?v=DqFKIc8lHHw","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-blue/song/octopus","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":77,"durationSource":"https://www.youtube.com/watch?v=DqFKIc8lHHw"},
    {"title":"This Is The Way","url":"https://www.youtube.com/watch?v=pEx5entLOFQ","language":"en","source":"https://supersimple.com/song/this-is-the-way-featuring-noodle-pals/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":130,"durationSource":"https://www.youtube.com/watch?v=pEx5entLOFQ"},
    {"title":"On In Under By","url":"https://www.youtube.com/watch?v=DHb4-CCif7U","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-learn-orange/song/on-in-under-by","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":83,"durationSource":"https://www.youtube.com/watch?v=DHb4-CCif7U"},
    {"title":"First We Wash Our Hands","url":"https://www.youtube.com/watch?v=KgCjQBIZ-BM","language":"en","source":"https://supersimple.com/song/first-we-wash-our-hands/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":154,"durationSource":"https://www.youtube.com/watch?v=KgCjQBIZ-BM"},
    {"title":"On, In, Under","url":"https://www.youtube.com/watch?v=jSvjtePq_TE","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-learn-yellow/song/on-in-under","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":75,"durationSource":"https://www.youtube.com/watch?v=jSvjtePq_TE"},
    {"title":"The Bath Song","url":"https://www.youtube.com/watch?v=aUgy3u5Mvzk","language":"en","source":"https://supersimple.com/song/bath-song/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":138,"durationSource":"https://www.youtube.com/watch?v=aUgy3u5Mvzk"},
    {"title":"Rudolph’s Nose (Classroom Version)","url":"https://www.youtube.com/watch?v=Kb3Z6kpxWuI","language":"en","source":"https://www.mapleleaflearning.com/song/rudolphs-nose-classroom-version","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":104,"durationSource":"https://www.youtube.com/watch?v=Kb3Z6kpxWuI"},
    {"title":"Seasons","url":"https://www.youtube.com/watch?v=VS9qBeInJ0U","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-learn-orange/song/seasons","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":83,"durationSource":"https://www.youtube.com/watch?v=VS9qBeInJ0U"},
    {"title":"Seven Steps","url":"https://www.youtube.com/watch?v=Vk09KBeV_1o","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-blue/song/seven-steps","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":124,"durationSource":"https://www.youtube.com/watch?v=Vk09KBeV_1o"},
    {"title":"Walking In The Forest","url":"https://www.youtube.com/watch?v=6K9efp_taTM","language":"en","source":"https://supersimple.com/song/walking-in-the-forest-featuring-noodle-pals/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":253,"durationSource":"https://www.youtube.com/watch?v=6K9efp_taTM"},
    {"title":"Shake Shake","url":"https://www.youtube.com/watch?v=rZHNtZFzgzo","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-green/song/shake-shake","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":150,"durationSource":"https://www.youtube.com/watch?v=rZHNtZFzgzo"},
    {"title":"Little Birdie","url":"https://www.youtube.com/watch?v=7SxqpsDI2ho","language":"en","source":"https://supersimple.com/song/little-birdie/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":171,"durationSource":"https://www.youtube.com/watch?v=7SxqpsDI2ho"},
    {"title":"Skidamarinkidink","url":"https://www.youtube.com/watch?v=0ImegkSM9To","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-green/song/skidamarinkidink","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":106,"durationSource":"https://www.youtube.com/watch?v=0ImegkSM9To"},
    {"title":"I Love The Ocean","url":"https://www.youtube.com/watch?v=i0IkKIQoblI","language":"en","source":"https://supersimple.com/song/i-love-the-ocean/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":124,"durationSource":"https://www.youtube.com/watch?v=i0IkKIQoblI"},
    {"title":"Teddy Bear","url":"https://www.youtube.com/watch?v=inAtbB8sgtQ","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-green/song/teddy-bear","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":107,"durationSource":"https://www.youtube.com/watch?v=inAtbB8sgtQ"},
    {"title":"Good Morning, It’s Such A Beautiful Day","url":"https://www.youtube.com/watch?v=K53J44ioDxI","language":"en","source":"https://supersimple.com/song/good-morning-its-such-a-beautiful-day/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":110,"durationSource":"https://www.youtube.com/watch?v=K53J44ioDxI"},
    {"title":"Telescope","url":"https://www.youtube.com/watch?v=75iPEHlu2Us","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-purple/song/telescope","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":292,"durationSource":"https://www.youtube.com/watch?v=75iPEHlu2Us"},
    {"title":"Raindrops Falling","url":"https://www.youtube.com/watch?v=Lxd64ix4sG4","language":"en","source":"https://supersimple.com/song/raindrops-falling/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":165,"durationSource":"https://www.youtube.com/watch?v=Lxd64ix4sG4"},
    {"title":"Tell Me Tell Me","url":"https://www.youtube.com/watch?v=Zdil0wA3K1g","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-green/song/tell-me-tell-me","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":91,"durationSource":"https://www.youtube.com/watch?v=Zdil0wA3K1g"},
    {"title":"Walking In The Jungle","url":"https://www.youtube.com/watch?v=ADf8x8Z50y0","language":"en","source":"https://supersimple.com/song/walking-in-the-jungle-featuring-noodle-pals/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":213,"durationSource":"https://www.youtube.com/watch?v=ADf8x8Z50y0"},
    {"title":"The Seasons Song","url":"https://www.youtube.com/watch?v=C_Sc5ZjdfFI","language":"en","source":"https://supersimple.com/song/seasons-song/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":179,"durationSource":"https://www.youtube.com/watch?v=C_Sc5ZjdfFI"},
    {"title":"The ABC Party","url":"https://www.youtube.com/watch?v=9yE1bK6_ICw","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-green/song/the-abc-party","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":122,"durationSource":"https://www.youtube.com/watch?v=9yE1bK6_ICw"},
    {"title":"The Animal Song","url":"https://www.youtube.com/watch?v=wCfWmlnJl-A","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-green/song/the-animal-song","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":121,"durationSource":"https://www.youtube.com/watch?v=wCfWmlnJl-A"},
    {"title":"The Rainbow Song","url":"https://www.youtube.com/watch?v=wceMsYSyNUQ","language":"en","source":"https://supersimple.com/song/rainbow-song/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":160,"durationSource":"https://www.youtube.com/watch?v=wceMsYSyNUQ"},
    {"title":"The Balloon Song","url":"https://www.youtube.com/watch?v=rgJFII2ZU9w","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-green/song/the-balloon-song","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":115,"durationSource":"https://www.youtube.com/watch?v=rgJFII2ZU9w"},
    {"title":"I Love The Mountains","url":"https://www.youtube.com/watch?v=mmjbF3A30eQ","language":"en","source":"https://supersimple.com/song/i-love-the-mountains/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":133,"durationSource":"https://www.youtube.com/watch?v=mmjbF3A30eQ"},
    {"title":"The Beach","url":"https://www.youtube.com/watch?v=PgvvLNsO5Q8","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-green/song/the-beach","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":76,"durationSource":"https://www.youtube.com/watch?v=PgvvLNsO5Q8"},
    {"title":"And The Green Grass Grew","url":"https://www.youtube.com/watch?v=Nktg1Wjs4l4","language":"en","source":"https://supersimple.com/song/and-the-green-grass-grew/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":155,"durationSource":"https://www.youtube.com/watch?v=Nktg1Wjs4l4"},
    {"title":"The Circle Song","url":"https://www.youtube.com/watch?v=UiPLLTf9Ebk","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-purple/song/the-circle-song","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":132,"durationSource":"https://www.youtube.com/watch?v=UiPLLTf9Ebk"},
    {"title":"The Bear Went Over The Mountain","url":"https://www.youtube.com/watch?v=KCLjdL8g-8s","language":"en","source":"https://supersimple.com/song/bear-went-over-the-mountain/","publisher":"Super Simple Songs","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":143,"durationSource":"https://www.youtube.com/watch?v=KCLjdL8g-8s"},
    {"title":"The Elephant Dance","url":"https://www.youtube.com/watch?v=u_MaD54TAqk","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-purple/song/the-elephant-dance","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":233,"durationSource":"https://www.youtube.com/watch?v=u_MaD54TAqk"},
    {"title":"The Feelings Song","url":"https://www.youtube.com/watch?v=znj1C8pBxUo","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-blue/song/the-feelings-song","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":117,"durationSource":"https://www.youtube.com/watch?v=znj1C8pBxUo"},
    {"title":"The Greetings Song","url":"https://www.youtube.com/watch?v=gVIFEVLzP4o","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-learn-orange/song/the-greetings-song","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":67,"durationSource":"https://www.youtube.com/watch?v=gVIFEVLzP4o"},
    {"title":"The Hammer Song","url":"https://www.youtube.com/watch?v=KbbRNYBOlcs","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-blue/song/the-hammer-song","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":97,"durationSource":"https://www.youtube.com/watch?v=KbbRNYBOlcs"},
    {"title":"The Hokey Pokey","url":"https://www.youtube.com/watch?v=BiUrCc-MFe0","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-learn-yellow/song/the-hokey-pokey","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":111,"durationSource":"https://www.youtube.com/watch?v=BiUrCc-MFe0"},
    {"title":"The Ice Cream Song","url":"https://www.youtube.com/watch?v=BqVkRSO2h_M","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-learn-orange/song/the-ice-cream-song","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":59,"durationSource":"https://www.youtube.com/watch?v=BqVkRSO2h_M"},
    {"title":"The Parachute Dance","url":"https://www.youtube.com/watch?v=ysWLALtSlHc","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-blue/song/the-parachute-dance","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":112,"durationSource":"https://www.youtube.com/watch?v=ysWLALtSlHc"},
    {"title":"The Snail Song","url":"https://www.youtube.com/watch?v=uuuv0Lc3cXk","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-purple/song/the-snail-song","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":134,"durationSource":"https://www.youtube.com/watch?v=uuuv0Lc3cXk"},
    {"title":"The Vowel Song","url":"https://www.youtube.com/watch?v=fR-BLFZyAWs","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-learn-orange/song/the-vowel-song","publisher":"Maple Leaf Learning","ages":["24~36개월","3~5세"],"durationSeconds":94,"durationSource":"https://www.youtube.com/watch?v=fR-BLFZyAWs"},
    {"title":"The Walking Song","url":"https://www.youtube.com/watch?v=_pZD1eLHADI","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-blue/song/the-walking-song","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":96,"durationSource":"https://www.youtube.com/watch?v=_pZD1eLHADI"},
    {"title":"The Wheels on the Bus","url":"https://www.youtube.com/watch?v=rAod_SiQ5rw","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-purple/song/the-wheels-on-the-bus","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":176,"durationSource":"https://www.youtube.com/watch?v=rAod_SiQ5rw"},
    {"title":"The Zoo","url":"https://www.youtube.com/watch?v=Wuq911PyuXA","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-learn-yellow/song/the-zoo","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":104,"durationSource":"https://www.youtube.com/watch?v=Wuq911PyuXA"},
    {"title":"Three Ladybugs","url":"https://www.youtube.com/watch?v=5PT8cltGUTU","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-green/song/three-ladybugs","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":67,"durationSource":"https://www.youtube.com/watch?v=5PT8cltGUTU"},
    {"title":"Vehicles","url":"https://www.youtube.com/watch?v=YjswctbXc_c","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-learn-yellow/song/vehicles","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":139,"durationSource":"https://www.youtube.com/watch?v=YjswctbXc_c"},
    {"title":"We’re Going on a Picnic","url":"https://www.youtube.com/watch?v=1WNxXjSTQWo","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-purple/song/were-going-on-a-picnic","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":113,"durationSource":"https://www.youtube.com/watch?v=1WNxXjSTQWo"},
    {"title":"What Can You Do?","url":"https://www.youtube.com/watch?v=qI7nYvVXudo","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-learn-yellow/song/what-can-you-do","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":88,"durationSource":"https://www.youtube.com/watch?v=qI7nYvVXudo"},
    {"title":"What Color Is It?","url":"https://www.youtube.com/watch?v=l8_P6lzxsW8","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-learn-yellow/song/what-color-is-it","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":76,"durationSource":"https://www.youtube.com/watch?v=l8_P6lzxsW8"},
    {"title":"What Do You Like to Do?","url":"https://www.youtube.com/watch?v=tYNap8gVNK4","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-learn-orange/song/what-do-you-like-to-do","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":84,"durationSource":"https://www.youtube.com/watch?v=tYNap8gVNK4"},
    {"title":"What Do You Want to Do?","url":"https://www.youtube.com/watch?v=M6n96yjmKLY","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-learn-orange/song/what-do-you-want-to-do","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":87,"durationSource":"https://www.youtube.com/watch?v=M6n96yjmKLY"},
    {"title":"What Time Is It?","url":"https://www.youtube.com/watch?v=hqnc_PcvoB0","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-learn-orange/song/what-time-is-it","publisher":"Maple Leaf Learning","ages":["24~36개월","3~5세"],"durationSeconds":112,"durationSource":"https://www.youtube.com/watch?v=hqnc_PcvoB0"},
    {"title":"Where Are You From?","url":"https://www.youtube.com/watch?v=l6A2EFkjXq4","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-learn-orange/song/where-are-you-from","publisher":"Maple Leaf Learning","ages":["24~36개월","3~5세"],"durationSeconds":111,"durationSource":"https://www.youtube.com/watch?v=l6A2EFkjXq4"},
    {"title":"Yummy Vegetables","url":"https://www.youtube.com/watch?v=YCVindaVQPA","language":"en","source":"https://www.mapleleaflearning.com/album/sing-and-play-blue/song/yummy-vegetables","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":76,"durationSource":"https://www.youtube.com/watch?v=YCVindaVQPA"},
    {"title":"If You’re Sleepy And You Know It","url":"https://www.youtube.com/watch?v=wDLJaMnBJ-s","language":"en","durationSeconds":154,"source":"https://supersimple.com/song/if-youre-sleepy-and-you-know-it/","publisher":"Super Simple Songs","ages":["0~12개월","12~24개월","24~36개월"],"durationSource":"https://www.youtube.com/watch?v=wDLJaMnBJ-s"},
    {"title":"Sweet Dreams","url":"https://www.youtube.com/watch?v=OKbpLQp509Y","language":"en","durationSeconds":188,"source":"https://supersimple.com/song/sweet-dreams/","publisher":"Super Simple Songs","ages":["0~12개월","12~24개월","24~36개월"],"durationSource":"https://www.youtube.com/watch?v=OKbpLQp509Y"},
    {"title":"Nap Time","url":"https://www.youtube.com/watch?v=Yq6qYbwqAk8","language":"en","durationSeconds":165,"source":"https://supersimple.com/song/nap-time/","publisher":"Super Simple Songs","ages":["0~12개월","12~24개월","24~36개월"],"durationSource":"https://www.youtube.com/watch?v=Yq6qYbwqAk8"},
    {"title":"Rock-A-Bye Little One","url":"https://www.youtube.com/watch?v=1jX8XyYvtWs","language":"en","durationSeconds":158,"source":"https://supersimple.com/song/rock-a-bye-little-one/","publisher":"Super Simple Songs","ages":["0~12개월","12~24개월","24~36개월"],"durationSource":"https://www.youtube.com/watch?v=1jX8XyYvtWs"},
    {"title":"With My Heart","url":"https://www.youtube.com/watch?v=G-yr0j5pLQ0","language":"en","durationSeconds":120,"source":"https://supersimple.com/song/with-my-heart-noodle-and-pals/","publisher":"Noodle & Pals","ages":["0~12개월","12~24개월","24~36개월"],"durationSource":"https://www.youtube.com/watch?v=G-yr0j5pLQ0"},
    {"title":"Tucked In My Bed","url":"https://www.youtube.com/watch?v=MXPTSgeb5X4","language":"en","durationSeconds":244,"source":"https://supersimple.com/song/tucked-in-my-bed/","publisher":"Rhymington Square (Super Simple)","ages":["0~12개월","12~24개월","24~36개월"],"durationSource":"https://www.youtube.com/watch?v=MXPTSgeb5X4"},
    {"title":"Row Row Row Your Boat","url":"https://www.youtube.com/watch?v=8RPGN_w5zno","language":"en","durationSeconds":131,"source":"https://supersimple.com/song/row-row-row-your-boat-featuring-noodle-pals/","publisher":"Noodle & Pals","ages":["0~12개월","12~24개월","24~36개월"],"durationSource":"https://www.youtube.com/watch?v=8RPGN_w5zno"},
    {"title":"Peekaboo","url":"https://www.youtube.com/watch?v=lVFj91Z1AfM","language":"en","durationSeconds":92,"source":"https://supersimple.com/song/peekaboo/","publisher":"Super Simple Songs","ages":["0~12개월","12~24개월","24~36개월"],"durationSource":"https://www.youtube.com/watch?v=lVFj91Z1AfM"},
    {"title":"The King of Kindergarten","url":"https://www.youtube.com/watch?v=mz6o8b2bFd0","language":"en","durationSeconds":378,"source":"https://storylineonline.net/books/the-king-of-kindergarten/","publisher":"StorylineOnline","ages":["3~5세"],"durationSource":"https://www.youtube.com/watch?v=mz6o8b2bFd0"},
    {"title":"Star Light, Star Bright (Finny the Shark)","url":"https://www.youtube.com/watch?v=Rpl2CTBilGE","language":"en","durationSeconds":109,"source":"https://supersimple.com/song/star-light-star-bright-finny-the-shark/","publisher":"Super Simple Songs","ages":["0~12개월","12~24개월","24~36개월"],"durationSource":"https://www.youtube.com/watch?v=Rpl2CTBilGE"},
    {"title":"Beddy-Bye Butterfly","url":"https://www.youtube.com/watch?v=ij_eHTvhIlE","language":"en","durationSeconds":206,"source":"https://supersimple.com/song/beddy-bye-butterfly/","publisher":"Super Simple Songs","ages":["0~12개월","12~24개월","24~36개월"],"durationSource":"https://www.youtube.com/watch?v=ij_eHTvhIlE"},
    {"title":"Hush Little Baby","url":"https://www.youtube.com/watch?v=f_raDpgx_3M","language":"en","durationSeconds":143,"source":"https://supersimple.com/song/hush-little-baby/","publisher":"Super Simple Songs","ages":["0~12개월","12~24개월","24~36개월"],"durationSource":"https://www.youtube.com/watch?v=f_raDpgx_3M"},
    {"title":"Five Little Chicks","url":"https://www.youtube.com/watch?v=FSZ9Wy0o4ww","language":"en","durationSeconds":216,"source":"https://supersimple.com/song/five-little-chicks/","publisher":"Super Simple Songs","ages":["0~12개월","12~24개월","24~36개월"],"durationSource":"https://www.youtube.com/watch?v=FSZ9Wy0o4ww"},
    {"title":"My Teddy Bear","url":"https://www.youtube.com/watch?v=666UZRBO5q8","language":"en","durationSeconds":139,"source":"https://supersimple.com/song/my-teddy-bear/","publisher":"Super Simple Songs","ages":["0~12개월","12~24개월","24~36개월"],"durationSource":"https://www.youtube.com/watch?v=666UZRBO5q8"},
    {"title":"Little Snowflake","url":"https://www.youtube.com/watch?v=tbbKjDjMDok","language":"en","durationSeconds":169,"source":"https://supersimple.com/song/little-snowflake/","publisher":"Super Simple Songs","ages":["0~12개월","12~24개월","24~36개월"],"durationSource":"https://www.youtube.com/watch?v=tbbKjDjMDok"},
    {"title":"Hush Little Baby (Storybook)","url":"https://www.youtube.com/watch?v=vEq9Z1dCRFo","language":"en","durationSeconds":159,"source":"https://supersimple.com/super-simple-storytime/hush-little-baby-storybook/","publisher":"Super Simple Play","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/watch?v=vEq9Z1dCRFo"},
    {"title":"Hello Song with Elmo, Abby, and Cookie Monster","url":"https://www.youtube.com/watch?v=h83AEMWKuhM","language":"en","durationSeconds":127,"source":"https://sesameworkshop.org/resources/hello-song/","publisher":"Sesame Street","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/watch?v=h83AEMWKuhM"},
    {"title":"The Sleep Song","url":"https://www.youtube.com/watch?v=gJd1H53yra8","language":"en","durationSeconds":156,"source":"https://sesameworkshop.org/resources/the-sleep-song/","publisher":"Sesame Street","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/watch?v=gJd1H53yra8"},
    {"title":"Sharing Cookies","url":"https://www.youtube.com/watch?v=gMsL8JQtC84","language":"en","durationSeconds":214,"source":"https://sesameworkshop.org/resources/sharing-cookies/","publisher":"Sesame Street","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/watch?v=gMsL8JQtC84"},
    {"title":"Hum Along to Sunny Days With Elmo and Friends","url":"https://www.youtube.com/watch?v=sdACgV2Tx7s","language":"en","durationSeconds":30,"source":"https://sesameworkshop.org/resources/hum-along-to-sunny-days-with-elmo-and-friends/","publisher":"Sesame Street","ages":["0~12개월","12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/watch?v=sdACgV2Tx7s"},
    {"title":"Open Shut Them","url":"https://www.youtube.com/watch?v=RNUZBHlRH4Y","language":"en","durationSeconds":147,"source":"https://supersimple.com/song/open-shut-them/","publisher":"Super Simple Songs","ages":["0~12개월","12~24개월","24~36개월"],"durationSource":"https://www.youtube.com/watch?v=RNUZBHlRH4Y"},
    {"title":"Where Is Baby?","url":"https://www.youtube.com/watch?v=UxyN-HgosQ8","language":"en","durationSeconds":193,"source":"https://supersimple.com/song/where-is-baby/","publisher":"Super Simple Songs","ages":["0~12개월","12~24개월","24~36개월"],"durationSource":"https://www.youtube.com/watch?v=UxyN-HgosQ8"},
    {"title":"Peekaboo with Tobee","url":"https://www.youtube.com/watch?v=r0jXMuhx6xI","language":"en","durationSeconds":230,"source":"https://supersimple.com/sing-along-with-tobee/peekaboo/","publisher":"Tobee & Friends","ages":["12~24개월","24~36개월"],"durationSource":"https://www.youtube.com/watch?v=r0jXMuhx6xI"},
    {"title":"Fishing in the Ball Pit 🔴🟣🟡🔵🟠 Colours Song for Kids","url":"https://www.youtube.com/watch?v=8UuT2iQ7bmI","language":"en","durationSeconds":193,"source":"https://www.youtube.com/@BouncePatrol","publisher":"Bounce Patrol","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@BouncePatrol"},
    {"title":"Fishy Fishy Turtle 🐟🐢 Circle Time Songs - Learn to Wash Your Hands","url":"https://www.youtube.com/watch?v=YSlX8W9vW5w","language":"en","durationSeconds":146,"source":"https://www.youtube.com/@BouncePatrol","publisher":"Bounce Patrol","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@BouncePatrol"},
    {"title":"Can You Find the Yummy Fruit? 🍉","url":"https://www.youtube.com/watch?v=96IRzYOGtps","language":"en","durationSeconds":219,"source":"https://www.youtube.com/@BouncePatrol","publisher":"Bounce Patrol","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@BouncePatrol"},
    {"title":"Alphabet Lunchbox 🍎 ABC Songs for Kids - Learn the alphabet","url":"https://www.youtube.com/watch?v=AbOqY45sxRY","language":"en","durationSeconds":224,"source":"https://www.youtube.com/@BouncePatrol","publisher":"Bounce Patrol","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@BouncePatrol"},
    {"title":"Head, Shoulders, Knees and Toes - with The Mik Maks! Nursery Rhyme","url":"https://www.youtube.com/watch?v=1XnvLRiJq-s","language":"en","durationSeconds":163,"source":"https://www.youtube.com/@BouncePatrol","publisher":"Bounce Patrol","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@BouncePatrol"},
    {"title":"Pop the Bubbles - Learn Colours 🟡🟣🟢🔴 Kids Color Song","url":"https://www.youtube.com/watch?v=7fxR_IsDt5g","language":"en","durationSeconds":147,"source":"https://www.youtube.com/@BouncePatrol","publisher":"Bounce Patrol","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@BouncePatrol"},
    {"title":"Let's Drive - Driving In My Car Song","url":"https://www.youtube.com/watch?v=MWV9PgbR5Ug","language":"en","durationSeconds":183,"source":"https://www.youtube.com/@BouncePatrol","publisher":"Bounce Patrol","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@BouncePatrol"},
    {"title":"What Color Am I Wearing?","url":"https://www.youtube.com/watch?v=TCYVm0aS-Ks","language":"en","durationSeconds":190,"source":"https://www.youtube.com/@BouncePatrol","publisher":"Bounce Patrol","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@BouncePatrol"},
    {"title":"Bounce Like a Bunny! 🐰 Kids Songs & Nursery Rhymes","url":"https://www.youtube.com/watch?v=XtHuyUFtY-Y","language":"en","durationSeconds":126,"source":"https://www.youtube.com/@BouncePatrol","publisher":"Bounce Patrol","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@BouncePatrol"},
    {"title":"See You at the Market - Kids Song about fruits & vegetables","url":"https://www.youtube.com/watch?v=RpSX7xgUS1E","language":"en","durationSeconds":181,"source":"https://www.youtube.com/@BouncePatrol","publisher":"Bounce Patrol","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@BouncePatrol"},
    {"title":"The Animal Sounds Song - Bounce Patrol","url":"https://www.youtube.com/watch?v=LPNetMgYeJU","language":"en","durationSeconds":176,"source":"https://www.youtube.com/@BouncePatrol","publisher":"Bounce Patrol","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@BouncePatrol"},
    {"title":"\"Alphabet Occupations\" - ABC Jobs Song for Kids","url":"https://www.youtube.com/watch?v=r6Oxqyd5qUw","language":"en","durationSeconds":218,"source":"https://www.youtube.com/@BouncePatrol","publisher":"Bounce Patrol","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@BouncePatrol"},
    {"title":"Counting Song","url":"https://www.youtube.com/watch?v=hXjC7jYsR6Y","language":"en","durationSeconds":119,"source":"https://www.youtube.com/@BouncePatrol","publisher":"Bounce Patrol","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@BouncePatrol"},
    {"title":"Colors of the Rainbow - Kids Song","url":"https://www.youtube.com/watch?v=nkN6MPJSzAs","language":"en","durationSeconds":155,"source":"https://www.youtube.com/@BouncePatrol","publisher":"Bounce Patrol","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@BouncePatrol"},
    {"title":"Can You Find the Animals? 🐘","url":"https://www.youtube.com/watch?v=ZK6NsTHa_Ec","language":"en","durationSeconds":220,"source":"https://www.youtube.com/@BouncePatrol","publisher":"Bounce Patrol","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@BouncePatrol"},
    {"title":"\"Alphabet Transport\" - ABC Transportation Song for Kids","url":"https://www.youtube.com/watch?v=zWss7p8DjVU","language":"en","durationSeconds":237,"source":"https://www.youtube.com/@BouncePatrol","publisher":"Bounce Patrol","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@BouncePatrol"},
    {"title":"Alice the Camel - Kids Songs 🐫","url":"https://www.youtube.com/watch?v=1QLNvN4_swY","language":"en","durationSeconds":139,"source":"https://www.youtube.com/@BouncePatrol","publisher":"Bounce Patrol","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@BouncePatrol"},
    {"title":"Ten Little Animals (Counting Animals at the Zoo) 🐘🐒🐊🦋🐧 Kids Counting Song","url":"https://www.youtube.com/watch?v=QNtDnC3KuiM","language":"en","durationSeconds":128,"source":"https://www.youtube.com/@BouncePatrol","publisher":"Bounce Patrol","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@BouncePatrol"},
    {"title":"Five Little Speckled Frogs 🐸 Kids Nursery Rhymes","url":"https://www.youtube.com/watch?v=yefSNXi91kQ","language":"en","durationSeconds":134,"source":"https://www.youtube.com/@BouncePatrol","publisher":"Bounce Patrol","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@BouncePatrol"},
    {"title":"The Ants Go Marching - Kids Songs and Nursery Rhymes","url":"https://www.youtube.com/watch?v=X9LEPmdCQCA","language":"en","durationSeconds":147,"source":"https://www.youtube.com/@BouncePatrol","publisher":"Bounce Patrol","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@BouncePatrol"},
    {"title":"Old MacDonald Had a Farm (Acoustic Version)","url":"https://www.youtube.com/watch?v=V_eNuAqBNwI","language":"en","durationSeconds":220,"source":"https://www.youtube.com/@BouncePatrol","publisher":"Bounce Patrol","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@BouncePatrol"},
    {"title":"Wheels on the Bus - Nursery Rhymes and Kids Songs","url":"https://www.youtube.com/watch?v=hvzMmwRNIfQ","language":"en","durationSeconds":232,"source":"https://www.youtube.com/@BouncePatrol","publisher":"Bounce Patrol","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@BouncePatrol"},
    {"title":"BINGO - Kids Nursery Rhyme","url":"https://www.youtube.com/watch?v=JlermOFGK1M","language":"en","durationSeconds":148,"source":"https://www.youtube.com/@BouncePatrol","publisher":"Bounce Patrol","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@BouncePatrol"},
    {"title":"If You're Happy and You Know It - with The Wiggles @thewiggles","url":"https://www.youtube.com/watch?v=sCbOGCY-3Uk","language":"en","durationSeconds":127,"source":"https://www.youtube.com/@BouncePatrol","publisher":"Bounce Patrol","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@BouncePatrol"},
    {"title":"Rain Rain Go Away - Nursery Rhyme with Rainy Day Activities! Nursery Rhymes & Songs for Children","url":"https://www.youtube.com/watch?v=fyLDlFkxxAo","language":"en","durationSeconds":150,"source":"https://www.youtube.com/@BouncePatrol","publisher":"Bounce Patrol","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@BouncePatrol"},
    {"title":"Five Little Ducks","url":"https://www.youtube.com/watch?v=x-KQvzuxtMc","language":"en","durationSeconds":170,"source":"https://www.youtube.com/@BouncePatrol","publisher":"Bounce Patrol","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@BouncePatrol"},
    {"title":"Ten in the Bed - Nursery Rhymes & Kids Songs","url":"https://www.youtube.com/watch?v=v2eSlYSUvFY","language":"en","durationSeconds":210,"source":"https://www.youtube.com/@BouncePatrol","publisher":"Bounce Patrol","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@BouncePatrol"},
    {"title":"Friends Song","url":"https://www.youtube.com/watch?v=GO8pPyQ3ZpA","language":"en","durationSeconds":177,"source":"https://www.youtube.com/@BouncePatrol","publisher":"Bounce Patrol","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@BouncePatrol"},
    {"title":"Teeny Tiny Ballerina 🩰 – Kids Song","url":"https://www.youtube.com/watch?v=bBv-lP_8bVE","language":"en","durationSeconds":151,"source":"https://www.youtube.com/@BouncePatrol/videos","publisher":"Bounce Patrol","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@BouncePatrol/videos"},
    {"title":"Can You Find the Vehicles? 🚒","url":"https://www.youtube.com/watch?v=O3PoiNME29Q","language":"en","durationSeconds":239,"source":"https://www.youtube.com/@BouncePatrol/videos","publisher":"Bounce Patrol","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@BouncePatrol/videos"},
    {"title":"Finger Family - Jobs and Occupations 👩‍⚕️👩‍🚒👨‍🏫 Kids Nursery Rhymes","url":"https://www.youtube.com/watch?v=kIrUHPvIaVQ","language":"en","durationSeconds":111,"source":"https://www.youtube.com/@BouncePatrol/videos","publisher":"Bounce Patrol","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@BouncePatrol/videos"},
    {"title":"The Clothing Song","url":"https://www.youtube.com/watch?v=_cBmnRsh8Hw","language":"en","durationSeconds":65,"source":"https://www.youtube.com/@Mapleleaflearning","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@Mapleleaflearning"},
    {"title":"Vehicles Song with The Kids' Picture Show","url":"https://www.youtube.com/watch?v=a06OryxLE_Q","language":"en","durationSeconds":90,"source":"https://www.youtube.com/@Mapleleaflearning","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@Mapleleaflearning"},
    {"title":"Good Morning Song for Kids","url":"https://www.youtube.com/watch?v=-0o79IMmAYE","language":"en","durationSeconds":135,"source":"https://www.youtube.com/@Mapleleaflearning","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@Mapleleaflearning"},
    {"title":"What's your name?","url":"https://www.youtube.com/watch?v=Uv1JkBL5728","language":"en","durationSeconds":57,"source":"https://www.youtube.com/@Mapleleaflearning","publisher":"Maple Leaf Learning","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@Mapleleaflearning"},
    {"title":"Where is it?","url":"https://www.youtube.com/watch?v=8F0NYBBKczM","language":"en","durationSeconds":94,"source":"https://www.youtube.com/@Mapleleaflearning","publisher":"Maple Leaf Learning","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@Mapleleaflearning"},
    {"title":"Learn Vehicles for Kids","url":"https://www.youtube.com/watch?v=ACDZebcb2R0","language":"en","durationSeconds":308,"source":"https://www.youtube.com/@Mapleleaflearning","publisher":"Maple Leaf Learning","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@Mapleleaflearning"},
    {"title":"Open, Close!","url":"https://www.youtube.com/watch?v=E_VcSQn73do","language":"en","durationSeconds":111,"source":"https://www.youtube.com/@Mapleleaflearning","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@Mapleleaflearning"},
    {"title":"Walking in the Garden","url":"https://www.youtube.com/watch?v=ZdLRBCefQVo","language":"en","durationSeconds":158,"source":"https://www.youtube.com/@Mapleleaflearning","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@Mapleleaflearning"},
    {"title":"What Do You Do Every Day?","url":"https://www.youtube.com/watch?v=n8udKiSaN1A","language":"en","durationSeconds":88,"source":"https://www.youtube.com/@Mapleleaflearning","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@Mapleleaflearning"},
    {"title":"Let's Go to the Playground","url":"https://www.youtube.com/watch?v=DjYzRZidCFE","language":"en","durationSeconds":146,"source":"https://www.youtube.com/@Mapleleaflearning","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@Mapleleaflearning"},
    {"title":"Can You Find Something Purple?","url":"https://www.youtube.com/watch?v=mhnjryKCoL8","language":"en","durationSeconds":122,"source":"https://www.youtube.com/@Mapleleaflearning","publisher":"Maple Leaf Learning","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@Mapleleaflearning"},
    {"title":"If All the Raindrops","url":"https://www.youtube.com/watch?v=cwA3DXxiFoI","language":"en","durationSeconds":149,"source":"https://www.youtube.com/@Mapleleaflearning","publisher":"Maple Leaf Learning","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@Mapleleaflearning"},
    {"title":"Can You Find Something Yellow?","url":"https://www.youtube.com/watch?v=H5NCQqT6rhE","language":"en","durationSeconds":122,"source":"https://www.youtube.com/@Mapleleaflearning","publisher":"Maple Leaf Learning","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@Mapleleaflearning"},
    {"title":"Can / Can't - Simple Skits","url":"https://www.youtube.com/watch?v=oCAZMW4jMX8","language":"en","durationSeconds":66,"source":"https://www.youtube.com/@Mapleleaflearning","publisher":"Maple Leaf Learning","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@Mapleleaflearning"},
    {"title":"Like Don't Like - Simple Skits","url":"https://www.youtube.com/watch?v=W_siaVSv3Qs","language":"en","durationSeconds":65,"source":"https://www.youtube.com/@Mapleleaflearning","publisher":"Maple Leaf Learning","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@Mapleleaflearning"},
    {"title":"Self Introduction","url":"https://www.youtube.com/watch?v=KCZAtgacc7I","language":"en","durationSeconds":91,"source":"https://www.youtube.com/@Mapleleaflearning","publisher":"Maple Leaf Learning","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@Mapleleaflearning"},
    {"title":"What Is It? - Simple Skits","url":"https://www.youtube.com/watch?v=QaVtMIpObH8","language":"en","durationSeconds":110,"source":"https://www.youtube.com/@Mapleleaflearning","publisher":"Maple Leaf Learning","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@Mapleleaflearning"},
    {"title":"Like To - Simple Skits","url":"https://www.youtube.com/watch?v=onzg3RF4-xk","language":"en","durationSeconds":77,"source":"https://www.youtube.com/@Mapleleaflearning","publisher":"Maple Leaf Learning","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@Mapleleaflearning"},
    {"title":"What Do You Want? - Simple Skits","url":"https://www.youtube.com/watch?v=_ISGxmJYliU","language":"en","durationSeconds":78,"source":"https://www.youtube.com/@Mapleleaflearning","publisher":"Maple Leaf Learning","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@Mapleleaflearning"},
    {"title":"What Can You Make With Your Hands - Simple Skits","url":"https://www.youtube.com/watch?v=jtvoFbXML6g","language":"en","durationSeconds":106,"source":"https://www.youtube.com/@Mapleleaflearning","publisher":"Maple Leaf Learning","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@Mapleleaflearning"},
    {"title":"Counting with Bugs - Simple Skits","url":"https://www.youtube.com/watch?v=F10LRMyMw5E","language":"en","durationSeconds":67,"source":"https://www.youtube.com/@Mapleleaflearning","publisher":"Maple Leaf Learning","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@Mapleleaflearning"},
    {"title":"What do you do every day? - Simple Skits","url":"https://www.youtube.com/watch?v=caZwVE4Ij5I","language":"en","durationSeconds":103,"source":"https://www.youtube.com/@Mapleleaflearning","publisher":"Maple Leaf Learning","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@Mapleleaflearning"},
    {"title":"What do you see? - Simple Skits","url":"https://www.youtube.com/watch?v=p1C_bG1wwvA","language":"en","durationSeconds":67,"source":"https://www.youtube.com/@Mapleleaflearning","publisher":"Maple Leaf Learning","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@Mapleleaflearning"},
    {"title":"What Are You Wearing? - Simple Skits","url":"https://www.youtube.com/watch?v=h6CvRv-AH2Y","language":"en","durationSeconds":86,"source":"https://www.youtube.com/@Mapleleaflearning","publisher":"Maple Leaf Learning","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@Mapleleaflearning"},
    {"title":"Learn Musical Instrument Vocabulary","url":"https://www.youtube.com/watch?v=x_KNuMbELgI","language":"en","durationSeconds":118,"source":"https://www.youtube.com/@Mapleleaflearning","publisher":"Maple Leaf Learning","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@Mapleleaflearning"},
    {"title":"Learn Pet Vocabulary","url":"https://www.youtube.com/watch?v=rOCDzMZ-uq4","language":"en","durationSeconds":118,"source":"https://www.youtube.com/@Mapleleaflearning","publisher":"Maple Leaf Learning","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@Mapleleaflearning"},
    {"title":"Learn Singular Fruit Vocabulary","url":"https://www.youtube.com/watch?v=urzLO3aAyPE","language":"en","durationSeconds":190,"source":"https://www.youtube.com/@Mapleleaflearning","publisher":"Maple Leaf Learning","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@Mapleleaflearning"},
    {"title":"Farm Animals","url":"https://www.youtube.com/watch?v=V_F75acghoA","language":"en","durationSeconds":190,"source":"https://www.youtube.com/@Mapleleaflearning","publisher":"Maple Leaf Learning","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@Mapleleaflearning"},
    {"title":"What Is It Doing?","url":"https://www.youtube.com/watch?v=E7EYl5QfKkU","language":"en","durationSeconds":140,"source":"https://www.youtube.com/@Mapleleaflearning/videos","publisher":"Maple Leaf Learning","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@Mapleleaflearning/videos"},
    {"title":"I Love Horses!","url":"https://www.youtube.com/watch?v=-LxZpH_Myqk","language":"en","durationSeconds":106,"source":"https://www.youtube.com/@Mapleleaflearning/videos","publisher":"Maple Leaf Learning","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@Mapleleaflearning/videos"},
    {"title":"What's That Sound?","url":"https://www.youtube.com/watch?v=oMbskHJxWmI","language":"en","durationSeconds":129,"source":"https://www.youtube.com/@Mapleleaflearning/videos","publisher":"Maple Leaf Learning","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@Mapleleaflearning/videos"},
    {"title":"What's That?","url":"https://www.youtube.com/watch?v=sUwNdoOmcJM","language":"en","durationSeconds":170,"source":"https://www.youtube.com/@Mapleleaflearning/videos","publisher":"Maple Leaf Learning","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@Mapleleaflearning/videos"},
    {"title":"Where Do You Want to Go?","url":"https://www.youtube.com/watch?v=eigYHk2vmpA","language":"en","durationSeconds":111,"source":"https://www.youtube.com/@Mapleleaflearning/videos","publisher":"Maple Leaf Learning","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@Mapleleaflearning/videos"},
    {"title":"It's so Big!","url":"https://www.youtube.com/watch?v=JVZbGrlr1-Y","language":"en","durationSeconds":102,"source":"https://www.youtube.com/@Mapleleaflearning/videos","publisher":"Maple Leaf Learning","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@Mapleleaflearning/videos"},
    {"title":"Hey! What's That Sound?","url":"https://www.youtube.com/watch?v=StJqG9qq-Vc","language":"en","durationSeconds":198,"source":"https://www.youtube.com/@Mapleleaflearning/videos","publisher":"Maple Leaf Learning","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@Mapleleaflearning/videos"},
    {"title":"Look at All the Sea Animals!","url":"https://www.youtube.com/watch?v=rI8Zzzan2c4","language":"en","durationSeconds":113,"source":"https://www.youtube.com/@Mapleleaflearning/videos","publisher":"Maple Leaf Learning","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@Mapleleaflearning/videos"},
    {"title":"A Monkey Playing the Drums!","url":"https://www.youtube.com/watch?v=8utpmlS1ITQ","language":"en","durationSeconds":101,"source":"https://www.youtube.com/@Mapleleaflearning/videos","publisher":"Maple Leaf Learning","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@Mapleleaflearning/videos"},
    {"title":"Where Do Bears Live?","url":"https://www.youtube.com/watch?v=upTv8T2FVqg","language":"en","durationSeconds":135,"source":"https://www.youtube.com/@Mapleleaflearning/videos","publisher":"Maple Leaf Learning","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@Mapleleaflearning/videos"},
    {"title":"To the Zoo!","url":"https://www.youtube.com/watch?v=5MXJS_9cZW4","language":"en","durationSeconds":250,"source":"https://www.youtube.com/@Mapleleaflearning/videos","publisher":"Maple Leaf Learning","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@Mapleleaflearning/videos"},
    {"title":"Days of the Week Song","url":"https://www.youtube.com/watch?v=mXMofxtDPUQ","language":"en","durationSeconds":149,"source":"https://www.youtube.com/@TheSingingWalrus","publisher":"The Singing Walrus","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@TheSingingWalrus"},
    {"title":"Months of the Year Song","url":"https://www.youtube.com/watch?v=Fe9bnYRzFvk","language":"en","durationSeconds":212,"source":"https://www.youtube.com/@TheSingingWalrus","publisher":"The Singing Walrus","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@TheSingingWalrus"},
    {"title":"Hello Song for Kids","url":"https://www.youtube.com/watch?v=gghDRJVxFxU","language":"en","durationSeconds":131,"source":"https://www.youtube.com/@TheSingingWalrus","publisher":"The Singing Walrus","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@TheSingingWalrus"},
    {"title":"Good Morning Song for Kids (with lyrics)","url":"https://www.youtube.com/watch?v=CuI_p7a9VGs","language":"en","durationSeconds":157,"source":"https://www.youtube.com/@TheSingingWalrus","publisher":"The Singing Walrus","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@TheSingingWalrus"},
    {"title":"Numbers 1-20 Song","url":"https://www.youtube.com/watch?v=qi8_BWg8WDU","language":"en","durationSeconds":113,"source":"https://www.youtube.com/@TheSingingWalrus","publisher":"The Singing Walrus","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@TheSingingWalrus"},
    {"title":"ABC Phonics Song","url":"https://www.youtube.com/watch?v=bNg-ZQligKQ","language":"en","durationSeconds":325,"source":"https://www.youtube.com/@TheSingingWalrus","publisher":"The Singing Walrus","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@TheSingingWalrus"},
    {"title":"Goodbye Song for kids","url":"https://www.youtube.com/watch?v=0LDArAJf7-c","language":"en","durationSeconds":194,"source":"https://www.youtube.com/@TheSingingWalrus","publisher":"The Singing Walrus","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@TheSingingWalrus"},
    {"title":"Counting 1-10 Song","url":"https://www.youtube.com/watch?v=DR-cfDsHCGA","language":"en","durationSeconds":162,"source":"https://www.youtube.com/@TheSingingWalrus","publisher":"The Singing Walrus","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@TheSingingWalrus"},
    {"title":"Rainbow Colors Song","url":"https://www.youtube.com/watch?v=SLZcWGQQsmg","language":"en","durationSeconds":187,"source":"https://www.youtube.com/@TheSingingWalrus","publisher":"The Singing Walrus","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@TheSingingWalrus"},
    {"title":"Clean Up Song","url":"https://www.youtube.com/watch?v=gPq7wzGEjqE","language":"en","durationSeconds":172,"source":"https://www.youtube.com/@TheSingingWalrus","publisher":"The Singing Walrus","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@TheSingingWalrus"},
    {"title":"Feelings Song","url":"https://www.youtube.com/watch?v=KivttwaXQZ4","language":"en","durationSeconds":262,"source":"https://www.youtube.com/@TheSingingWalrus","publisher":"The Singing Walrus","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@TheSingingWalrus"},
    {"title":"Tooth Bugs Go Away","url":"https://www.youtube.com/watch?v=oQrcmcP6bhs","language":"en","durationSeconds":193,"source":"https://www.youtube.com/@TheSingingWalrus","publisher":"The Singing Walrus","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@TheSingingWalrus"},
    {"title":"So Many Colors, So Many Shapes","url":"https://www.youtube.com/watch?v=ZiOSzuXjDD0","language":"en","durationSeconds":294,"source":"https://www.youtube.com/@TheSingingWalrus","publisher":"The Singing Walrus","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@TheSingingWalrus"},
    {"title":"Sun, Moon, and Stars","url":"https://www.youtube.com/watch?v=vcUyDAO1Fk0","language":"en","durationSeconds":221,"source":"https://www.youtube.com/@TheSingingWalrus","publisher":"The Singing Walrus","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@TheSingingWalrus"},
    {"title":"ABC Lullaby","url":"https://www.youtube.com/watch?v=g7BpB98MnpI","language":"en","durationSeconds":173,"source":"https://www.youtube.com/@TheSingingWalrus","publisher":"The Singing Walrus","ages":["0~12개월","12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@TheSingingWalrus"},
    {"title":"Weather Song for kids","url":"https://www.youtube.com/watch?v=tfAB4BXSHOA","language":"en","durationSeconds":146,"source":"https://www.youtube.com/@TheSingingWalrus","publisher":"The Singing Walrus","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@TheSingingWalrus"},
    {"title":"Transportation Song","url":"https://www.youtube.com/watch?v=Ut-HbauKzDw","language":"en","durationSeconds":177,"source":"https://www.youtube.com/@TheSingingWalrus","publisher":"The Singing Walrus","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@TheSingingWalrus"},
    {"title":"Row row row your boat video","url":"https://www.youtube.com/watch?v=UV8mI5RIs3A","language":"en","durationSeconds":111,"source":"https://www.youtube.com/@TheSingingWalrus","publisher":"The Singing Walrus","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@TheSingingWalrus"},
    {"title":"Shapes song for kids","url":"https://www.youtube.com/watch?v=OEbRDtCAFdU","language":"en","durationSeconds":228,"source":"https://www.youtube.com/@TheSingingWalrus","publisher":"The Singing Walrus","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@TheSingingWalrus"},
    {"title":"Fruit Song for Kids","url":"https://www.youtube.com/watch?v=mfReSbQ7jzE","language":"en","durationSeconds":203,"source":"https://www.youtube.com/@TheSingingWalrus","publisher":"The Singing Walrus","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@TheSingingWalrus"},
    {"title":"Get Dressed for the Day Song","url":"https://www.youtube.com/watch?v=KDE6i_ZZkFU","language":"en","durationSeconds":116,"source":"https://www.youtube.com/@TheSingingWalrus/videos","publisher":"The Singing Walrus","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@TheSingingWalrus/videos"},
    {"title":"Please and Thank You Song","url":"https://www.youtube.com/watch?v=zXIxDoCRc84","language":"en","durationSeconds":153,"source":"https://www.youtube.com/@TheSingingWalrus/videos","publisher":"The Singing Walrus","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@TheSingingWalrus/videos"},
    {"title":"It's a Beautiful Day","url":"https://www.youtube.com/watch?v=Iw8FddccIkQ","language":"en","durationSeconds":220,"source":"https://www.youtube.com/@TheSingingWalrus/videos","publisher":"The Singing Walrus","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@TheSingingWalrus/videos"},
    {"title":"Wash Your Hands Song","url":"https://www.youtube.com/watch?v=dDHJW4r3elE","language":"en","durationSeconds":201,"source":"https://www.youtube.com/@TheSingingWalrus/videos","publisher":"The Singing Walrus","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@TheSingingWalrus/videos"},
    {"title":"Vegetable Song","url":"https://www.youtube.com/watch?v=RE5tvaveVak","language":"en","durationSeconds":258,"source":"https://www.youtube.com/@TheSingingWalrus/videos","publisher":"The Singing Walrus","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@TheSingingWalrus/videos"},
    {"title":"Animal Sounds Song","url":"https://www.youtube.com/watch?v=zgJle_VO7Gk","language":"en","durationSeconds":345,"source":"https://www.youtube.com/@TheSingingWalrus/videos","publisher":"The Singing Walrus","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@TheSingingWalrus/videos"},
    {"title":"Funky Counting Song","url":"https://www.youtube.com/watch?v=HkkYaj0m6cg","language":"en","durationSeconds":252,"source":"https://www.youtube.com/@TheSingingWalrus/videos","publisher":"The Singing Walrus","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@TheSingingWalrus/videos"},
    {"title":"Colors Song for Kids","url":"https://www.youtube.com/watch?v=MVRxGb33-oQ","language":"en","durationSeconds":192,"source":"https://www.youtube.com/@TheSingingWalrus/videos","publisher":"The Singing Walrus","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@TheSingingWalrus/videos"},
    {"title":"Friends Song","url":"https://www.youtube.com/watch?v=bVCKj0T9-gc","language":"en","durationSeconds":188,"source":"https://www.youtube.com/@TheSingingWalrus/videos","publisher":"The Singing Walrus","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@TheSingingWalrus/videos"}
  ],
  "숫자·색깔·모양 같은 기초 개념": [
    {
      "title": "아기상어와 숫자송 모음",
      "url": "https://www.youtube.com/watch?v=pT6fKuzTrXY",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=pT6fKuzTrXY",
      "durationSeconds": 1572,
      "durationSource": "https://www.youtube.com/watch?v=pT6fKuzTrXY"
    },
    {
      "title": "공룡과 숫자 놀이 해요",
      "url": "https://www.youtube.com/watch?v=byjdsnsOfHs",
      "durationSeconds": 226,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=byjdsnsOfHs"
    },
    {
      "title": "호기와 친구들의 색깔놀이",
      "url": "https://www.youtube.com/watch?v=Gp48J8epmpI",
      "durationSeconds": 162,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=Gp48J8epmpI"
    },
    {
      "title": "핑크퐁 꼬리가 어디갔지? 동물 꼬리 찾기",
      "url": "https://www.youtube.com/watch?v=WEzFNy-MD3Q",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=WEzFNy-MD3Q",
      "durationSeconds": 205,
      "durationSource": "https://www.youtube.com/watch?v=WEzFNy-MD3Q"
    },
    {
      "title": "상어가족 색깔이 어디갔지? | 아기상어 토이송 모음집",
      "url": "https://www.youtube.com/watch?v=5Knn21yvw8M",
      "durationSeconds": 612,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=5Knn21yvw8M"
    },
    {
      "title": "따라 그리면서 배워요 | 공룡, 모양, 숫자",
      "url": "https://www.youtube.com/watch?v=lo6AHBdLuPY",
      "durationSeconds": 1105,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=lo6AHBdLuPY"
    },
    {
      "title": "동글동글 동물 그리기 | 다양한 모양으로 동물을 그려요",
      "url": "https://www.youtube.com/watch?v=lhvfTZ7rtl0",
      "durationSeconds": 104,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=lhvfTZ7rtl0"
    },
    {
      "title": "모양 탐험 | 모양을 배워요",
      "url": "https://www.youtube.com/watch?v=G5X0J64o-rc",
      "durationSeconds": 106,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=G5X0J64o-rc"
    },
    {
      "title": "네모 로봇 | 모양을 배워요",
      "url": "https://www.youtube.com/watch?v=FXiwnF2IuMo",
      "durationSeconds": 111,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=FXiwnF2IuMo"
    },
    {
      "title": "모양 서커스 | 모양을 배워요",
      "url": "https://www.youtube.com/watch?v=W5CevChG5uc",
      "durationSeconds": 93,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=W5CevChG5uc"
    },
    {
      "title": "유니콘의 색깔이 사라졌어요!",
      "url": "https://www.youtube.com/watch?v=0kdFfbPXdh0",
      "durationSeconds": 285,
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYOP1YWxrlvoYq-URyQiNgry",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "숫자 모양송",
      "url": "https://www.youtube.com/watch?v=b2hNcf3QAyk",
      "durationSeconds": 79,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=b2hNcf3QAyk",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "열 마리 상어 🦈",
      "url": "https://www.youtube.com/watch?v=rcOH9ASlbBU",
      "durationSeconds": 194,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=rcOH9ASlbBU",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "내 색깔을 돌려줘!",
      "url": "https://www.youtube.com/watch?v=WxYUV7is1oo",
      "durationSeconds": 625,
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYMpFZYYjL7vX45Y2_DVGwAD",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "알록달록 상어가족",
      "url": "https://www.youtube.com/watch?v=dW5wqLIBtqc",
      "durationSeconds": 280,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=dW5wqLIBtqc",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "🌈 내 색깔 어디 갔지?",
      "url": "https://www.youtube.com/watch?v=ZSr3Jmp7byU",
      "durationSeconds": 201,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=ZSr3Jmp7byU",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "아기상어 123",
      "url": "https://www.youtube.com/watch?v=YUAUnjsEqXw",
      "durationSeconds": 82,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=YUAUnjsEqXw",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "무지개 색깔 동요 l 타요 컬러송 l 색깔송 l 빨강 용감한 소방차 파랑 경찰차 l 자동차 컬러 퀴즈쇼",
      "url": "https://www.youtube.com/watch?v=Z1gSNgmHJfo",
      "durationSeconds": 395,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=Z1gSNgmHJfo",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "타요 인기동요 진찰송 l 색깔송 l 무지개 버스 타요 l 색깔배우기 l 소방차 색칠하기 l 포크레인 색칠하기",
      "url": "https://www.youtube.com/watch?v=lvDqIQmKt4Q",
      "durationSeconds": 268,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=lvDqIQmKt4Q",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "무지개 색깔 동요 l 타요 컬러송 l 색깔송 l 자동차들의 무지개색 페인트 파티 l 빨주노초파남보 자동차들",
      "url": "https://www.youtube.com/watch?v=hL0kJjb36gU",
      "durationSeconds": 446,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=hL0kJjb36gU",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "무지개 색깔 동요 l 타요 컬러송 l 최고의 정비사 하나 출동! l 자동차와 아기 오리들 l 색깔송 l 빨간자동차 노란 자동차",
      "url": "https://www.youtube.com/watch?v=y_RblIZJOgI",
      "durationSeconds": 358,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=y_RblIZJOgI",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "다섯 손가락",
      "url": "https://www.youtube.com/watch?v=Rhf7sNcG-a4",
      "durationSeconds": 113,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=Rhf7sNcG-a4",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "핑크퐁! 숫자 쓰기",
      "url": "https://www.youtube.com/watch?v=amOjQsKqw6k",
      "durationSeconds": 128,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=amOjQsKqw6k",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "잘잘잘",
      "url": "https://www.youtube.com/watch?v=B2afJNPV0rE",
      "durationSeconds": 108,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=B2afJNPV0rE",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {"title":"숫자 1 배우기 · 알 하나 타조 한 마리","url":"https://www.youtube.com/watch?v=3IXylvqA1gM","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=761","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":227,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"색깔놀이송","url":"https://www.youtube.com/watch?v=PrukFDnHMaM","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=719","publisher":"Super JoJo-인기동요","durationSeconds":230,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"알록달록 알 찾기","url":"https://www.youtube.com/watch?v=d9l-bUahlds","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=753","publisher":"핑크퐁","durationSeconds":99,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"코코몽의 1, 2, 3, 4 숫자놀이","url":"https://www.youtube.com/watch?v=rlxJ_CU0bEY","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=773","publisher":"코코몽","durationSeconds":188,"ages":["24~36개월","3~5세"]},
    {"title":"숫자 2 배우기 · 우린 짝꿍, 두 개 짝꿍","url":"https://www.youtube.com/watch?v=MkSwNKFNY2M","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=761","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":199,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"다섯 마리 아기 물고기","url":"https://www.youtube.com/watch?v=WmdzuTsWby4","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=753","publisher":"핑크퐁","durationSeconds":124,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"코코몽을 찾아라! 다섯까지 세기","url":"https://www.youtube.com/watch?v=q5UIX75Ongo","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=773","publisher":"코코몽","durationSeconds":91,"ages":["24~36개월","3~5세"]},
    {"title":"숫자 3 배우기 · 곰 세 마리","url":"https://www.youtube.com/watch?v=PLQSlvgX3NA","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=761","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":86,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"숫자 놀이 체조 모음","url":"https://www.youtube.com/watch?v=bFkWjEnvZYE","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=751","publisher":"핑크퐁","durationSeconds":522,"ages":["3~5세"]},
    {"title":"숫자 4 배우기 · 하나 둘 셋 넷, 바다 탐험","url":"https://www.youtube.com/watch?v=oE50_Iut8f8","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=761","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":69,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"동그라미 세모 네모 체조 모음","url":"https://www.youtube.com/watch?v=sUvsThPbfwI","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=751","publisher":"핑크퐁","durationSeconds":740,"ages":["3~5세"]},
    {"title":"숫자 5 배우기 · 다섯 원숭이의 하루","url":"https://www.youtube.com/watch?v=EjRCPXJn4i0","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=761","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":98,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"숫자 6 배우기 · 여섯 마리 꼬꼬","url":"https://www.youtube.com/watch?v=A657_XKKUmY","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=761","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":237,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"숫자 7 배우기 · 일곱 마리 아기 염소","url":"https://www.youtube.com/watch?v=TPlMT0ZIGQ0","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=761","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":207,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"숫자 8 배우기 · 여덟 개 문어 다리","url":"https://www.youtube.com/watch?v=uCDvYKo75uQ","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=761","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":241,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"숫자 9 배우기 · 아홉 마리 생쥐","url":"https://www.youtube.com/watch?v=WgEyCpSFy6Q","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=761","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":176,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"숫자 10 배우기 · 열 마리 참새","url":"https://www.youtube.com/watch?v=GPsWw4iicvk","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=761","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":192,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"손가락 숫자 세기","url":"https://www.youtube.com/watch?v=5jfg9TZ7Rv8","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=761","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":136,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"1부터 20까지 수세기","url":"https://www.youtube.com/watch?v=_T5hgwnR48c","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=761","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":90,"ages":["24~36개월","3~5세"]},
    {"title":"1부터 100까지 숫자세기","url":"https://www.youtube.com/watch?v=lXzBADzxoHc","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=761","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":105,"ages":["24~36개월","3~5세"]},
    {"title":"톰토미 숫자송","url":"https://www.youtube.com/watch?v=utl7zy3bLcY","language":"ko","durationSeconds":81,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=783","publisher":"톰토미","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=783"},
    {"title":"모양 따라 춤춰요","url":"https://www.youtube.com/watch?v=9AxZ1T4iXsA","language":"ko","durationSeconds":174,"source":"https://www.youtube.com/@hogi_korean","publisher":"호기·핑크퐁","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@hogi_korean"},
    {"title":"알록달록 미끄럼틀","url":"https://www.youtube.com/watch?v=_oSrOF9eSEA","language":"ko","durationSeconds":107,"source":"https://www.youtube.com/@hogi_korean","publisher":"호기·핑크퐁","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@hogi_korean"},
    {"title":"칙칙폭폭 색깔 기차","url":"https://www.youtube.com/watch?v=fu1bwFGiqyI","language":"ko","durationSeconds":152,"source":"https://www.youtube.com/@hogi_korean","publisher":"호기·핑크퐁","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@hogi_korean"},
    {"title":"하나 둘 셋, 오리와 숫자 세기","url":"https://www.youtube.com/watch?v=uP7sxkdH20k","language":"ko","durationSeconds":141,"source":"https://www.youtube.com/@hogi_korean","publisher":"호기·핑크퐁","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@hogi_korean"}
  ],
  "식사 습관 (앉아서 먹기, 골고루 먹기)": [
    {
      "title": "#냠냠친구 | 바르게 식사해요🍽️ | 식사 예절을 배워요! | 생활습관 동요 | 유아 교육 | 유치원 동요 | 핑크퐁! 인기동요",
      "url": "https://www.youtube.com/watch?v=McmFhxZAZqM",
      "durationSeconds": 142,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=McmFhxZAZqM&pp=ygUU7Iud7IKsIOyKteq0gCDrj5nsmpQ%3D"
    },
    {
      "title": "#냠냠친구 편식하지 말고 골고루 먹어요 | 골고루송 | 올바른 식습관 | 핑크퐁! 생활습관동요",
      "url": "https://www.youtube.com/watch?v=vp_uluK4_cM",
      "durationSeconds": 84,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=vp_uluK4_cM&pp=ygUU7Iud7IKsIOyKteq0gCDrj5nsmpTSBwkJRwwBhyohjO8%3D"
    },
    {
      "title": "#냠냠친구 | 핑크퐁 아기상어와 냠냠 골고루 먹어요! | +모음집 | 밥 먹을 때 보기 좋은 동요 모음🥄 | 골고루송, 밥이 좋아, 할아버지 상어의 조개빵 외 | 핑크퐁! 인기동요",
      "url": "https://www.youtube.com/watch?v=OeA16WxP9to",
      "durationSeconds": 3527,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=OeA16WxP9to&pp=ygUU7Iud7IKsIOyKteq0gCDrj5nsmpQ%3D"
    },
    {
      "title": "식습관 동요 ♬ 알록달록냠냠냠",
      "url": "https://www.youtube.com/watch?v=J5ZMY3ejZsk",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=J5ZMY3ejZsk&pp=ygUU7Iud7IKsIOyKteq0gCDrj5nsmpTSBwkJRwwBhyohjO8%3D",
      "durationSeconds": 230,
      "durationSource": "https://www.youtube.com/watch?v=J5ZMY3ejZsk"
    },
    {
      "title": "#냠냠친구 | 핑크퐁 아기상어 먹방 동요 특집 | 핑크퐁 맛있는 식사송! | 엄마 아빠 밥 먹을 때 보기 좋은 동요 | 골고루송, 공룡 요리사 외 | +모음집 | 핑크퐁! 인기동요",
      "url": "https://www.youtube.com/watch?v=RhSl7ch63HU",
      "durationSeconds": 1710,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=RhSl7ch63HU&pp=ygUU7Iud7IKsIOyKteq0gCDrj5nsmpQ%3D"
    },
    {
      "title": "식사예절을 배워요 | 생활습관 편 | 40분 동요모음 | 메너송 | 누리과정 | 정리정돈 | 스스로 응가해요 | 손 씻기송 | 베이비버스 인기동요 | BabyBus",
      "url": "https://www.youtube.com/watch?v=xT2pgbRgbdM",
      "durationSeconds": 2399,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=xT2pgbRgbdM&pp=ygUU7Iud7IKsIOyKteq0gCDrj5nsmpQ%3D"
    },
    {
      "title": "🥕 골고루송 | 냠냠 식사송 | 편식하지 말고 골고루 먹어요 | 올바른 식습관 | 생활습관동요",
      "url": "https://www.youtube.com/watch?v=6v6D7Fewe68",
      "durationSeconds": 66,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=6v6D7Fewe68&pp=ygUU7Iud7IKsIOyKteq0gCDrj5nsmpTSBwkJRwwBhyohjO8%3D"
    },
    {
      "title": "20분⭐음식 동요 모음집🥣| 음식송 | 인기동요 | 어린이동요 | 로티프렌즈",
      "url": "https://www.youtube.com/watch?v=9usmoN5Pl_s",
      "durationSeconds": 1195,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=9usmoN5Pl_s&pp=ygUU7Iud7IKsIOyKteq0gCDrj5nsmpQ%3D"
    },
    {
      "title": "냠냠! 바른 식사 예절을 배워요🥄 | 식사 예절송🍚 | 맛있게 바르게 먹어요! | 누리과정 | 생활습관 | 어린이 교육 동요 | 베베핀 Bebefinn - 키즈 인기 동요",
      "url": "https://www.youtube.com/watch?v=7IPlzOBDxSc",
      "durationSeconds": 1810,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=7IPlzOBDxSc&pp=ygUU7Iud7IKsIOyKteq0gCDrj5nsmpQ%3D"
    },
    {
      "title": "음식을 골고루 먹어요! | 예스 네오! | 식습관 | 동요모음 | 어린이 노래 | 베이비버스 인기동요 | BabyBus",
      "url": "https://www.youtube.com/watch?v=BXYPd5LekTk",
      "durationSeconds": 1790,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=BXYPd5LekTk&pp=ygUU7Iud7IKsIOyKteq0gCDrj5nsmpQ%3D"
    },
    {
      "title": "#냠냠친구🥒 | 베베핀과 좋은 식습관을 배워봐요! | 🥕맛있는 음식 동요 | 건강한 식사 예절, 골고루 먹어요 | 베베핀 Bebefinn - 키즈 인기 동요",
      "url": "https://www.youtube.com/watch?v=nvoyYsRnpLI",
      "durationSeconds": 1823,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=nvoyYsRnpLI&pp=ygUU7Iud7IKsIOyKteq0gCDrj5nsmpTSBwkJRwwBhyohjO8%3D"
    },
    {
      "title": "냠냠! 호이와 맛있는 과일 채소 먹어요 🍊 | +모음집 | 호이의 놀이교실 | 식습관 동요 | 생활습관동요 | 핑크퐁! 인기동요",
      "url": "https://www.youtube.com/watch?v=jBgSYk3Oeqg",
      "durationSeconds": 449,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=jBgSYk3Oeqg&pp=ygUU7Iud7IKsIOyKteq0gCDrj5nsmpQ%3D"
    },
    {
      "title": "뽀로로 놀이동요 | 뽀로로 아침 식사송 | 냠냠, 밥 먹을 시간이야 ! | 골고루 식사 예절 송 | 뽀로로와노래해요",
      "url": "https://www.youtube.com/watch?v=6okMhJSC9dc",
      "durationSeconds": 748,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=6okMhJSC9dc&pp=ygUU7Iud7IKsIOyKteq0gCDrj5nsmpQ%3D"
    },
    {
      "title": "#냠냠친구 꼭꼭 먹을 만큼만🥣",
      "url": "https://www.youtube.com/watch?v=dyGGKd8vzJg",
      "durationSeconds": 150,
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPeXHiv7gjfu_I8SQk0Pzhw",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "혼자서도 잘 먹어요~!",
      "url": "https://www.youtube.com/watch?v=eRrOt77g6mo",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=eRrOt77g6mo",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 185,
      "durationSource": "https://www.youtube.com/watch?v=eRrOt77g6mo"
    },
    {
      "title": "혼자 밥을 잘먹어요|베이비버스 인기 생활습관동화|어린이 생활동화",
      "url": "https://www.youtube.com/watch?v=FOnG4sVtkAw",
      "durationSeconds": 290,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=FOnG4sVtkAw",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "식사 예절을 🍝 배워요",
      "url": "https://www.youtube.com/watch?v=bExAyxg3s8Y",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=bExAyxg3s8Y",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 194,
      "durationSource": "https://www.youtube.com/watch?v=bExAyxg3s8Y"
    },
    {
      "title": "고야이와 함께 하는 식사예절",
      "url": "https://www.youtube.com/watch?v=8UpLGJ1mc-c",
      "durationSeconds": 143,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=8UpLGJ1mc-c",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "밥은 혼자서도 잘 먹어요|어린이 올바른 생활습관 동화|키키 묘묘 보고 따라해봐요|베이비버스 생활동화",
      "url": "https://www.youtube.com/watch?v=wH9D1d570A4",
      "durationSeconds": 551,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=wH9D1d570A4",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {"title":"밥 먹는 좋은 습관","url":"https://www.youtube.com/watch?v=Ij3eGD9sLWc","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=719","publisher":"Super JoJo-인기동요","durationSeconds":148,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"먹을 만큼만 담아요","url":"https://www.youtube.com/watch?v=4P2Y_OJtDRg","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=784","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":159,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"유치원 간식식사 송","url":"https://www.youtube.com/watch?v=Mjpvl08sOPE","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=833","publisher":"누리놀이","durationSeconds":68,"ages":["3~5세"]},
    {"title":"야채는 맛있어!","url":"https://www.youtube.com/watch?v=3dze3cUkGUA","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=748","publisher":"베이비버스","durationSeconds":254,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"배꼽 인사와 골고루송 체조 모음","url":"https://www.youtube.com/watch?v=PUeYd-tyuqM","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=751","publisher":"핑크퐁","durationSeconds":500,"ages":["3~5세"]},
    {"title":"맛있는 아침식사송","url":"https://www.youtube.com/watch?v=lrI68kpIZS4","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=721","publisher":"Super JoJo-인기동요","durationSeconds":150,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"골고루 냠냠","url":"https://www.youtube.com/watch?v=Seig60CUTOQ","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=784","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":90,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"코코몽: 채소를 골고루 먹어요","url":"https://www.youtube.com/watch?v=fMh7Gf8IKsw","language":"ko","durationSeconds":197,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=770","publisher":"코코몽","ages":["24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=770"},
    {"title":"베이비버스: 야채도 잘 먹어요","url":"https://www.youtube.com/watch?v=sX7ytt5o1s4","language":"ko","durationSeconds":156,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=835","publisher":"베이비버스","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=835"},
    {"title":"폴리: 골고루 잘 먹어요","url":"https://www.youtube.com/watch?v=AV6OxISE6_Y","language":"ko","durationSeconds":74,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=836","publisher":"로보카폴리","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=836"},
    {"title":"알랑이는 괴로워: 채소도 맛있어요 (상)","url":"https://www.youtube.com/watch?v=yVnhQcSp0ak","language":"ko","durationSeconds":280,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=738","publisher":"깨비키즈","ages":["3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=738"},
    {"title":"알랑이는 괴로워: 골고루 먹어요 (하)","url":"https://www.youtube.com/watch?v=pZTtHgSUpWw","language":"ko","durationSeconds":303,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=738","publisher":"깨비키즈","ages":["3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=738"}
  ],
  "양치·손 씻기·목욕": [
    {
      "title": "치카치카 양치해요🦷| 양치송 | 핑크퐁! 생활습관동요 | 생활습관송 | 어린이 충치 예방 | 치카송 | 이닦기송 | 핑크퐁! 인기동요",
      "url": "https://www.youtube.com/watch?v=jaEt8qwrahY",
      "durationSeconds": 87,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=jaEt8qwrahY&pp=ygUN7JaR7LmYIOuPmeyalA%3D%3D"
    },
    {
      "title": "핑크퐁과 함께 치카치카 양치하자! | 치카송 | 양치 습관 | 핑크퐁! 생활습관동요",
      "url": "https://www.youtube.com/watch?v=JyeqhJqHQlA",
      "durationSeconds": 100,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=JyeqhJqHQlA&pp=ygUN7JaR7LmYIOuPmeyalA%3D%3D"
    },
    {
      "title": "31화 | 치카송 | 🦷베베핀과 올바르게 양치하기! | 음식을 먹고 나서 깨끗이 이를 닦아요 | 생활습관동요 | 어린이 양치 교육 | 베베핀 Bebefinn - 키즈 인기 동요",
      "url": "https://www.youtube.com/watch?v=HDeXjsqkNPY",
      "durationSeconds": 193,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=HDeXjsqkNPY&pp=ygUN7JaR7LmYIOuPmeyalA%3D%3D"
    },
    {
      "title": "#등원친구 치카치카 재미있는 이 닦기🦷 | 충치 벌레 🪥물리치자! | 어린이 생활 습관 동요 | 유치원 동요 | 핑크퐁! 인기동요",
      "url": "https://www.youtube.com/watch?v=o0FybGWRY5A",
      "durationSeconds": 139,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=o0FybGWRY5A&pp=ygUN7JaR7LmYIOuPmeyalA%3D%3D"
    },
    {
      "title": "139화 | 🪥치카치카 이 닦자!🦷 | 싫어, 싫어! 이 닦기 싫어요! | 양치송 | 베베핀 생활습관 배우기 | 베베핀 Bebefinn - 키즈 인기 동요・동화",
      "url": "https://www.youtube.com/watch?v=Q8DjuGVVdvQ",
      "durationSeconds": 189,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=Q8DjuGVVdvQ&pp=ygUN7JaR7LmYIOuPmeyalA%3D%3D"
    },
    {
      "title": "콩순이 Kongsuni - NEW 치카치카 송 Brush Brush Song (KOR Version) Official M/V",
      "url": "https://www.youtube.com/watch?v=qRykmMNNwWA",
      "durationSeconds": 93,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=qRykmMNNwWA&pp=ygUN7JaR7LmYIOuPmeyalA%3D%3D"
    },
    {
      "title": "동물들과 함께 이를 닦아요 | 이 닦기송 | 치카송 | 양치 습관 | 핑크퐁! 생활습관동요",
      "url": "https://www.youtube.com/watch?v=T_d5-8O2fCM",
      "durationSeconds": 91,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=T_d5-8O2fCM&pp=ygUN7JaR7LmYIOuPmeyalNIHCQlHDAGHKiGM7w%3D%3D"
    },
    {
      "title": "양치송🦷✨치카치카! 세균을 물리쳐요 | 어린이 생활 습관 동요 | Kids Song | 꼬마공룡 코코비",
      "url": "https://www.youtube.com/watch?v=5uM3E6uux9s",
      "durationSeconds": 904,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=5uM3E6uux9s&pp=ygUN7JaR7LmYIOuPmeyalA%3D%3D"
    },
    {
      "title": "뽀로로노래 | 치카 치카 동물 유치원 | 뽀로로 치카송 | 뽀로로와 양치해요 | 뽀로로동요놀이",
      "url": "https://www.youtube.com/watch?v=qeWVQAostlQ",
      "durationSeconds": 107,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=qeWVQAostlQ&pp=ygUN7JaR7LmYIOuPmeyalA%3D%3D"
    },
    {
      "title": "뽀로로 치카송 | 뽀로로와 함께 치카치카 양치해요!😬 | 어린이 생활습관 동요",
      "url": "https://www.youtube.com/watch?v=oN14Cq9cOWI",
      "durationSeconds": 1972,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=oN14Cq9cOWI&pp=ygUN7JaR7LmYIOuPmeyalA%3D%3D"
    },
    {
      "title": "[NEW✨] 치카치카~ 튼튼쌤과 세균을 물리쳐요 | 안전 히어로 튼튼쌤 💪 | 양치질 교육 | 치카송 양치송 | 핑크퐁!인기동요",
      "url": "https://www.youtube.com/watch?v=CGIHBh35beg",
      "durationSeconds": 269,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=CGIHBh35beg&pp=ygUN7JaR7LmYIOuPmeyalA%3D%3D"
    },
    {
      "title": "핑크퐁 손씻기송 | 세균맨 안녕, 깨끗하게 손을 씻어요 | 구석구석 사이사이 깨끗하게 손 씻기송 | 핑크퐁! 생활습관동요",
      "url": "https://www.youtube.com/watch?v=pyoVHOl2rrU",
      "durationSeconds": 91,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=pyoVHOl2rrU&pp=ygUQ7IaQ7JS76riwIOuPmeyalA%3D%3D"
    },
    {
      "title": "손을 씻어요🧼ㅣ유치원동요ㅣ필수동요ㅣ똑똑키즈! 와 함께 신나게 불러보아요!",
      "url": "https://www.youtube.com/watch?v=-D6zRZyeZ70",
      "durationSeconds": 111,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=-D6zRZyeZ70&pp=ygUQ7IaQ7JS76riwIOuPmeyalA%3D%3D"
    },
    {
      "title": "우글우글 세균맨 저리가! | 손씻기송 | 생활습관 동요 | 유아 교육 | 유치원 동요 | 핑크퐁! 인기동요",
      "url": "https://www.youtube.com/watch?v=zSXH6ZwJrVs",
      "durationSeconds": 134,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=zSXH6ZwJrVs&pp=ygUQ7IaQ7JS76riwIOuPmeyalA%3D%3D"
    },
    {
      "title": "보글보글 손씻기 | 사이사이로 구석구석 손을 씻어요 | 핑크퐁 체조 | 핑크퐁! 인기동요",
      "url": "https://www.youtube.com/watch?v=gy_-69B5L_c",
      "durationSeconds": 97,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=gy_-69B5L_c&pp=ygUQ7IaQ7JS76riwIOuPmeyalA%3D%3D"
    },
    {
      "title": "뽀로로 손씻기 캠페인 | 손씻기 동요 | #집에서뽀로로와함께해요 | 뽀로로와노래해요",
      "url": "https://www.youtube.com/watch?v=KDZQUcogLb8",
      "durationSeconds": 253,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=KDZQUcogLb8&pp=ygUQ7IaQ7JS76riwIOuPmeyalA%3D%3D"
    },
    {
      "title": "아기상어와 6단계 손 씻기 | 올바른 손 씻기! #BabySharkHandWashChallenge 아기상어손씻기챌린지 | 코로나 예방 | 핑크퐁! 인기동요",
      "url": "https://www.youtube.com/watch?v=JvfyAtvZRvk",
      "durationSeconds": 104,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=JvfyAtvZRvk&pp=ygUQ7IaQ7JS76riwIOuPmeyalA%3D%3D"
    },
    {
      "title": "신나는 목욕 동요 모음 | 뽀드득 핑크퐁 아기상어와 노래 들으며 재미있게 목욕해요 | 목욕송, 뽀드득 씻기 체조 외 15곡 | +모음집 | 핑크퐁! 인기동요",
      "url": "https://www.youtube.com/watch?v=p1_wMJZ1hxE",
      "durationSeconds": 1390,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=p1_wMJZ1hxE&pp=ygUN66qp7JqVIOuPmeyalA%3D%3D"
    },
    {
      "title": "시원하게 씻어요! 목욕 동요🛁 | +모음집 | 무더운 여름! 깨끗이 씻을 때 듣는 동요💙 | 목욕송, 샴푸송, 세차송 | 어린이 생활습관동요 | 핑크퐁! 인기동요",
      "url": "https://www.youtube.com/watch?v=S9u-yiv4qXE",
      "durationSeconds": 1977,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=S9u-yiv4qXE&pp=ygUN66qp7JqVIOuPmeyalA%3D%3D"
    },
    {
      "title": "53화 | #목욕친구 | 목욕할 시간이야! 베베핀 목욕 동요 | 뽀드득 목욕송 | 거품 놀이 | 생활습관동요 | 어린이 목욕 교육 | 베베핀 Bebefinn - 키즈 인기 동요",
      "url": "https://www.youtube.com/watch?v=Nasw8uMvZUY",
      "durationSeconds": 200,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=Nasw8uMvZUY&pp=ygUN66qp7JqVIOuPmeyalA%3D%3D"
    },
    {
      "title": "똘똘이 시즌4 노래 | 목욕을 해요 | ToriTori | Kids Songs | Nursery Rhymes | Baby Song",
      "url": "https://www.youtube.com/watch?v=NKIK-rD6jvQ",
      "durationSeconds": 63,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=NKIK-rD6jvQ&pp=ygUN66qp7JqVIOuPmeyalA%3D%3D"
    },
    {
      "title": "구석구석 깨끗하게 목욕해요 | 목욕송 | 목욕 습관 | 핑크퐁! 생활습관동요",
      "url": "https://www.youtube.com/watch?v=BRvfUQQL4co",
      "durationSeconds": 79,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=BRvfUQQL4co&pp=ygUN66qp7JqVIOuPmeyalA%3D%3D"
    },
    {
      "title": "목욕송 | 생활송 | 어린이동요 | 버블버블 버블버블 | 깨비키즈 KEBIKIDS",
      "url": "https://www.youtube.com/watch?v=aymWnDlJhro",
      "durationSeconds": 100,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=aymWnDlJhro&pp=ygUN66qp7JqVIOuPmeyalA%3D%3D"
    },
    {
      "title": "치카송 🪥| 아기상어 생활습관송",
      "url": "https://www.youtube.com/watch?v=R1aUWxPyIEw",
      "durationSeconds": 104,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=R1aUWxPyIEw",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "치카치카 아기상어 양치송",
      "url": "https://www.youtube.com/watch?v=maDqOZVD-Rs",
      "durationSeconds": 65,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=maDqOZVD-Rs",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "뽀로로 목욕 동요",
      "url": "https://www.youtube.com/watch?v=alf5tFQ-Ac0",
      "durationSeconds": 99,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=alf5tFQ-Ac0",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "NEW🎈보글보글 목욕송",
      "url": "https://www.youtube.com/watch?v=0XwcoZeYT0A",
      "durationSeconds": 82,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=0XwcoZeYT0A",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    }
  ],
  "양치 습관": [
    {
      "title": "치카치카 양치해요🦷| 양치송 | 핑크퐁! 생활습관동요 | 생활습관송 | 어린이 충치 예방 | 치카송 | 이닦기송 | 핑크퐁! 인기동요",
      "url": "https://www.youtube.com/watch?v=jaEt8qwrahY",
      "durationSeconds": 87,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=jaEt8qwrahY&pp=ygUN7JaR7LmYIOuPmeyalA%3D%3D"
    },
    {
      "title": "핑크퐁과 함께 치카치카 양치하자! | 치카송 | 양치 습관 | 핑크퐁! 생활습관동요",
      "url": "https://www.youtube.com/watch?v=JyeqhJqHQlA",
      "durationSeconds": 100,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=JyeqhJqHQlA&pp=ygUN7JaR7LmYIOuPmeyalA%3D%3D"
    },
    {
      "title": "31화 | 치카송 | 🦷베베핀과 올바르게 양치하기! | 음식을 먹고 나서 깨끗이 이를 닦아요 | 생활습관동요 | 어린이 양치 교육 | 베베핀 Bebefinn - 키즈 인기 동요",
      "url": "https://www.youtube.com/watch?v=HDeXjsqkNPY",
      "durationSeconds": 193,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=HDeXjsqkNPY&pp=ygUN7JaR7LmYIOuPmeyalA%3D%3D"
    },
    {
      "title": "#등원친구 치카치카 재미있는 이 닦기🦷 | 충치 벌레 🪥물리치자! | 어린이 생활 습관 동요 | 유치원 동요 | 핑크퐁! 인기동요",
      "url": "https://www.youtube.com/watch?v=o0FybGWRY5A",
      "durationSeconds": 139,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=o0FybGWRY5A&pp=ygUN7JaR7LmYIOuPmeyalA%3D%3D"
    },
    {
      "title": "139화 | 🪥치카치카 이 닦자!🦷 | 싫어, 싫어! 이 닦기 싫어요! | 양치송 | 베베핀 생활습관 배우기 | 베베핀 Bebefinn - 키즈 인기 동요・동화",
      "url": "https://www.youtube.com/watch?v=Q8DjuGVVdvQ",
      "durationSeconds": 189,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=Q8DjuGVVdvQ&pp=ygUN7JaR7LmYIOuPmeyalA%3D%3D"
    },
    {
      "title": "콩순이 Kongsuni - NEW 치카치카 송 Brush Brush Song (KOR Version) Official M/V",
      "url": "https://www.youtube.com/watch?v=qRykmMNNwWA",
      "durationSeconds": 93,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=qRykmMNNwWA&pp=ygUN7JaR7LmYIOuPmeyalA%3D%3D"
    },
    {
      "title": "동물들과 함께 이를 닦아요 | 이 닦기송 | 치카송 | 양치 습관 | 핑크퐁! 생활습관동요",
      "url": "https://www.youtube.com/watch?v=T_d5-8O2fCM",
      "durationSeconds": 91,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=T_d5-8O2fCM&pp=ygUN7JaR7LmYIOuPmeyalNIHCQlHDAGHKiGM7w%3D%3D"
    },
    {
      "title": "양치송🦷✨치카치카! 세균을 물리쳐요 | 어린이 생활 습관 동요 | Kids Song | 꼬마공룡 코코비",
      "url": "https://www.youtube.com/watch?v=5uM3E6uux9s",
      "durationSeconds": 904,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=5uM3E6uux9s&pp=ygUN7JaR7LmYIOuPmeyalA%3D%3D"
    },
    {
      "title": "뽀로로노래 | 치카 치카 동물 유치원 | 뽀로로 치카송 | 뽀로로와 양치해요 | 뽀로로동요놀이",
      "url": "https://www.youtube.com/watch?v=qeWVQAostlQ",
      "durationSeconds": 107,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=qeWVQAostlQ&pp=ygUN7JaR7LmYIOuPmeyalA%3D%3D"
    },
    {
      "title": "뽀로로 치카송 | 뽀로로와 함께 치카치카 양치해요!😬 | 어린이 생활습관 동요",
      "url": "https://www.youtube.com/watch?v=oN14Cq9cOWI",
      "durationSeconds": 1972,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=oN14Cq9cOWI&pp=ygUN7JaR7LmYIOuPmeyalA%3D%3D"
    },
    {
      "title": "[NEW✨] 치카치카~ 튼튼쌤과 세균을 물리쳐요 | 안전 히어로 튼튼쌤 💪 | 양치질 교육 | 치카송 양치송 | 핑크퐁!인기동요",
      "url": "https://www.youtube.com/watch?v=CGIHBh35beg",
      "durationSeconds": 269,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=CGIHBh35beg&pp=ygUN7JaR7LmYIOuPmeyalA%3D%3D"
    },
    {
      "title": "치카송 🪥| 아기상어 생활습관송",
      "url": "https://www.youtube.com/watch?v=R1aUWxPyIEw",
      "durationSeconds": 104,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=R1aUWxPyIEw",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "치카치카 체조",
      "url": "https://www.youtube.com/watch?v=CzhcrY6QsLs",
      "durationSeconds": 105,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=CzhcrY6QsLs",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "치카치카 아기상어 양치송",
      "url": "https://www.youtube.com/watch?v=maDqOZVD-Rs",
      "durationSeconds": 65,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=maDqOZVD-Rs",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "치카치카 체조ㅣ튼튼쌤과 올바른 이닦기 치카송 체조해요!ㅣ양치송ㅣ튼튼쌤 율동체조ㅣ핑크퐁 아기상어와 함께 체조ㅣ핑크퐁! 인기동요",
      "url": "https://www.youtube.com/watch?v=JqNhLXhvuGw",
      "durationSeconds": 219,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=JqNhLXhvuGw",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "[✨NEW] 충치세균 vs 아기상어 의사🦷",
      "url": "https://www.youtube.com/watch?v=1_F1fBmqbc0",
      "durationSeconds": 217,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=1_F1fBmqbc0",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "밥먹고 치카해요~",
      "url": "https://www.youtube.com/watch?v=5WcA8liYt9s",
      "durationSeconds": 173,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=5WcA8liYt9s",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {"title":"치카치카 양치해요","url":"https://www.youtube.com/watch?v=PZS86ASAcVo","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=719","publisher":"Super JoJo-인기동요","durationSeconds":122,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"반짝 튼튼 치아","url":"https://www.youtube.com/watch?v=miOa572_pPE","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=766","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":214,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"치카치카 이닦기 송","url":"https://www.youtube.com/watch?v=9z-CI-jMxkg","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=833","publisher":"누리놀이","durationSeconds":67,"ages":["3~5세"]},
    {"title":"치카치카와 샴푸 체조 모음","url":"https://www.youtube.com/watch?v=q_Ztpa5U6wE","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=751","publisher":"핑크퐁","durationSeconds":534,"ages":["3~5세"]},
    {"title":"둠치둠둠치 양치송","url":"https://www.youtube.com/watch?v=HV4S0TODIVg","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=784","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":97,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"치과의사 · 직업동요","url":"https://www.youtube.com/watch?v=CGffD2D1ppE","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=781","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":231,"ages":["24~36개월","3~5세"]},
    {"title":"톰토미 치카송","url":"https://www.youtube.com/watch?v=7KWXwMfOYYs","language":"ko","durationSeconds":81,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=783","publisher":"톰토미","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=783"},
    {"title":"키키 묘묘와 치카치카해요","url":"https://www.youtube.com/watch?v=hWoEK6ttIaw","language":"ko","durationSeconds":156,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=835","publisher":"베이비버스","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=835"},
    {"title":"베이비버스 치카치카 양치 노래","url":"https://www.youtube.com/watch?v=OWLPpvGfzXw","language":"ko","durationSeconds":67,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=835","publisher":"베이비버스","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=835"}
  ],
  "손 씻기 습관": [
    {
      "title": "핑크퐁 손씻기송 | 세균맨 안녕, 깨끗하게 손을 씻어요 | 구석구석 사이사이 깨끗하게 손 씻기송 | 핑크퐁! 생활습관동요",
      "url": "https://www.youtube.com/watch?v=pyoVHOl2rrU",
      "durationSeconds": 91,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=pyoVHOl2rrU&pp=ygUQ7IaQ7JS76riwIOuPmeyalA%3D%3D"
    },
    {
      "title": "손을 씻어요🧼ㅣ유치원동요ㅣ필수동요ㅣ똑똑키즈! 와 함께 신나게 불러보아요!",
      "url": "https://www.youtube.com/watch?v=-D6zRZyeZ70",
      "durationSeconds": 111,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=-D6zRZyeZ70&pp=ygUQ7IaQ7JS76riwIOuPmeyalA%3D%3D"
    },
    {
      "title": "우글우글 세균맨 저리가! | 손씻기송 | 생활습관 동요 | 유아 교육 | 유치원 동요 | 핑크퐁! 인기동요",
      "url": "https://www.youtube.com/watch?v=zSXH6ZwJrVs",
      "durationSeconds": 134,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=zSXH6ZwJrVs&pp=ygUQ7IaQ7JS76riwIOuPmeyalA%3D%3D"
    },
    {
      "title": "보글보글 손씻기 | 사이사이로 구석구석 손을 씻어요 | 핑크퐁 체조 | 핑크퐁! 인기동요",
      "url": "https://www.youtube.com/watch?v=gy_-69B5L_c",
      "durationSeconds": 97,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=gy_-69B5L_c&pp=ygUQ7IaQ7JS76riwIOuPmeyalA%3D%3D"
    },
    {
      "title": "뽀로로 손씻기 캠페인 | 손씻기 동요 | #집에서뽀로로와함께해요 | 뽀로로와노래해요",
      "url": "https://www.youtube.com/watch?v=KDZQUcogLb8",
      "durationSeconds": 253,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=KDZQUcogLb8&pp=ygUQ7IaQ7JS76riwIOuPmeyalA%3D%3D"
    },
    {
      "title": "아기상어와 6단계 손 씻기 | 올바른 손 씻기! #BabySharkHandWashChallenge 아기상어손씻기챌린지 | 코로나 예방 | 핑크퐁! 인기동요",
      "url": "https://www.youtube.com/watch?v=JvfyAtvZRvk",
      "durationSeconds": 104,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=JvfyAtvZRvk&pp=ygUQ7IaQ7JS76riwIOuPmeyalA%3D%3D"
    },
    {
      "title": "손씻기동요",
      "url": "https://www.youtube.com/watch?v=kwhCaFGwGhs",
      "durationSeconds": 169,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=kwhCaFGwGhs",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "손씻기동요",
      "url": "https://www.youtube.com/watch?v=SdewtTGHylw",
      "durationSeconds": 149,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=SdewtTGHylw",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {"title":"주니토니와 함께하는 즐거운 손씻기","url":"https://www.youtube.com/watch?v=Id48q6OBimg","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=784","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":137,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"손 씻기 송","url":"https://www.youtube.com/watch?v=jdW6Aa5f_Oo","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=833","publisher":"누리놀이","durationSeconds":59,"ages":["3~5세"]},
    {"title":"세균 몬스터를 잡아라! (상)","url":"https://www.youtube.com/watch?v=EvqFV0LWPAI","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=738","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":248,"ages":["3~5세"]},
    {"title":"세균 고백송","url":"https://www.youtube.com/watch?v=ByglZMGk1CU","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=784","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":86,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"세균 몬스터를 잡아라! (하)","url":"https://www.youtube.com/watch?v=AHoeu51vFrw","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=738","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":206,"ages":["3~5세"]},
    {"title":"세균 왕국","url":"https://www.youtube.com/watch?v=du8DJxAgHt0","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=784","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":98,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"놀이터 세균","url":"https://www.youtube.com/watch?v=kRg8Deanuoc","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=784","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":110,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"톰토미 손씻기송","url":"https://www.youtube.com/watch?v=aZQ4omgtFd4","language":"ko","durationSeconds":119,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=783","publisher":"톰토미","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=783"},
    {"title":"베이비버스: 밥 먹기 전 손 씻어요","url":"https://www.youtube.com/watch?v=4pjCMDUHHLk","language":"ko","durationSeconds":173,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=835","publisher":"베이비버스","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=835"},
    {"title":"로보카폴리 손씻기송","url":"https://www.youtube.com/watch?v=zNi8LWVF60I","language":"ko","durationSeconds":115,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=836","publisher":"로보카폴리","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=836"}
  ],
  "목욕 습관": [
    {
      "title": "신나는 목욕 동요 모음 | 뽀드득 핑크퐁 아기상어와 노래 들으며 재미있게 목욕해요 | 목욕송, 뽀드득 씻기 체조 외 15곡 | +모음집 | 핑크퐁! 인기동요",
      "url": "https://www.youtube.com/watch?v=p1_wMJZ1hxE",
      "durationSeconds": 1390,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=p1_wMJZ1hxE&pp=ygUN66qp7JqVIOuPmeyalA%3D%3D"
    },
    {
      "title": "시원하게 씻어요! 목욕 동요🛁 | +모음집 | 무더운 여름! 깨끗이 씻을 때 듣는 동요💙 | 목욕송, 샴푸송, 세차송 | 어린이 생활습관동요 | 핑크퐁! 인기동요",
      "url": "https://www.youtube.com/watch?v=S9u-yiv4qXE",
      "durationSeconds": 1977,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=S9u-yiv4qXE&pp=ygUN66qp7JqVIOuPmeyalA%3D%3D"
    },
    {
      "title": "53화 | #목욕친구 | 목욕할 시간이야! 베베핀 목욕 동요 | 뽀드득 목욕송 | 거품 놀이 | 생활습관동요 | 어린이 목욕 교육 | 베베핀 Bebefinn - 키즈 인기 동요",
      "url": "https://www.youtube.com/watch?v=Nasw8uMvZUY",
      "durationSeconds": 200,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=Nasw8uMvZUY&pp=ygUN66qp7JqVIOuPmeyalA%3D%3D"
    },
    {
      "title": "똘똘이 시즌4 노래 | 목욕을 해요 | ToriTori | Kids Songs | Nursery Rhymes | Baby Song",
      "url": "https://www.youtube.com/watch?v=NKIK-rD6jvQ",
      "durationSeconds": 63,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=NKIK-rD6jvQ&pp=ygUN66qp7JqVIOuPmeyalA%3D%3D"
    },
    {
      "title": "구석구석 깨끗하게 목욕해요 | 목욕송 | 목욕 습관 | 핑크퐁! 생활습관동요",
      "url": "https://www.youtube.com/watch?v=BRvfUQQL4co",
      "durationSeconds": 79,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=BRvfUQQL4co&pp=ygUN66qp7JqVIOuPmeyalA%3D%3D"
    },
    {
      "title": "목욕송 | 생활송 | 어린이동요 | 버블버블 버블버블 | 깨비키즈 KEBIKIDS",
      "url": "https://www.youtube.com/watch?v=aymWnDlJhro",
      "durationSeconds": 100,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=aymWnDlJhro&pp=ygUN66qp7JqVIOuPmeyalA%3D%3D"
    },
    {
      "title": "뽀로로 목욕놀이",
      "url": "https://www.youtube.com/watch?v=ApA3QrTqD0o",
      "durationSeconds": 352,
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLawdY97HdndSvKzUpvIXhgcHGH-2X-ikJ",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "뽀로로 목욕 동요",
      "url": "https://www.youtube.com/watch?v=alf5tFQ-Ac0",
      "durationSeconds": 99,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=alf5tFQ-Ac0",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "NEW🎈보글보글 목욕송",
      "url": "https://www.youtube.com/watch?v=0XwcoZeYT0A",
      "durationSeconds": 82,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=0XwcoZeYT0A",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "목욕송",
      "url": "https://www.youtube.com/watch?v=4eDCyUvspNI",
      "durationSeconds": 165,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=4eDCyUvspNI",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "뽀로로 🌀보글보글🌀",
      "url": "https://www.youtube.com/watch?v=nHOi7Uh41nQ",
      "durationSeconds": 167,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=nHOi7Uh41nQ",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "만두의 목욕 시간🐶🫧",
      "url": "https://www.youtube.com/watch?v=k3vP9ca2W3s",
      "durationSeconds": 200,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=k3vP9ca2W3s",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {"title":"목욕이 좋아요","url":"https://www.youtube.com/watch?v=mW8S3evfWcg","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=719","publisher":"Super JoJo-인기동요","durationSeconds":157,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"목욕이 좋아","url":"https://www.youtube.com/watch?v=ehH-2qmRoHQ","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=784","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":95,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"알랑이는 깔끔쟁이 (상)","url":"https://www.youtube.com/watch?v=s-tKXUTvqSw","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=738","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":300,"ages":["3~5세"]},
    {"title":"목욕할 시간","url":"https://www.youtube.com/watch?v=1DvYJoMlxGs","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=754","publisher":"핑크퐁","durationSeconds":690,"ages":["3~5세"]},
    {"title":"알랑이는 깔끔쟁이 (하)","url":"https://www.youtube.com/watch?v=q8pzWPcJiH0","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=738","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":246,"ages":["3~5세"]},
    {"title":"코코몽: 씻기 싫어!","url":"https://www.youtube.com/watch?v=i6pKXmWWdqM","language":"ko","durationSeconds":244,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=770","publisher":"코코몽","ages":["24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=770"},
    {"title":"톰토미 즐거운 목욕놀이","url":"https://www.youtube.com/watch?v=c4SYjbTabJA","language":"ko","durationSeconds":93,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=783","publisher":"톰토미","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=783"},
    {"title":"베이비버스: 목욕이 난 좋아","url":"https://www.youtube.com/watch?v=C_ToBD56mWA","language":"ko","durationSeconds":185,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=835","publisher":"베이비버스","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=835"}
  ],
  "잠자리 습관": [
    {
      "title": "잘 시간이야 | 핑크퐁 자장가",
      "url": "https://www.youtube.com/watch?v=Q_W3rew989o",
      "durationSeconds": 84,
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=757"
    },
    {
      "title": "작은 별 | 핑크퐁과 호기의 율동 동요",
      "url": "https://www.youtube.com/watch?v=h6a4RS_jIZY",
      "durationSeconds": 92,
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=757"
    },
    {
      "title": "아기 상어 자장가",
      "url": "https://www.youtube.com/watch?v=keHUJ6_a5mY",
      "durationSeconds": 124,
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=757"
    },
    {
      "title": "반짝반짝 작은별 | 뽀로로 인기동요",
      "url": "https://www.youtube.com/watch?v=i8ZtPmnEq7o",
      "durationSeconds": 105,
      "language": "ko",
      "source": "https://ceri.knue.ac.kr/pds/늘봄교육프로그램.pdf"
    },
    {
      "title": "뽀로로 자장가 | 1시간 이어듣기",
      "url": "https://www.youtube.com/watch?v=875Gl5vFEek",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=875Gl5vFEek",
      "durationSeconds": 4110,
      "durationSource": "https://www.youtube.com/watch?v=875Gl5vFEek"
    },
    {
      "title": "아빠의 자장가 | 핑크퐁",
      "url": "https://www.youtube.com/watch?v=cy4wc31KFrs",
      "durationSeconds": 76,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=cy4wc31KFrs"
    },
    {
      "title": "왜 잠을 자야할까?💤| 핑크퐁 유치원 동요ㅣ꿈나라에 가면 몸 속에선 신기한 일이 벌어진대!ㅣ수면 습관 동요ㅣ인체 동요ㅣ핑크퐁! 인기동요",
      "url": "https://www.youtube.com/watch?v=Z-20w7NyT0s",
      "durationSeconds": 215,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=Z-20w7NyT0s",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "잘 자요",
      "url": "https://www.youtube.com/watch?v=AX-TwFpAuz4",
      "durationSeconds": 111,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=AX-TwFpAuz4",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "아빠의 자장가 I 아이에게 2 I 아빠도 아빠가 처음이라서 I 가정의 달 특집",
      "url": "https://www.youtube.com/watch?v=CAvXWWzemlU",
      "durationSeconds": 193,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=CAvXWWzemlU",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "잠이 안 와",
      "url": "https://www.youtube.com/watch?v=U_gA-nbwZus",
      "durationSeconds": 305,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=U_gA-nbwZus",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "잘 준비송🌜| 자기 전에 뭘 하지? 꿈나라 갈 준비",
      "url": "https://www.youtube.com/watch?v=nkPPbGbFdMI",
      "durationSeconds": 205,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=nkPPbGbFdMI",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {"title":"일찍 자요","url":"https://www.youtube.com/watch?v=VS3QGeM63VE","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=748","publisher":"베이비버스","durationSeconds":160,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"조조야, 잘자","url":"https://www.youtube.com/watch?v=dPqpcqCYmvg","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=754","publisher":"핑크퐁","durationSeconds":708,"ages":["3~5세"]},
    {"title":"폴리: 일찍 자야 해","url":"https://www.youtube.com/watch?v=srWOMnbfSNs","language":"ko","durationSeconds":75,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=838","publisher":"로보카폴리","ages":["3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=838"},
    {"title":"고양이 잘 자요","url":"https://www.youtube.com/watch?v=x1O0eFeGNGE","language":"ko","durationSeconds":202,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=835","publisher":"베이비버스","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=835"},
    {"title":"알랑이: 일찍 자고 일찍 일어나요 (상)","url":"https://www.youtube.com/watch?v=HB5p8GfRSQQ","language":"ko","durationSeconds":311,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=738","publisher":"깨비키즈","ages":["3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=738"},
    {"title":"알랑이: 일찍 자고 일찍 일어나요 (하)","url":"https://www.youtube.com/watch?v=yzG97NG9m1o","language":"ko","durationSeconds":368,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=738","publisher":"깨비키즈","ages":["3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=738"}
  ],
  "배변 훈련": [
    {
      "title": "새 학기 특집 | 스스로 척척! 올바른 생활습관 동요 모음 | 주니토니",
      "url": "https://www.youtube.com/watch?v=uKskHCOK0Hs",
      "durationSeconds": 2429,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=uKskHCOK0Hs"
    },
    {
      "title": "뽀로로 응가송 | 참지 말고 응가해요",
      "url": "https://www.youtube.com/watch?v=TQpqNH4TvzI",
      "durationSeconds": 1978,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=TQpqNH4TvzI"
    },
    {
      "title": "변기통에 응가해요 | 변기송 | 핑크퐁! 생활습관동요",
      "url": "https://www.youtube.com/watch?v=TshkCMmEgFo",
      "durationSeconds": 116,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=TshkCMmEgFo&pp=ygUU67Cw67OAIO2biOugqCDrj5nsmpQ%3D"
    },
    {
      "title": "화장실 가는 법을 배우자! | 💩응가 마려울 땐 어떻게 해요? | 베베핀 배변 학습 동요 | 생활습관송 | +모음집 | 베베핀 Bebefinn - 키즈 인기 동요",
      "url": "https://www.youtube.com/watch?v=2eKX0kpIiM0",
      "durationSeconds": 2707,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=2eKX0kpIiM0&pp=ygUU67Cw67OAIO2biOugqCDrj5nsmpQ%3D"
    },
    {
      "title": "베베핀과 배변 교육해요!💩🚽 | 생활습관 TOP5 동요 모음 | 참지 말고 응가해요!, 치카치카 이 닦자! 외 | 베베핀 Bebefinn - 키즈 인기 동요",
      "url": "https://www.youtube.com/watch?v=slYArlTFw6s",
      "durationSeconds": 897,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=slYArlTFw6s&pp=ygUU67Cw67OAIO2biOugqCDrj5nsmpQ%3D"
    },
    {
      "title": "쉬야가 급할땐🚽 | 어서 화장실에 가요| 스스로 화장실 가요 | 생활습관 | 응가송 | 어린이 노래 | 베이비버스 인기동요",
      "url": "https://www.youtube.com/watch?v=cLtV105tDFg",
      "durationSeconds": 132,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=cLtV105tDFg&pp=ygUU67Cw67OAIO2biOugqCDrj5nsmpQ%3D"
    },
    {
      "title": "변기에 응가해요 | 기저귀 이제 안녕~ | 생활습관 | 리아차차 LiaChaCha - 키즈 인기동요",
      "url": "https://www.youtube.com/watch?v=Se6Dqez6n_k",
      "durationSeconds": 232,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=Se6Dqez6n_k&pp=ygUU67Cw67OAIO2biOugqCDrj5nsmpQ%3D"
    },
    {
      "title": "🆕콩순이의 율동교실💛 뿌웅~ 응가송💩 #응가동요ㅣ화장실 배변훈련도 즐겁게!",
      "url": "https://www.youtube.com/watch?v=nunJ2hbY9Hk",
      "durationSeconds": 105,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=nunJ2hbY9Hk&pp=ygUU67Cw67OAIO2biOugqCDrj5nsmpQ%3D"
    },
    {
      "title": "배변 체조송 | 생활습관동요 | 배변습관 | 창작동요 | 키즈퐁당",
      "url": "https://www.youtube.com/watch?v=wBZy3mXSfzw",
      "durationSeconds": 73,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=wBZy3mXSfzw&pp=ygUU67Cw67OAIO2biOugqCDrj5nsmpTSBwkJRwwBhyohjO8%3D"
    },
    {
      "title": "123화 | 배가 꾸루룩! 참지 말고 응가해요💩 | 최신 동요 | 응가 마려울 땐 어떻게 해요? | 어린이 배변 습관 동요 | 베베핀 Bebefinn - 키즈 인기 동요",
      "url": "https://www.youtube.com/watch?v=JrH0OdvheoY",
      "durationSeconds": 210,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=JrH0OdvheoY&pp=ygUU67Cw67OAIO2biOugqCDrj5nsmpQ%3D"
    },
    {
      "title": "뽀로로 응가송 모음집",
      "url": "https://www.youtube.com/watch?v=kR4I8PWjVZQ",
      "durationSeconds": 621,
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLawdY97HdndSjJ-H4CpaRWGHzAhAimOHv",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "핑크퐁과 응가 끙끙💩",
      "url": "https://www.youtube.com/watch?v=-5hC2s6hd6U",
      "durationSeconds": 208,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=-5hC2s6hd6U",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "응차 응차 응가할 시간이야!",
      "url": "https://www.youtube.com/watch?v=3baR3FK2Poc",
      "durationSeconds": 90,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=3baR3FK2Poc",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "참지 말고 응가해요",
      "url": "https://www.youtube.com/watch?v=0ONQxkSO-Gc",
      "durationSeconds": 118,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=0ONQxkSO-Gc",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "변기송",
      "url": "https://www.youtube.com/watch?v=kCi7C9iRaWc",
      "durationSeconds": 103,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=kCi7C9iRaWc",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "응가 할 준비됐니?💩| 응가송",
      "url": "https://www.youtube.com/watch?v=Jn4PGVtkTdI",
      "durationSeconds": 190,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=Jn4PGVtkTdI",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "🚽우리 아이 배변 교육💩",
      "url": "https://www.youtube.com/watch?v=Sbi37geXzXI",
      "durationSeconds": 385,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=Sbi37geXzXI",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "응가가 안 나와요🥴",
      "url": "https://www.youtube.com/watch?v=WhD1jUq3kf8",
      "durationSeconds": 189,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=WhD1jUq3kf8",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "화장실이 급해요!",
      "url": "https://www.youtube.com/watch?v=ewnkPOlUJTI",
      "durationSeconds": 160,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=ewnkPOlUJTI",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "아기키키 응가해요",
      "url": "https://www.youtube.com/watch?v=bMr5AMtDDK0",
      "durationSeconds": 250,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=bMr5AMtDDK0",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {"title":"뿡뿡 빵빵 스스로 응가해요","url":"https://www.youtube.com/watch?v=h4DPJDbWbJA","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=719","publisher":"Super JoJo-인기동요","durationSeconds":115,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"주니토니 응가송","url":"https://www.youtube.com/watch?v=OXPwRqCk-yg","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=784","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":106,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"응가 체조와 씻기 체조 모음","url":"https://www.youtube.com/watch?v=nDjhDqbD89E","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=751","publisher":"핑크퐁","durationSeconds":570,"ages":["3~5세"]},
    {"title":"코코몽: 아로미는 배가 아파","url":"https://www.youtube.com/watch?v=yqgfYSknwsw","language":"ko","durationSeconds":213,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=770","publisher":"코코몽","ages":["24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=770"},
    {"title":"톰토미 응가송","url":"https://www.youtube.com/watch?v=UJoL6_16Vsk","language":"ko","durationSeconds":105,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=783","publisher":"톰토미","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=783"},
    {"title":"폴리: 변기가 기다려","url":"https://www.youtube.com/watch?v=ueZfvvNE4jM","language":"ko","durationSeconds":41,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=836","publisher":"로보카폴리","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=836"},
    {"title":"로보카폴리 배변 체조","url":"https://www.youtube.com/watch?v=DBIBehWJsz0","language":"ko","durationSeconds":205,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=836","publisher":"로보카폴리","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=836"}
  ],
  "장난감 정리하기": [
    {
      "title": "그냥 두고 나갔더니 | 인기동요 | 생활습관동요 | 정리송 | 톰토미 (TOMTOMI)",
      "url": "https://www.youtube.com/watch?v=ZwmJ_At-Ypk",
      "durationSeconds": 80,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=ZwmJ_At-Ypk&pp=ygUX7J6l64Kc6rCQIOygleumrCDrj5nsmpTSBwkJRwwBhyohjO8%3D"
    },
    {
      "title": "정리시간이 재밌어지는 동요 | 정리정돈송 (10분 연속재생)",
      "url": "https://www.youtube.com/watch?v=HfZN3Cdmbms",
      "durationSeconds": 596,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=HfZN3Cdmbms&pp=ygUX7J6l64Kc6rCQIOygleumrCDrj5nsmpQ%3D"
    },
    {
      "title": "제자리에 정리해요ㅣ차곡차곡 정리 대장은 바로 나!ㅣ핑크퐁 유치원 동요ㅣ정리정돈ㅣ생활 습관 동요ㅣ누리 과정ㅣ핑크퐁! 인기동요",
      "url": "https://www.youtube.com/watch?v=Vo_u13uNlUU",
      "durationSeconds": 196,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=Vo_u13uNlUU&pp=ygUX7J6l64Kc6rCQIOygleumrCDrj5nsmpQ%3D"
    },
    {
      "title": "정리 동요 15분 연속재생｜정리정돈송🎵｜유치원·어린이집 필수! 정리노래｜유치원 동요｜생활 습관 동요｜모두 모두 제자리｜우리 모두 다같이 정리해",
      "url": "https://www.youtube.com/watch?v=WeYNJVnDeJc",
      "durationSeconds": 946,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=WeYNJVnDeJc&pp=ygUX7J6l64Kc6rCQIOygleumrCDrj5nsmpQ%3D"
    },
    {
      "title": "기분이 좋아지는 상쾌한 정리송 ㅣ 정리노래  ㅣ 7분 정리송",
      "url": "https://www.youtube.com/watch?v=VWzoJzb_r18",
      "durationSeconds": 421,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=VWzoJzb_r18&pp=ygUX7J6l64Kc6rCQIOygleumrCDrj5nsmpQ%3D"
    },
    {
      "title": "윙크 생활습관송｜정리왕이 될 사람 모여라!｜윙크 정리송",
      "url": "https://www.youtube.com/watch?v=NOF42kxzExQ",
      "durationSeconds": 348,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=NOF42kxzExQ&pp=ygUX7J6l64Kc6rCQIOygleumrCDrj5nsmpTSBwkJRwwBhyohjO8%3D"
    },
    {
      "title": "모두 제자리",
      "url": "https://www.youtube.com/watch?v=bLGvR1fMA7s",
      "durationSeconds": 78,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=bLGvR1fMA7s",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "차곡차곡 제자리에 정리해요💚",
      "url": "https://www.youtube.com/watch?v=1_gQDQOXEWg",
      "durationSeconds": 197,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=1_gQDQOXEWg",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "잘 준비송🌜| 자기 전에 뭘 하지? 꿈나라 갈 준비",
      "url": "https://www.youtube.com/watch?v=nkPPbGbFdMI",
      "durationSeconds": 205,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=nkPPbGbFdMI",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "정리할 시간이야!",
      "url": "https://www.youtube.com/watch?v=2J7n0inf7ng",
      "durationSeconds": 206,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=2J7n0inf7ng",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {"title":"그냥 두고 나갔더니","url":"https://www.youtube.com/watch?v=jsK7H7n4gPE","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=736","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":209,"ages":["24~36개월","3~5세"]},
    {"title":"슈퍼 청소팀","url":"https://www.youtube.com/watch?v=vj43fBf7XW4","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=784","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":87,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"정리정돈 송","url":"https://www.youtube.com/watch?v=77GqmFHXpRc","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=833","publisher":"누리놀이","durationSeconds":47,"ages":["3~5세"]},
    {"title":"함께 집을 청소해요","url":"https://www.youtube.com/watch?v=7DxYvxG9TNQ","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=721","publisher":"Super JoJo-인기동요","durationSeconds":188,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"집안일을 도와요","url":"https://www.youtube.com/watch?v=D4PgVpCX-qk","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=748","publisher":"베이비버스","durationSeconds":262,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"모두 모두 제자리","url":"https://www.youtube.com/watch?v=qreV-7ZHPhg","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=784","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":122,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"코코몽: 장난감을 정리해요","url":"https://www.youtube.com/watch?v=b3VDyGsk1e0","language":"ko","durationSeconds":199,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=770","publisher":"코코몽","ages":["24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=770"},
    {"title":"폴리: 내 물건은 스스로 정리해요","url":"https://www.youtube.com/watch?v=lY0nF0cQB8Y","language":"ko","durationSeconds":258,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=838","publisher":"로보카폴리","ages":["3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=838"},
    {"title":"폴리: 청소는 다 함께!","url":"https://www.youtube.com/watch?v=M4awJfJucHc","language":"ko","durationSeconds":320,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=838","publisher":"로보카폴리","ages":["3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=838"},
    {"title":"키키 묘묘와 정리정돈해요","url":"https://www.youtube.com/watch?v=50QJE3KF_6A","language":"ko","durationSeconds":198,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=835","publisher":"베이비버스","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=835"}
  ],
  "옷 입기·벗기": [
    {
      "title": "80화 | 옷 입을 시간이야!👚 | 옷 입기송 | 어린이 생활습관 동요 | 베베핀 Bebefinn - 키즈 인기 동요",
      "url": "https://www.youtube.com/watch?v=8fReldiTbYs",
      "durationSeconds": 192,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=8fReldiTbYs&pp=ygUR7Ji3IOyeheq4sCDrj5nsmpQ%3D"
    },
    {
      "title": "스스로 옷을 입어요 | 옷 입기송 | 생활습관 | 리아차차 LiaChaCha - 키즈 인기동요",
      "url": "https://www.youtube.com/watch?v=dBI9G9IsiOs",
      "durationSeconds": 225,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=dBI9G9IsiOs&pp=ygUR7Ji3IOyeheq4sCDrj5nsmpQ%3D"
    },
    {
      "title": "옷입기송 | 팔을 쏘옥! 다리를 쭈욱! 혼자서 옷입기! 어렵지 않아요~ | 생활습관동요 | 톰토미 (TOMTOMI)",
      "url": "https://www.youtube.com/watch?v=X-Bt04yFSwA",
      "durationSeconds": 100,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=X-Bt04yFSwA&pp=ygUR7Ji3IOyeheq4sCDrj5nsmpQ%3D"
    },
    {
      "title": "혼자서 옷을 입어요! 👗👖 뽀로로 등원송 | 어린이 생활습관 | 바른생활 | 혼자 서도 잘해요 | 뽀로로와노래해요",
      "url": "https://www.youtube.com/watch?v=o-UO51lbQrA",
      "durationSeconds": 1355,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=o-UO51lbQrA&pp=ygUR7Ji3IOyeheq4sCDrj5nsmpQ%3D"
    },
    {
      "title": "날씨 따라 옷 입기 | 오늘은 어떤 옷을 입을까? | 생활습관동요 | 주니토니 | JunyTony",
      "url": "https://www.youtube.com/watch?v=cxHbQ407aaI",
      "durationSeconds": 137,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=cxHbQ407aaI&pp=ygUR7Ji3IOyeheq4sCDrj5nsmpQ%3D"
    },
    {
      "title": "#등원친구 내가 입을래요 | 생활습관송 | 인성동요 | 핑크퐁! 생활습관동요 | 핑크퐁! 인기동요",
      "url": "https://www.youtube.com/watch?v=WznnJ8uLVLk",
      "durationSeconds": 123,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=WznnJ8uLVLk&pp=ygUR7Ji3IOyeheq4sCDrj5nsmpQ%3D"
    },
    {
      "title": "👚어떤 옷 입고 싶니? | 옷 입기송 외 생활습관 동요 | 옷입기, 밥먹기, 아플 때 | 베베핀 Bebefinn - 키즈 인기 동요",
      "url": "https://www.youtube.com/watch?v=MPLCJg1slQ8",
      "durationSeconds": 1299,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=MPLCJg1slQ8&pp=ygUR7Ji3IOyeheq4sCDrj5nsmpQ%3D"
    },
    {
      "title": "혼자서도 옷을 잘입어요|생활습관 동화|베이비버스 생활동화|올바른 습관양성",
      "url": "https://www.youtube.com/watch?v=Fz7q9RTKNQc",
      "durationSeconds": 184,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=Fz7q9RTKNQc",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "잘 준비송🌜| 자기 전에 뭘 하지? 꿈나라 갈 준비",
      "url": "https://www.youtube.com/watch?v=nkPPbGbFdMI",
      "durationSeconds": 205,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=nkPPbGbFdMI",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    }
  ],
  "칭얼거림·떼쓰기 줄이기": [
    {
      "title": "떼쓰지 않아요 | 로보카폴리 동요",
      "url": "https://www.youtube.com/watch?v=n53oOUaRrsU",
      "durationSeconds": 74,
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=838"
    },
    {
      "title": "울지말고 말해요 | 로보카폴리 동요",
      "url": "https://www.youtube.com/watch?v=wC0iuvF-xQE",
      "durationSeconds": 74,
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=838"
    },
    {
      "title": "화난다고 말해요 | 로보카폴리 동요",
      "url": "https://www.youtube.com/watch?v=Hu2KM9-IXuI",
      "durationSeconds": 81,
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=838"
    },
    {
      "title": "화가 날 땐 셋까지 세어 봐",
      "url": "https://www.youtube.com/watch?v=UHexfDqfWBw",
      "durationSeconds": 124,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=UHexfDqfWBw"
    },
    {
      "title": "친구와 싸우지 않아요! | 핑크퐁 생활습관·인성 동요 모음",
      "url": "https://www.youtube.com/watch?v=P0Mh9pSXZAs",
      "durationSeconds": 7046,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=P0Mh9pSXZAs"
    },
    {
      "title": "화가 날 땐 셋까지 세어 봐 외 생활습관 동요 모음",
      "url": "https://www.youtube.com/watch?v=l3mSo_hRMXE",
      "durationSeconds": 6039,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=l3mSo_hRMXE"
    },
    {
      "title": "새 학기 특집 | 스스로 척척! 올바른 생활습관 동요 모음 | 주니토니",
      "url": "https://www.youtube.com/watch?v=uKskHCOK0Hs",
      "durationSeconds": 2429,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=uKskHCOK0Hs"
    },
    {
      "title": "로이의 기분은 어떨까?",
      "url": "https://www.youtube.com/watch?v=a8vanfKNB5s",
      "durationSeconds": 475,
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLiQujxowuLQflc6U7-BTF3QkTJvk3Ey42",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "뽀로로와 감정 조절 배우기",
      "url": "https://www.youtube.com/watch?v=lAA5T56ThGs",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=lAA5T56ThGs",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 688,
      "durationSource": "https://www.youtube.com/watch?v=lAA5T56ThGs"
    },
    {
      "title": "셋까지 세어 봐",
      "url": "https://www.youtube.com/watch?v=BXFAthA-c-w",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=BXFAthA-c-w",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 222,
      "durationSource": "https://www.youtube.com/watch?v=BXFAthA-c-w"
    },
    {
      "title": "화가 날 땐 셋까지 세어봐🔥| 괜찮아, 이젠 괜찮아!",
      "url": "https://www.youtube.com/watch?v=IOnkmMlTxVA",
      "durationSeconds": 131,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=IOnkmMlTxVA",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "타요 떼쓰지 말아요! l 타요와 생활습관 배우기 l 바른 생활습관 기르기 l 꼬마버스 타요",
      "url": "https://www.youtube.com/watch?v=LBzFprZF3dc",
      "durationSeconds": 679,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=LBzFprZF3dc",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    }
  ],
  "감정 표현하기 (화나요, 슬퍼요 말하기)": [
    {
      "title": "힘들 땐 도움을 요청해!",
      "url": "https://www.youtube.com/watch?v=K-uX5uqFT8I",
      "durationSeconds": 311,
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=838"
    },
    {
      "title": "거절하는 용기",
      "url": "https://www.youtube.com/watch?v=wBr52cbIpt0",
      "durationSeconds": 298,
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=838"
    },
    {
      "title": "긍정적인 마음을 잊지 말아요!",
      "url": "https://www.youtube.com/watch?v=sDmXFEJAj_8",
      "durationSeconds": 322,
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=838"
    },
    {
      "title": "솔직하게 말해요!",
      "url": "https://www.youtube.com/watch?v=fIB6LyVIlEw",
      "durationSeconds": 320,
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=838"
    },
    {
      "title": "떼쓰지 않아요 | 로보카폴리 동요",
      "url": "https://www.youtube.com/watch?v=n53oOUaRrsU",
      "durationSeconds": 74,
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=838"
    },
    {
      "title": "울지말고 말해요 | 로보카폴리 동요",
      "url": "https://www.youtube.com/watch?v=wC0iuvF-xQE",
      "durationSeconds": 74,
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=838"
    },
    {
      "title": "화난다고 말해요 | 로보카폴리 동요",
      "url": "https://www.youtube.com/watch?v=Hu2KM9-IXuI",
      "durationSeconds": 81,
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=838"
    },
    {
      "title": "화가 날 땐 셋까지 세어 봐",
      "url": "https://www.youtube.com/watch?v=UHexfDqfWBw",
      "durationSeconds": 124,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=UHexfDqfWBw"
    },
    {
      "title": "친구와 싸우지 않아요! | 핑크퐁 생활습관·인성 동요 모음",
      "url": "https://www.youtube.com/watch?v=P0Mh9pSXZAs",
      "durationSeconds": 7046,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=P0Mh9pSXZAs"
    },
    {
      "title": "화가 날 땐 셋까지 세어 봐 외 생활습관 동요 모음",
      "url": "https://www.youtube.com/watch?v=l3mSo_hRMXE",
      "durationSeconds": 6039,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=l3mSo_hRMXE"
    },
    {
      "title": "믹키의 감정은 무엇일까?",
      "url": "https://www.youtube.com/watch?v=vxclAEssWR0",
      "durationSeconds": 377,
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLiQujxowuLQeSvFoYrn4gia2J71-6BuAz",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "나는 내가 좋아",
      "url": "https://www.youtube.com/watch?v=0f3FaMmKhF0",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLiQujxowuLQeSvFoYrn4gia2J71-6BuAz",
      "ages": [
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 396,
      "durationSource": "https://www.youtube.com/watch?v=0f3FaMmKhF0"
    },
    {
      "title": "동생은 너무 귀찮아",
      "url": "https://www.youtube.com/watch?v=pkQ4rZRtB38",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLiQujxowuLQeSvFoYrn4gia2J71-6BuAz",
      "ages": [
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 384,
      "durationSource": "https://www.youtube.com/watch?v=pkQ4rZRtB38"
    },
    {
      "title": "클리니의 기분이 어때?",
      "url": "https://www.youtube.com/watch?v=NnC19Kdbwnw",
      "durationSeconds": 355,
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLiQujxowuLQeSvFoYrn4gia2J71-6BuAz",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "헬리의 기분이 어때?",
      "url": "https://www.youtube.com/watch?v=O5Xe_dsHOCw",
      "durationSeconds": 353,
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLiQujxowuLQeSvFoYrn4gia2J71-6BuAz",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "트랙키의 기분은 어떨까?",
      "url": "https://www.youtube.com/watch?v=1r9jHpMz8Lw",
      "durationSeconds": 443,
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLiQujxowuLQflc6U7-BTF3QkTJvk3Ey42",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "로디의 기분은 어떨까?",
      "url": "https://www.youtube.com/watch?v=o6kir7skPpM",
      "durationSeconds": 491,
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLiQujxowuLQflc6U7-BTF3QkTJvk3Ey42",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "로이의 기분은 어떨까?",
      "url": "https://www.youtube.com/watch?v=a8vanfKNB5s",
      "durationSeconds": 475,
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLiQujxowuLQflc6U7-BTF3QkTJvk3Ey42",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "스쿨비의 기분은 어떨까?",
      "url": "https://www.youtube.com/watch?v=n-vLiMBZn00",
      "durationSeconds": 495,
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLiQujxowuLQflc6U7-BTF3QkTJvk3Ey42",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "폴리의 기분은 어떨까?",
      "url": "https://www.youtube.com/watch?v=jqfsmf3GUps",
      "durationSeconds": 420,
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLiQujxowuLQflc6U7-BTF3QkTJvk3Ey42",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "뽀로로와 감정 조절 배우기",
      "url": "https://www.youtube.com/watch?v=lAA5T56ThGs",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=lAA5T56ThGs",
      "ages": [
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 688,
      "durationSource": "https://www.youtube.com/watch?v=lAA5T56ThGs"
    },
    {
      "title": "셋까지 세어 봐",
      "url": "https://www.youtube.com/watch?v=BXFAthA-c-w",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=BXFAthA-c-w",
      "ages": [
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 222,
      "durationSource": "https://www.youtube.com/watch?v=BXFAthA-c-w"
    },
    {
      "title": "꿍따리 꿍꿍 감정 체조",
      "url": "https://www.youtube.com/watch?v=Lye6aOyh7Xs",
      "durationSeconds": 247,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=Lye6aOyh7Xs",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "지금 느끼는 감정은 뭘까?",
      "url": "https://www.youtube.com/watch?v=KQW4hoM95v4",
      "durationSeconds": 161,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=KQW4hoM95v4",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "나 진짜 진짜 화났어! 😡",
      "url": "https://www.youtube.com/watch?v=xgtuAFjYqRc",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=xgtuAFjYqRc",
      "ages": [
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 380,
      "durationSource": "https://www.youtube.com/watch?v=xgtuAFjYqRc"
    },
    {
      "title": "화가 날 땐 셋까지 세어봐🔥| 괜찮아, 이젠 괜찮아!",
      "url": "https://www.youtube.com/watch?v=IOnkmMlTxVA",
      "durationSeconds": 131,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=IOnkmMlTxVA",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "으아 짜증나! 화가 나!😡",
      "url": "https://www.youtube.com/watch?v=ngbJ3EkTV6c",
      "durationSeconds": 164,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=ngbJ3EkTV6c",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "흥! 너무 화가 나요!😡",
      "url": "https://www.youtube.com/watch?v=0ms21-kzs9c",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=0ms21-kzs9c",
      "ages": [
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 223,
      "durationSource": "https://www.youtube.com/watch?v=0ms21-kzs9c"
    },
    {"title":"얼굴찌푸리지 말아요","url":"https://www.youtube.com/watch?v=PkPQNm5r6tM","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=736","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":391,"ages":["24~36개월","3~5세"]},
    {"title":"나 먼저 해요 !","url":"https://www.youtube.com/watch?v=pEebK8GZzYI","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=719","publisher":"Super JoJo-인기동요","durationSeconds":125,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"솔직하게 말해요","url":"https://www.youtube.com/watch?v=9Es0MlFXa9s","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=784","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":94,"ages":["24~36개월","3~5세"]},
    {"title":"꿍따리 꿍꿍 감정 체조 모음","url":"https://www.youtube.com/watch?v=LiQRJxiSY14","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=751","publisher":"핑크퐁","durationSeconds":566,"ages":["3~5세"]},
    {"title":"아빠 사랑해요","url":"https://www.youtube.com/watch?v=1sDFma0d_Y4","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=721","publisher":"Super JoJo-인기동요","durationSeconds":142,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"의사표현송","url":"https://www.youtube.com/watch?v=p9utpPgk4KQ","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=784","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":87,"ages":["24~36개월","3~5세"]},
    {"title":"우울한 레이첼","url":"https://www.youtube.com/watch?v=0mygwI2bTVA","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=754","publisher":"핑크퐁","durationSeconds":709,"ages":["3~5세"]},
    {"title":"언제나 소중하게","url":"https://www.youtube.com/watch?v=8WMJQBguZ8s","language":"ko","source":"https://www.mindcolor.co.kr/bbs/board.php?bo_table=mc_data&wr_id=31","publisher":"마음빛깔","ages":["3~5세"],"durationSeconds":1001,"durationSource":"https://www.youtube.com/watch?v=8WMJQBguZ8s"},
    {"title":"화를 푸는 요가놀이","url":"https://www.youtube.com/watch?v=FhjBpV678Ps","language":"ko","source":"https://g-iedu.jge.go.kr/home/board/91?act=read&page=21&write_id=6736","publisher":"EBS키즈","ages":["3~5세"],"durationSeconds":1061,"durationSource":"https://www.youtube.com/watch?v=FhjBpV678Ps"},
    {"title":"포근한 사랑이 가득","url":"https://www.youtube.com/watch?v=1ofjL6ANXio","language":"ko","source":"https://www.mindcolor.co.kr/bbs/board.php?bo_table=mc_data&wr_id=31","publisher":"마음빛깔","ages":["3~5세"],"durationSeconds":683,"durationSource":"https://www.youtube.com/watch?v=1ofjL6ANXio"},
    {"title":"사랑을 쪽쪽쪽","url":"https://www.youtube.com/watch?v=V4mAgTaEPlA","language":"ko","source":"https://www.mindcolor.co.kr/bbs/board.php?bo_table=mc_data&wr_id=31","publisher":"마음빛깔","ages":["3~5세"],"durationSeconds":684,"durationSource":"https://www.youtube.com/watch?v=V4mAgTaEPlA"},
    {"title":"훌쩍 훌쩍 슬픔이 찾아왔어요","url":"https://www.youtube.com/watch?v=re6m1DiD1M8","language":"ko","source":"https://www.mindcolor.co.kr/bbs/board.php?bo_table=mc_data&wr_id=25","publisher":"마음빛깔","ages":["3~5세"],"durationSeconds":1135,"durationSource":"https://www.youtube.com/watch?v=re6m1DiD1M8"},
    {"title":"슬픔을 이겨내는 마음숨!","url":"https://www.youtube.com/watch?v=fZp2_dj5kq4","language":"ko","source":"https://www.mindcolor.co.kr/bbs/board.php?bo_table=mc_data&wr_id=25","publisher":"마음빛깔","ages":["3~5세"],"durationSeconds":789,"durationSource":"https://www.youtube.com/watch?v=fZp2_dj5kq4"},
    {"title":"내 슬픔을 받아주오","url":"https://www.youtube.com/watch?v=JVK89yJnnuU","language":"ko","source":"https://www.mindcolor.co.kr/bbs/board.php?bo_table=mc_data&wr_id=25","publisher":"마음빛깔","ages":["3~5세"],"durationSeconds":607,"durationSource":"https://www.youtube.com/watch?v=JVK89yJnnuU"},
    {"title":"눈물아 사라져라!","url":"https://www.youtube.com/watch?v=qgdj0bPehFA","language":"ko","source":"https://www.mindcolor.co.kr/bbs/board.php?bo_table=mc_data&wr_id=25","publisher":"마음빛깔","ages":["3~5세"],"durationSeconds":683,"durationSource":"https://www.youtube.com/watch?v=qgdj0bPehFA"}
  ],
  "기다리기, 차례 지키기": [
    {
      "title": "약속은 꼭 지켜야 해!",
      "url": "https://www.youtube.com/watch?v=JJ3YjbR6MrA",
      "durationSeconds": 284,
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=838"
    },
    {
      "title": "키키묘묘와 같이 버스예절을 지켜요 | 차례 차례 줄서요",
      "url": "https://www.youtube.com/watch?v=mRQlysrPpGk",
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=835",
      "durationSeconds": 206,
      "durationSource": "https://www.youtube.com/watch?v=mRQlysrPpGk"
    },
    {
      "title": "재미있는 놀이터 | 사이좋게 놀아요",
      "url": "https://www.youtube.com/watch?v=_q1_44FlkIA",
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=835",
      "durationSeconds": 163,
      "durationSource": "https://www.youtube.com/watch?v=_q1_44FlkIA"
    },
    {
      "title": "장난감 빌리고 싶을 때는 예의바르게 물어봐요",
      "url": "https://www.youtube.com/watch?v=w9_wg9PrcRQ",
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=835",
      "durationSeconds": 179,
      "durationSource": "https://www.youtube.com/watch?v=w9_wg9PrcRQ"
    },
    {
      "title": "키키묘묘와 줄을 서서 사이좋게 놀아요",
      "url": "https://www.youtube.com/watch?v=poZ0ri9O16w",
      "durationSeconds": 181,
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=835"
    },
    {
      "title": "사이좋게 차례차례 | 핑크퐁",
      "url": "https://www.youtube.com/watch?v=wjVAuVVsZ8o",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=wjVAuVVsZ8o",
      "durationSeconds": 99,
      "durationSource": "https://www.youtube.com/watch?v=wjVAuVVsZ8o"
    },
    {
      "title": "친구들과 놀이터에서 재밌게 노는 방법! 알아볼까요?",
      "url": "https://www.youtube.com/watch?v=M9qVfxD32ZE",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPnlC-vV9j_qpoSo9s06sCX",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 198,
      "durationSource": "https://www.youtube.com/watch?v=M9qVfxD32ZE"
    },
    {
      "title": "핑크퐁과 질서 지켜요ㅣ생활습관송ㅣ공원, 도서관, 공공장소에서! 어떤 것을 지켜야 할까?ㅣ조용히 하기, 쓰레기 버리지 않기!ㅣ어린이 생활습관동요ㅣ누리과정ㅣ핑크퐁! 인기동요",
      "url": "https://www.youtube.com/watch?v=LUE4_CLeWp0",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=LUE4_CLeWp0",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 152,
      "durationSource": "https://www.youtube.com/watch?v=LUE4_CLeWp0"
    },
    {
      "title": "꼭꼭 약속해",
      "url": "https://www.youtube.com/watch?v=TJ2h7pLAeRE",
      "durationSeconds": 90,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=TJ2h7pLAeRE",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "서로 양보해요",
      "url": "https://www.youtube.com/watch?v=iLSLb15VWEA",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=iLSLb15VWEA",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 205,
      "durationSource": "https://www.youtube.com/watch?v=iLSLb15VWEA"
    },
    {
      "title": "사이좋게 차례차례",
      "url": "https://www.youtube.com/watch?v=K9wnm8r_QXw",
      "durationSeconds": 215,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=K9wnm8r_QXw",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {"title":"깍지끼고 약속해요","url":"https://www.youtube.com/watch?v=ho-bBIA4pAU","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=719","publisher":"Super JoJo-인기동요","durationSeconds":142,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"줄서기 송","url":"https://www.youtube.com/watch?v=p65YKNcJPpI","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=833","publisher":"누리놀이","durationSeconds":67,"ages":["3~5세"]},
    {"title":"순서를 기다릴 땐 어떻게 해요","url":"https://www.youtube.com/watch?v=lpxopwlud24","language":"ko","durationSeconds":52,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=839","publisher":"누리놀이","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=839"}
  ],
  "나누기, 친구와 사이좋게 지내기": [
    {
      "title": "친구들의 마음도 생각해줘야 해!",
      "url": "https://www.youtube.com/watch?v=fEqh0ocXv54",
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=838",
      "durationSeconds": 314,
      "durationSource": "https://www.youtube.com/watch?v=fEqh0ocXv54"
    },
    {
      "title": "허락없이 남의 물건에 그림을 그리면 안돼!",
      "url": "https://www.youtube.com/watch?v=mYLjyKyKyBo",
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=838",
      "durationSeconds": 320,
      "durationSource": "https://www.youtube.com/watch?v=mYLjyKyKyBo"
    },
    {
      "title": "친구의 생일을 축하해줘요!",
      "url": "https://www.youtube.com/watch?v=C9IBUWz3YeE",
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=838",
      "durationSeconds": 300,
      "durationSource": "https://www.youtube.com/watch?v=C9IBUWz3YeE"
    },
    {
      "title": "약속은 꼭 지켜야 해!",
      "url": "https://www.youtube.com/watch?v=JJ3YjbR6MrA",
      "durationSeconds": 284,
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=838"
    },
    {
      "title": "힘들 땐 도움을 요청해!",
      "url": "https://www.youtube.com/watch?v=K-uX5uqFT8I",
      "durationSeconds": 311,
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=838"
    },
    {
      "title": "거절하는 용기",
      "url": "https://www.youtube.com/watch?v=wBr52cbIpt0",
      "durationSeconds": 298,
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=838"
    },
    {
      "title": "솔직하게 말해요!",
      "url": "https://www.youtube.com/watch?v=fIB6LyVIlEw",
      "durationSeconds": 320,
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=838"
    },
    {
      "title": "재미있는 놀이터 | 사이좋게 놀아요",
      "url": "https://www.youtube.com/watch?v=_q1_44FlkIA",
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=835",
      "durationSeconds": 163,
      "durationSource": "https://www.youtube.com/watch?v=_q1_44FlkIA"
    },
    {
      "title": "웃으면서 안녕! | 유치원에서 친구들과 인사해요",
      "url": "https://www.youtube.com/watch?v=vRMVJ_JcIGU",
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=835",
      "durationSeconds": 187,
      "durationSource": "https://www.youtube.com/watch?v=vRMVJ_JcIGU"
    },
    {
      "title": "장난감 빌리고 싶을 때는 예의바르게 물어봐요",
      "url": "https://www.youtube.com/watch?v=w9_wg9PrcRQ",
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=835",
      "durationSeconds": 179,
      "durationSource": "https://www.youtube.com/watch?v=w9_wg9PrcRQ"
    },
    {
      "title": "친구와 나누면 즐거워요!",
      "url": "https://www.youtube.com/watch?v=rSC3wDyErUI",
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=835",
      "durationSeconds": 161,
      "durationSource": "https://www.youtube.com/watch?v=rSC3wDyErUI"
    },
    {
      "title": "키키묘묘 사이좋게 사탕을 나눠먹어요",
      "url": "https://www.youtube.com/watch?v=KKLkTft7D_8",
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=835",
      "durationSeconds": 191,
      "durationSource": "https://www.youtube.com/watch?v=KKLkTft7D_8"
    },
    {
      "title": "키키묘묘와 줄을 서서 사이좋게 놀아요",
      "url": "https://www.youtube.com/watch?v=poZ0ri9O16w",
      "durationSeconds": 181,
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=835"
    },
    {
      "title": "사이좋게 차례차례 | 핑크퐁",
      "url": "https://www.youtube.com/watch?v=wjVAuVVsZ8o",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=wjVAuVVsZ8o",
      "durationSeconds": 99,
      "durationSource": "https://www.youtube.com/watch?v=wjVAuVVsZ8o"
    },
    {
      "title": "믹키의 감정은 무엇일까?",
      "url": "https://www.youtube.com/watch?v=vxclAEssWR0",
      "durationSeconds": 377,
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLiQujxowuLQeSvFoYrn4gia2J71-6BuAz",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "클리니의 기분이 어때?",
      "url": "https://www.youtube.com/watch?v=NnC19Kdbwnw",
      "durationSeconds": 355,
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLiQujxowuLQeSvFoYrn4gia2J71-6BuAz",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "새 친구를 사귀어보아요! l 타요와 생활습관 배우기 l 사회성 기르기 l 꼬마버스 타요",
      "url": "https://www.youtube.com/watch?v=gkF8PMwWAJY",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=gkF8PMwWAJY",
      "ages": [
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 678,
      "durationSource": "https://www.youtube.com/watch?v=gkF8PMwWAJY"
    },
    {
      "title": "🧸동생에게 장난감을 빌려줄 수 있어요!",
      "url": "https://www.youtube.com/watch?v=uAGLg1GHl7I",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=uAGLg1GHl7I",
      "ages": [
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 192,
      "durationSource": "https://www.youtube.com/watch?v=uAGLg1GHl7I"
    },
    {
      "title": "서로 양보해요",
      "url": "https://www.youtube.com/watch?v=iLSLb15VWEA",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=iLSLb15VWEA",
      "ages": [
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 205,
      "durationSource": "https://www.youtube.com/watch?v=iLSLb15VWEA"
    },
    {
      "title": "함께 나눠요!",
      "url": "https://www.youtube.com/watch?v=CSU9Mcyqj-s",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=CSU9Mcyqj-s",
      "ages": [
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 218,
      "durationSource": "https://www.youtube.com/watch?v=CSU9Mcyqj-s"
    },
    {
      "title": "서로 양보해요⚠️",
      "url": "https://www.youtube.com/watch?v=jFtqvd647ps",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=jFtqvd647ps",
      "ages": [
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 204,
      "durationSource": "https://www.youtube.com/watch?v=jFtqvd647ps"
    },
    {
      "title": "타요 우리 모두 양보해요! l 타요와 생활습관 배우기 l 사회성 기르기 l 꼬마버스 타요",
      "url": "https://www.youtube.com/watch?v=w2QmzMOV9GM",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=w2QmzMOV9GM",
      "ages": [
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 678,
      "durationSource": "https://www.youtube.com/watch?v=w2QmzMOV9GM"
    },
    {
      "title": "베베핀의 새 친구 민지가 이사 왔어요!👧🏻💕",
      "url": "https://www.youtube.com/watch?v=bAH5o_qYPcY",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=bAH5o_qYPcY",
      "ages": [
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 214,
      "durationSource": "https://www.youtube.com/watch?v=bAH5o_qYPcY"
    },
    {
      "title": "안녕 안녕 반가워!",
      "url": "https://www.youtube.com/watch?v=k0jAxpi7Bt0",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=k0jAxpi7Bt0",
      "ages": [
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 217,
      "durationSource": "https://www.youtube.com/watch?v=k0jAxpi7Bt0"
    },
    {"title":"매너매너맨","url":"https://www.youtube.com/watch?v=RjURqBGkags","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=784","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":128,"ages":["24~36개월","3~5세"]},
    {"title":"예의 바른 알랑이 (상)","url":"https://www.youtube.com/watch?v=xs5d3NMAt-E","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=738","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":221,"ages":["3~5세"]},
    {"title":"바닷속 최고의 짝꿍","url":"https://www.youtube.com/watch?v=XNIhKYIv73E","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=753","publisher":"핑크퐁","durationSeconds":81,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"공연장 예절 함께 지켜요","url":"https://www.youtube.com/watch?v=PCvMYxvCfT4","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=784","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":81,"ages":["24~36개월","3~5세"]},
    {"title":"예의 바른 알랑이 (하)","url":"https://www.youtube.com/watch?v=oj-JkjKfPuA","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=738","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":300,"ages":["3~5세"]},
    {"title":"핑크퐁과 호기","url":"https://www.youtube.com/watch?v=2Pnbu_RZIpA","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=754","publisher":"핑크퐁","durationSeconds":649,"ages":["3~5세"]},
    {"title":"반대로 인사하는 알랑이 (상)","url":"https://www.youtube.com/watch?v=upboraFtwfg","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=738","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":240,"ages":["3~5세"]},
    {"title":"의좋은 형제","url":"https://www.youtube.com/watch?v=9x8WYwaB7ug","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=756","publisher":"핑크퐁","durationSeconds":200,"ages":["3~5세"]},
    {"title":"반대로 인사하는 알랑이 (하)","url":"https://www.youtube.com/watch?v=smZtBxTEq9w","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=738","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":261,"ages":["3~5세"]},
    {"title":"퐁퐁 사랑을 나누어요","url":"https://www.youtube.com/watch?v=d2FB5K0MozA","language":"ko","source":"https://www.mindcolor.co.kr/bbs/board.php?bo_table=mc_data&wr_id=31","publisher":"마음빛깔","ages":["3~5세"],"durationSeconds":583,"durationSource":"https://www.youtube.com/watch?v=d2FB5K0MozA"},
    {"title":"모두 다 꽃이야","url":"https://www.youtube.com/watch?v=P9u5wxrHUvk","language":"ko","source":"https://g-iedu.jge.go.kr/home/board/90?act=read&page=1&write_id=5497","publisher":"교육진흥원 추천 동요","ages":["3~5세"],"durationSeconds":135,"durationSource":"https://www.youtube.com/watch?v=P9u5wxrHUvk"},
    {"title":"나쁜 말 열매","url":"https://www.youtube.com/watch?v=VtPVpqTxSt0","language":"ko","source":"https://g-iedu.jge.go.kr/home/board/90?act=read&page=1&write_id=9848","publisher":"깨비키즈","ages":["3~5세"],"durationSeconds":386,"durationSource":"https://www.youtube.com/watch?v=VtPVpqTxSt0"},
    {"title":"서로의 장점 칭찬하기","url":"https://www.youtube.com/watch?v=Y2EEoFGd7f4","language":"ko","source":"https://g-iedu.jge.go.kr/home/board/90?act=read&page=1&write_id=9848","publisher":"뽀로로","ages":["3~5세"],"durationSeconds":624,"durationSource":"https://www.youtube.com/watch?v=Y2EEoFGd7f4"},
    {"title":"친구에 대한 예의","url":"https://www.youtube.com/watch?v=ljuLztk8Bdk","language":"ko","source":"https://g-iedu.jge.go.kr/home/board/90?act=read&page=1&write_id=9848","publisher":"World Children Taekwondo Union TV","ages":["3~5세"],"durationSeconds":539,"durationSource":"https://www.youtube.com/watch?v=ljuLztk8Bdk"}
  ],
  "부모와 잠시 떨어지기": [
    {
      "title": "엄마랑 떨어지기 싫어요 | 주니토니",
      "url": "https://www.youtube.com/watch?v=pSz4JzQeuFc",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=pSz4JzQeuFc",
      "durationSeconds": 150,
      "durationSource": "https://www.youtube.com/watch?v=pSz4JzQeuFc"
    },
    {
      "title": "엄마랑 떨어지기 싫어요! | 베베핀 (짧은 영상)",
      "url": "https://www.youtube.com/watch?v=UZELUzO4O6I",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=UZELUzO4O6I",
      "durationSeconds": 43,
      "durationSource": "https://www.youtube.com/watch?v=UZELUzO4O6I"
    },
    {
      "title": "엄마와 떨어지고, 친구를 만나고 | 토리의 첫 유치원",
      "url": "https://www.youtube.com/watch?v=Bd7dzjTuKZE",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=Bd7dzjTuKZE",
      "durationSeconds": 415,
      "durationSource": "https://www.youtube.com/watch?v=Bd7dzjTuKZE"
    },
    {
      "title": "엄마랑 계속 있고 싶어 | 파파쏭 키즈",
      "url": "https://www.youtube.com/watch?v=aVVoRDyHZBs",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=aVVoRDyHZBs",
      "durationSeconds": 162,
      "durationSource": "https://www.youtube.com/watch?v=aVVoRDyHZBs"
    },
    {
      "title": "안녕! 우리 악어 인사해 | 엄마 아빠 조금 있다가 만나요 | 핑크퐁",
      "url": "https://www.youtube.com/watch?v=jfh3kFUpVmY",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=jfh3kFUpVmY",
      "durationSeconds": 174,
      "durationSource": "https://www.youtube.com/watch?v=jfh3kFUpVmY"
    },
    {
      "title": "새 학기 특집 | 스스로 척척! 올바른 생활습관 동요 모음 | 주니토니",
      "url": "https://www.youtube.com/watch?v=uKskHCOK0Hs",
      "durationSeconds": 2429,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=uKskHCOK0Hs"
    }
  ],
  "어린이집·유치원 적응": [
    {
      "title": "웃으면서 안녕! | 유치원에서 친구들과 인사해요",
      "url": "https://www.youtube.com/watch?v=vRMVJ_JcIGU",
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=835",
      "durationSeconds": 187,
      "durationSource": "https://www.youtube.com/watch?v=vRMVJ_JcIGU"
    },
    {
      "title": "엄마와 떨어지고, 친구를 만나고 | 토리의 첫 유치원",
      "url": "https://www.youtube.com/watch?v=Bd7dzjTuKZE",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=Bd7dzjTuKZE",
      "durationSeconds": 415,
      "durationSource": "https://www.youtube.com/watch?v=Bd7dzjTuKZE"
    },
    {
      "title": "새 학기 특집 | 스스로 척척! 올바른 생활습관 동요 모음 | 주니토니",
      "url": "https://www.youtube.com/watch?v=uKskHCOK0Hs",
      "durationSeconds": 2429,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=uKskHCOK0Hs"
    },
    {
      "title": "유치원에 갑니다 | 지니키즈",
      "url": "https://www.youtube.com/watch?v=FnAdvK51bB8",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=FnAdvK51bB8",
      "durationSeconds": 83,
      "durationSource": "https://www.youtube.com/watch?v=FnAdvK51bB8"
    },
    {
      "title": "유치원 가는 길 | 김성균동요세상",
      "url": "https://www.youtube.com/watch?v=wXK_h-fuhOs",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=wXK_h-fuhOs",
      "durationSeconds": 63,
      "durationSource": "https://www.youtube.com/watch?v=wXK_h-fuhOs"
    },
    {
      "title": "유치원가자송 | 똘똘이 자신감 동요",
      "url": "https://www.youtube.com/watch?v=2Wpf-Ub7SXI",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=2Wpf-Ub7SXI",
      "durationSeconds": 121,
      "durationSource": "https://www.youtube.com/watch?v=2Wpf-Ub7SXI"
    },
    {
      "title": "몬스터 유치원 6 | 유치원 가기 싫어요 1 | 지니키즈",
      "url": "https://www.youtube.com/watch?v=DoJ9jOEOgqw",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=DoJ9jOEOgqw",
      "durationSeconds": 237,
      "durationSource": "https://www.youtube.com/watch?v=DoJ9jOEOgqw"
    },
    {
      "title": "유치원에 갑니다 | 하늘이와 바다의 율동 동요",
      "url": "https://www.youtube.com/watch?v=1l42fcWlZP4",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=1l42fcWlZP4",
      "durationSeconds": 283,
      "durationSource": "https://www.youtube.com/watch?v=1l42fcWlZP4"
    },
    {
      "title": "친구들 보러 유치원에 갈래요! | 핑크퐁",
      "url": "https://www.youtube.com/watch?v=GLXyFZTl5j8",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=GLXyFZTl5j8",
      "durationSeconds": 6077,
      "durationSource": "https://www.youtube.com/watch?v=GLXyFZTl5j8"
    },
    {
      "title": "아기상어, 동생과 함께 유치원 가기 💛",
      "url": "https://www.youtube.com/watch?v=b_Y1STu-Q8o",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=b_Y1STu-Q8o",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 531,
      "durationSource": "https://www.youtube.com/watch?v=b_Y1STu-Q8o"
    },
    {
      "title": "학교 갈 준비해요!",
      "url": "https://www.youtube.com/watch?v=6nhSpCVnQmM",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=6nhSpCVnQmM",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 191,
      "durationSource": "https://www.youtube.com/watch?v=6nhSpCVnQmM"
    },
    {
      "title": "새 친구를 사귀어보아요! l 타요와 생활습관 배우기 l 사회성 기르기 l 꼬마버스 타요",
      "url": "https://www.youtube.com/watch?v=gkF8PMwWAJY",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=gkF8PMwWAJY",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 678,
      "durationSource": "https://www.youtube.com/watch?v=gkF8PMwWAJY"
    },
    {"title":"형님반에 간다네","url":"https://www.youtube.com/watch?v=qITeIzQAWlU","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=736","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":169,"ages":["24~36개월","3~5세"]},
    {"title":"유치원 모래털기 송","url":"https://www.youtube.com/watch?v=VyQHma9LxEQ","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=833","publisher":"누리놀이","durationSeconds":78,"ages":["3~5세"]},
    {"title":"유치원 일과동요 모음집","url":"https://www.youtube.com/watch?v=sbhr7ejC654","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=833","publisher":"누리놀이","durationSeconds":341,"ages":["3~5세"]},
    {"title":"출석체크송","url":"https://www.youtube.com/watch?v=wjJS0PTtN8s","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=833","publisher":"누리놀이","durationSeconds":67,"ages":["3~5세"]},
    {"title":"유치원 발걸음 송","url":"https://www.youtube.com/watch?v=GzOdyFaE_u0","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=833","publisher":"누리놀이","durationSeconds":103,"ages":["3~5세"]},
    {"title":"유치원 하원인사 송","url":"https://www.youtube.com/watch?v=sWWlQve-mwQ","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=833","publisher":"누리놀이","durationSeconds":46,"ages":["3~5세"]},
    {"title":"코코몽: 먼저 인사해요","url":"https://www.youtube.com/watch?v=Hwj0f_e1pwY","language":"ko","durationSeconds":249,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=770","publisher":"코코몽","ages":["24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=770"},
    {"title":"톰토미 인사송","url":"https://www.youtube.com/watch?v=UguZRlcF_XA","language":"ko","durationSeconds":96,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=783","publisher":"톰토미","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=783"},
    {"title":"안전한 우리 원을 만들어요","url":"https://www.youtube.com/watch?v=ek19qxi81Uc","language":"ko","durationSeconds":71,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=839","publisher":"누리놀이","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=839"},
    {"title":"안전한 유치원을 만들어요","url":"https://www.youtube.com/watch?v=VsyfL-aO1Mk","language":"ko","durationSeconds":122,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=839","publisher":"누리놀이","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=839"},
    {"title":"폴리: 인사 잘해요","url":"https://www.youtube.com/watch?v=wfFw9bBkiao","language":"ko","durationSeconds":78,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=838","publisher":"로보카폴리","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=838"}
  ],
  "동물·자연·탈것 등 세상 알기": [
    {
      "title": "펭귄 댄스",
      "url": "https://www.youtube.com/watch?v=L1nHZNMN9gU",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=L1nHZNMN9gU",
      "durationSeconds": 126,
      "durationSource": "https://www.youtube.com/watch?v=L1nHZNMN9gU"
    },
    {
      "title": "랄랄라 동물요가",
      "url": "https://www.youtube.com/watch?v=Bb23vL6nOPE",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=Bb23vL6nOPE",
      "durationSeconds": 226,
      "durationSource": "https://www.youtube.com/watch?v=Bb23vL6nOPE"
    },
    {
      "title": "핑크퐁 율동 체조 교실 11곡 모음",
      "url": "https://www.youtube.com/watch?v=2SS2flwrLag",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=2SS2flwrLag",
      "durationSeconds": 962,
      "durationSource": "https://www.youtube.com/watch?v=2SS2flwrLag"
    },
    {
      "title": "티라노사우루스 율동 동요",
      "url": "https://www.youtube.com/watch?v=WGddHP9wTgs",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=WGddHP9wTgs",
      "durationSeconds": 123,
      "durationSource": "https://www.youtube.com/watch?v=WGddHP9wTgs"
    },
    {
      "title": "공룡과 숫자 놀이 해요",
      "url": "https://www.youtube.com/watch?v=byjdsnsOfHs",
      "durationSeconds": 226,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=byjdsnsOfHs"
    },
    {
      "title": "요이요이 경찰차 체조",
      "url": "https://www.youtube.com/watch?v=VfCCDfQKYyg",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=VfCCDfQKYyg",
      "durationSeconds": 95,
      "durationSource": "https://www.youtube.com/watch?v=VfCCDfQKYyg"
    },
    {
      "title": "경찰차 · 요이요이 경찰차 출동",
      "url": "https://www.youtube.com/watch?v=pOiX3U0Vp-s",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=pOiX3U0Vp-s",
      "durationSeconds": 88,
      "durationSource": "https://www.youtube.com/watch?v=pOiX3U0Vp-s"
    },
    {
      "title": "핑크퐁 꼬리가 어디갔지? 동물 꼬리 찾기",
      "url": "https://www.youtube.com/watch?v=WEzFNy-MD3Q",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=WEzFNy-MD3Q",
      "durationSeconds": 205,
      "durationSource": "https://www.youtube.com/watch?v=WEzFNy-MD3Q"
    },
    {
      "title": "꿀꿀 돼지의 꼬리 찾기 · 종이접기",
      "url": "https://www.youtube.com/watch?v=ZBAtZgSw5gM",
      "durationSeconds": 187,
      "durationSource": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=752",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=ZBAtZgSw5gM"
    },
    {
      "title": "꼬리 찾기",
      "url": "https://www.youtube.com/watch?v=U_DXjawVb4U",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=U_DXjawVb4U",
      "durationSeconds": 99,
      "durationSource": "https://www.youtube.com/watch?v=U_DXjawVb4U"
    },
    {
      "title": "곰 세 마리",
      "url": "https://www.youtube.com/watch?v=L6_y2KvGNts",
      "durationSeconds": 86,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=L6_y2KvGNts"
    },
    {
      "title": "동물의 왕 사자",
      "url": "https://www.youtube.com/watch?v=M2cgndHuG04",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=M2cgndHuG04",
      "durationSeconds": 77,
      "durationSource": "https://www.youtube.com/watch?v=M2cgndHuG04"
    },
    {
      "title": "동물의 왕 사자 · 핑크퐁 체조 교실",
      "url": "https://www.youtube.com/watch?v=4TSwX7J3zko",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=4TSwX7J3zko",
      "durationSeconds": 132,
      "durationSource": "https://www.youtube.com/watch?v=4TSwX7J3zko"
    },
    {
      "title": "소방차 인기 동요·게임·동화 모음",
      "url": "https://www.youtube.com/watch?v=VtOTs3rBYxU",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=VtOTs3rBYxU",
      "durationSeconds": 1108,
      "durationSource": "https://www.youtube.com/watch?v=VtOTs3rBYxU"
    },
    {
      "title": "슈퍼 구조대 · 그림자 극장",
      "url": "https://www.youtube.com/watch?v=hIkrMfLR_ys",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=hIkrMfLR_ys",
      "durationSeconds": 165,
      "durationSource": "https://www.youtube.com/watch?v=hIkrMfLR_ys"
    },
    {
      "title": "트럭 | 핑크퐁 자동차 동요",
      "url": "https://www.youtube.com/watch?v=SaEYSBF5axM",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=SaEYSBF5axM",
      "durationSeconds": 101,
      "durationSource": "https://www.youtube.com/watch?v=SaEYSBF5axM"
    },
    {
      "title": "운전송 | 핑크퐁 자동차 동요",
      "url": "https://www.youtube.com/watch?v=WZfyoqLdZXA",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=WZfyoqLdZXA",
      "durationSeconds": 79,
      "durationSource": "https://www.youtube.com/watch?v=WZfyoqLdZXA"
    },
    {
      "title": "불도저 | 핑크퐁 자동차 동요",
      "url": "https://www.youtube.com/watch?v=RxafXAKeJVg",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=RxafXAKeJVg",
      "durationSeconds": 96,
      "durationSource": "https://www.youtube.com/watch?v=RxafXAKeJVg"
    },
    {
      "title": "소방차 | 핑크퐁 자동차 동요",
      "url": "https://www.youtube.com/watch?v=JnxwbY07jmY",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=JnxwbY07jmY",
      "durationSeconds": 91,
      "durationSource": "https://www.youtube.com/watch?v=JnxwbY07jmY"
    },
    {
      "title": "기차 | 핑크퐁 자동차 동요",
      "url": "https://www.youtube.com/watch?v=ya_B_G4QKAY",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=ya_B_G4QKAY",
      "durationSeconds": 83,
      "durationSource": "https://www.youtube.com/watch?v=ya_B_G4QKAY"
    },
    {
      "title": "알쏭달쏭 궁금해! 동물 몸의 비밀🔍",
      "url": "https://www.youtube.com/watch?v=GdrphqG9rHk",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPeXHiv7gjfu_I8SQk0Pzhw",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 365,
      "durationSource": "https://www.youtube.com/watch?v=GdrphqG9rHk"
    },
    {
      "title": "냠냠! 판다🐼는 하루에 대나무를 얼마나 먹을까❓| 동물 먹이의 비밀",
      "url": "https://www.youtube.com/watch?v=vfS357X0WF4",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPeXHiv7gjfu_I8SQk0Pzhw",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 375,
      "durationSource": "https://www.youtube.com/watch?v=vfS357X0WF4"
    },
    {
      "title": "[지구의 날🌎] 여러 동물들이 살고 있는 자연을 탐구해봐요🔎ㅣ유아 인지 학습 게임ㅣ핑크퐁 동물친구들",
      "url": "https://www.youtube.com/watch?v=X2vgc1DzAVg",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPeXHiv7gjfu_I8SQk0Pzhw",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 60,
      "durationSource": "https://www.youtube.com/watch?v=X2vgc1DzAVg"
    },
    {
      "title": "우린 중장비 삼총사!",
      "url": "https://www.youtube.com/watch?v=YGmqMN7Ab4o",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYOP1YWxrlvoYq-URyQiNgry",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 193,
      "durationSource": "https://www.youtube.com/watch?v=YGmqMN7Ab4o"
    },
    {
      "title": "열 마리 상어 🦈",
      "url": "https://www.youtube.com/watch?v=rcOH9ASlbBU",
      "durationSeconds": 194,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=rcOH9ASlbBU",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {"title":"어린이 직업놀이 스쿠버다이버 물놀이 어린이 수영","url":"https://www.youtube.com/watch?v=F-BvYJWtD0k","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=832","publisher":"HOTSON KIDS TV핫슨키즈티비","durationSeconds":250,"ages":["3~5세"]},
    {"title":"춤추는 뼈","url":"https://www.youtube.com/watch?v=odCNtsYQAjo","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=766","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":82,"ages":["24~36개월","3~5세"]},
    {"title":"현미경을 알아봐","url":"https://www.youtube.com/watch?v=9q--sxi85Gg","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=739","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":288,"ages":["3~5세"]},
    {"title":"만두를 빚어요","url":"https://www.youtube.com/watch?v=HX2ShaLqpiM","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=721","publisher":"Super JoJo-인기동요","durationSeconds":140,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"달나라 여행","url":"https://www.youtube.com/watch?v=UQjp7uyVz1c","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=753","publisher":"핑크퐁","durationSeconds":128,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"마트에 가요","url":"https://www.youtube.com/watch?v=wX6FkYBBRgQ","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=748","publisher":"베이비버스","durationSeconds":298,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"코코몽의 요리놀이","url":"https://www.youtube.com/watch?v=hPhPLK9OVoM","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=773","publisher":"코코몽","durationSeconds":493,"ages":["24~36개월","3~5세"]},
    {"title":"어린이 직업놀이 카레이서","url":"https://www.youtube.com/watch?v=zz05aKqlPkU","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=832","publisher":"HOTSON KIDS TV핫슨키즈티비","durationSeconds":380,"ages":["3~5세"]},
    {"title":"뇌는 바빠요","url":"https://www.youtube.com/watch?v=vzszWfKpumA","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=766","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":88,"ages":["24~36개월","3~5세"]},
    {"title":"신기한 냉장고","url":"https://www.youtube.com/watch?v=NEFe47deKpE","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=739","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":310,"ages":["3~5세"]},
    {"title":"코코몽의 병원놀이","url":"https://www.youtube.com/watch?v=K4tHPHPQngw","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=773","publisher":"코코몽","durationSeconds":505,"ages":["24~36개월","3~5세"]},
    {"title":"어린이 직업놀이 병원 의사","url":"https://www.youtube.com/watch?v=oRYXdYli_gA","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=832","publisher":"HOTSON KIDS TV핫슨키즈티비","durationSeconds":243,"ages":["3~5세"]},
    {"title":"두근두근 심장","url":"https://www.youtube.com/watch?v=Dm3GcQgfQQc","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=766","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":72,"ages":["24~36개월","3~5세"]},
    {"title":"엘리베이터의 비밀","url":"https://www.youtube.com/watch?v=4_wa1aiwv_k","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=739","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":274,"ages":["3~5세"]},
    {"title":"코코몽의 자석놀이","url":"https://www.youtube.com/watch?v=3mcjARyHEkc","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=773","publisher":"코코몽","durationSeconds":508,"ages":["24~36개월","3~5세"]},
    {"title":"어린이 한글교육 직업","url":"https://www.youtube.com/watch?v=Gw83e2X_row","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=832","publisher":"HOTSON KIDS TV핫슨키즈티비","durationSeconds":295,"ages":["3~5세"]},
    {"title":"우리 몸의 털털털","url":"https://www.youtube.com/watch?v=jnEw7OrDeIA","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=766","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":56,"ages":["24~36개월","3~5세"]},
    {"title":"코코몽은 요리사","url":"https://www.youtube.com/watch?v=kLeEzNC5BbE","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=773","publisher":"코코몽","durationSeconds":135,"ages":["24~36개월","3~5세"]},
    {"title":"어린이 직업놀이 요리사편","url":"https://www.youtube.com/watch?v=Vklm3Vp0Qf8","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=832","publisher":"HOTSON KIDS TV핫슨키즈티비","durationSeconds":263,"ages":["3~5세"]},
    {"title":"허파와 숨 쉬어요","url":"https://www.youtube.com/watch?v=H2oXO9VmQ3U","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=766","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":75,"ages":["24~36개월","3~5세"]},
    {"title":"하나 둘 셋! 귀여운 학생들을 가르치는 선생님","url":"https://www.youtube.com/watch?v=460JqKQuIS0","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=832","publisher":"HOTSON KIDS TV핫슨키즈티비","durationSeconds":311,"ages":["3~5세"]},
    {"title":"다섯 가지 감각","url":"https://www.youtube.com/watch?v=TwT73saSH-s","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=766","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":264,"ages":["24~36개월","3~5세"]},
    {"title":"몸 속 여행","url":"https://www.youtube.com/watch?v=JoKPY5nZPKs","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=766","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":209,"ages":["24~36개월","3~5세"]},
    {"title":"트림과 방귀는 왜 나올까?","url":"https://www.youtube.com/watch?v=BrFjAXxaksU","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=766","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":215,"ages":["24~36개월","3~5세"]},
    {"title":"똥은 어디로 갈까?","url":"https://www.youtube.com/watch?v=e4FztlCNSpI","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=766","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":218,"ages":["24~36개월","3~5세"]},
    {"title":"배고프면 왜 꼬르륵 소리가 날까?","url":"https://www.youtube.com/watch?v=D1AhzPhCnUo","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=766","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":210,"ages":["24~36개월","3~5세"]},
    {"title":"피부색은 왜 다 다를까?","url":"https://www.youtube.com/watch?v=LNoE36gieT8","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=766","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":206,"ages":["24~36개월","3~5세"]},
    {"title":"세계 수도송","url":"https://www.youtube.com/watch?v=b2RmYdF0yWE","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=765","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":103,"ages":["3~5세"]},
    {"title":"세계 수도송 2","url":"https://www.youtube.com/watch?v=SR4lz_wCxzw","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=765","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":184,"ages":["3~5세"]},
    {"title":"세계 음식송","url":"https://www.youtube.com/watch?v=fq7PFXVnigc","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=765","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":138,"ages":["3~5세"]},
    {"title":"동요로 만나는 전 세계의 랜드마크","url":"https://www.youtube.com/watch?v=KQ8vXk2hZts","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=765","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":95,"ages":["3~5세"]},
    {"title":"5대양 7 대륙","url":"https://www.youtube.com/watch?v=WNZbniprj-A","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=765","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":169,"ages":["3~5세"]},
    {"title":"태양계 행성","url":"https://www.youtube.com/watch?v=ZCRHG-0D6zI","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=765","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":93,"ages":["3~5세"]},
    {"title":"나는야 꼬마 수성","url":"https://www.youtube.com/watch?v=hnWmXPFnYVo","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=765","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":93,"ages":["3~5세"]},
    {"title":"빛나리 금성","url":"https://www.youtube.com/watch?v=TXVhYNa0bE0","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=765","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":103,"ages":["3~5세"]},
    {"title":"지구와 달은 짝꿍","url":"https://www.youtube.com/watch?v=4f3tDi0wEfw","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=765","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":72,"ages":["3~5세"]},
    {"title":"불긋불긋 화성","url":"https://www.youtube.com/watch?v=EbgmT_F5wI4","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=765","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":97,"ages":["3~5세"]},
    {"title":"목성 만세","url":"https://www.youtube.com/watch?v=ywdpb_dXbtg","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=765","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":110,"ages":["3~5세"]},
    {"title":"빙글빙글 토성","url":"https://www.youtube.com/watch?v=bp914aTjVPM","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=765","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":66,"ages":["3~5세"]},
    {"title":"발라당 천왕성","url":"https://www.youtube.com/watch?v=EaE7p0uKrYo","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=765","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":69,"ages":["3~5세"]},
    {"title":"해왕성 뿜뿜","url":"https://www.youtube.com/watch?v=ZpoIv_JdqSs","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=765","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":82,"ages":["3~5세"]},
    {"title":"명왕성","url":"https://www.youtube.com/watch?v=thvJlqaQMqY","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=765","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":126,"ages":["3~5세"]},
    {"title":"이글이글 태양","url":"https://www.youtube.com/watch?v=ff6tK1u61CU","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=765","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":109,"ages":["3~5세"]},
    {"title":"환경미화원 · 직업동요","url":"https://www.youtube.com/watch?v=Y4C3SOwzByg","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=781","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":206,"ages":["24~36개월","3~5세"]},
    {"title":"네일 아티스트 · 직업동요","url":"https://www.youtube.com/watch?v=EZjVj2_7N3Y","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=781","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":235,"ages":["24~36개월","3~5세"]},
    {"title":"초등학교 선생님 · 직업동요","url":"https://www.youtube.com/watch?v=jk7vBR-PUE0","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=781","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":202,"ages":["24~36개월","3~5세"]},
    {"title":"가수 · 직업동요","url":"https://www.youtube.com/watch?v=9keAZ0bzC3Y","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=781","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":235,"ages":["24~36개월","3~5세"]},
    {"title":"축구 선수 · 직업동요","url":"https://www.youtube.com/watch?v=SCyi5tGmOAQ","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=781","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":257,"ages":["24~36개월","3~5세"]},
    {"title":"의사 · 직업동요","url":"https://www.youtube.com/watch?v=e4rAuTTtiEc","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=781","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":198,"ages":["24~36개월","3~5세"]},
    {"title":"응급 구조사 · 직업동요","url":"https://www.youtube.com/watch?v=PnB5Ee2toYY","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=781","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":217,"ages":["24~36개월","3~5세"]},
    {"title":"요리사 · 직업동요","url":"https://www.youtube.com/watch?v=uUcIfLQGg5Q","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=781","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":238,"ages":["24~36개월","3~5세"]},
    {"title":"미용사 · 직업동요","url":"https://www.youtube.com/watch?v=l3ro_wZr3Oo","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=781","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":195,"ages":["24~36개월","3~5세"]},
    {"title":"과학 수사대 · 직업동요","url":"https://www.youtube.com/watch?v=Ru38tJktirE","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=781","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":231,"ages":["24~36개월","3~5세"]},
    {"title":"경찰관 · 직업동요","url":"https://www.youtube.com/watch?v=USaRrtjLngA","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=781","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":173,"ages":["24~36개월","3~5세"]},
    {"title":"소방관 · 직업동요","url":"https://www.youtube.com/watch?v=WRx4tf81Jww","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=781","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":208,"ages":["24~36개월","3~5세"]}
  ],
  "동물·자연 알아보기": [
    {
      "title": "펭귄 댄스",
      "url": "https://www.youtube.com/watch?v=L1nHZNMN9gU",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=L1nHZNMN9gU",
      "durationSeconds": 126,
      "durationSource": "https://www.youtube.com/watch?v=L1nHZNMN9gU"
    },
    {
      "title": "랄랄라 동물요가",
      "url": "https://www.youtube.com/watch?v=Bb23vL6nOPE",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=Bb23vL6nOPE",
      "durationSeconds": 226,
      "durationSource": "https://www.youtube.com/watch?v=Bb23vL6nOPE"
    },
    {
      "title": "핑크퐁 율동 체조 교실 11곡 모음",
      "url": "https://www.youtube.com/watch?v=2SS2flwrLag",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=2SS2flwrLag",
      "durationSeconds": 962,
      "durationSource": "https://www.youtube.com/watch?v=2SS2flwrLag"
    },
    {
      "title": "티라노사우루스 율동 동요",
      "url": "https://www.youtube.com/watch?v=WGddHP9wTgs",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=WGddHP9wTgs",
      "durationSeconds": 123,
      "durationSource": "https://www.youtube.com/watch?v=WGddHP9wTgs"
    },
    {
      "title": "공룡과 숫자 놀이 해요",
      "url": "https://www.youtube.com/watch?v=byjdsnsOfHs",
      "durationSeconds": 226,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=byjdsnsOfHs"
    },
    {
      "title": "핑크퐁 꼬리가 어디갔지? 동물 꼬리 찾기",
      "url": "https://www.youtube.com/watch?v=WEzFNy-MD3Q",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=WEzFNy-MD3Q",
      "durationSeconds": 205,
      "durationSource": "https://www.youtube.com/watch?v=WEzFNy-MD3Q"
    },
    {
      "title": "꿀꿀 돼지의 꼬리 찾기 · 종이접기",
      "url": "https://www.youtube.com/watch?v=ZBAtZgSw5gM",
      "durationSeconds": 187,
      "durationSource": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=752",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=ZBAtZgSw5gM"
    },
    {
      "title": "꼬리 찾기",
      "url": "https://www.youtube.com/watch?v=U_DXjawVb4U",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=U_DXjawVb4U",
      "durationSeconds": 99,
      "durationSource": "https://www.youtube.com/watch?v=U_DXjawVb4U"
    },
    {
      "title": "곰 세 마리",
      "url": "https://www.youtube.com/watch?v=L6_y2KvGNts",
      "durationSeconds": 86,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=L6_y2KvGNts"
    },
    {
      "title": "동물의 왕 사자",
      "url": "https://www.youtube.com/watch?v=M2cgndHuG04",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=M2cgndHuG04",
      "durationSeconds": 77,
      "durationSource": "https://www.youtube.com/watch?v=M2cgndHuG04"
    },
    {
      "title": "동물의 왕 사자 · 핑크퐁 체조 교실",
      "url": "https://www.youtube.com/watch?v=4TSwX7J3zko",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=4TSwX7J3zko",
      "durationSeconds": 132,
      "durationSource": "https://www.youtube.com/watch?v=4TSwX7J3zko"
    },
    {
      "title": "알쏭달쏭 궁금해! 동물 몸의 비밀🔍",
      "url": "https://www.youtube.com/watch?v=GdrphqG9rHk",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPeXHiv7gjfu_I8SQk0Pzhw",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 365,
      "durationSource": "https://www.youtube.com/watch?v=GdrphqG9rHk"
    },
    {
      "title": "코알라는 하루에 몇 시간 잘까❓",
      "url": "https://www.youtube.com/watch?v=VmafpuKcW2o",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPeXHiv7gjfu_I8SQk0Pzhw",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 372,
      "durationSource": "https://www.youtube.com/watch?v=VmafpuKcW2o"
    },
    {
      "title": "북극곰 털은 원래 OO색이다⁉️",
      "url": "https://www.youtube.com/watch?v=XRh3N6LclTA",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPeXHiv7gjfu_I8SQk0Pzhw",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 385,
      "durationSource": "https://www.youtube.com/watch?v=XRh3N6LclTA"
    },
    {
      "title": "냠냠! 판다🐼는 하루에 대나무를 얼마나 먹을까❓| 동물 먹이의 비밀",
      "url": "https://www.youtube.com/watch?v=vfS357X0WF4",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPeXHiv7gjfu_I8SQk0Pzhw",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 375,
      "durationSource": "https://www.youtube.com/watch?v=vfS357X0WF4"
    },
    {
      "title": "빙글빙글 행성",
      "url": "https://www.youtube.com/watch?v=bTf6JXKWj38",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPeXHiv7gjfu_I8SQk0Pzhw",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 83,
      "durationSource": "https://www.youtube.com/watch?v=bTf6JXKWj38"
    },
    {
      "title": "뱅글뱅글 태양계",
      "url": "https://www.youtube.com/watch?v=chOkY9ieuFk",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPeXHiv7gjfu_I8SQk0Pzhw",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 108,
      "durationSource": "https://www.youtube.com/watch?v=chOkY9ieuFk"
    },
    {
      "title": "날아라 혜성",
      "url": "https://www.youtube.com/watch?v=-FJkXYiCy6g",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPeXHiv7gjfu_I8SQk0Pzhw",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 83,
      "durationSource": "https://www.youtube.com/watch?v=-FJkXYiCy6g"
    },
    {
      "title": "알록달록 별",
      "url": "https://www.youtube.com/watch?v=6qVNo9rdCcE",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPeXHiv7gjfu_I8SQk0Pzhw",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 118,
      "durationSource": "https://www.youtube.com/watch?v=6qVNo9rdCcE"
    },
    {
      "title": "이글이글 태양",
      "url": "https://www.youtube.com/watch?v=z-yQdfzmNC4",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPeXHiv7gjfu_I8SQk0Pzhw",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 108,
      "durationSource": "https://www.youtube.com/watch?v=z-yQdfzmNC4"
    },
    {
      "title": "훌라 훌라 토성",
      "url": "https://www.youtube.com/watch?v=IxP1mL5C5Cc",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPeXHiv7gjfu_I8SQk0Pzhw",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 80,
      "durationSource": "https://www.youtube.com/watch?v=IxP1mL5C5Cc"
    },
    {
      "title": "천하무적 목성",
      "url": "https://www.youtube.com/watch?v=Jpl5uZ9cxEE",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPeXHiv7gjfu_I8SQk0Pzhw",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 93,
      "durationSource": "https://www.youtube.com/watch?v=Jpl5uZ9cxEE"
    },
    {
      "title": "알쏭달쏭 화성",
      "url": "https://www.youtube.com/watch?v=0mVpFA8qROQ",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPeXHiv7gjfu_I8SQk0Pzhw",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 96,
      "durationSource": "https://www.youtube.com/watch?v=0mVpFA8qROQ"
    },
    {
      "title": "초록 지구🌎| 핑크퐁과 노래로 우주를 배워요",
      "url": "https://www.youtube.com/watch?v=OIfI3_3Nk08",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPeXHiv7gjfu_I8SQk0Pzhw",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 79,
      "durationSource": "https://www.youtube.com/watch?v=OIfI3_3Nk08"
    },
    {
      "title": "반짝반짝 금성",
      "url": "https://www.youtube.com/watch?v=2cvvEo_E8Sg",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPeXHiv7gjfu_I8SQk0Pzhw",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 93,
      "durationSource": "https://www.youtube.com/watch?v=2cvvEo_E8Sg"
    },
    {
      "title": "꼬꼬마 수성",
      "url": "https://www.youtube.com/watch?v=qQZo2ZjNMdI",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPeXHiv7gjfu_I8SQk0Pzhw",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 86,
      "durationSource": "https://www.youtube.com/watch?v=qQZo2ZjNMdI"
    },
    {
      "title": "놀러오세요 지구 마을",
      "url": "https://www.youtube.com/watch?v=6BPC4TQoO6Y",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPeXHiv7gjfu_I8SQk0Pzhw",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 107,
      "durationSource": "https://www.youtube.com/watch?v=6BPC4TQoO6Y"
    },
    {
      "title": "[지구의 날🌎] 여러 동물들이 살고 있는 자연을 탐구해봐요🔎ㅣ유아 인지 학습 게임ㅣ핑크퐁 동물친구들",
      "url": "https://www.youtube.com/watch?v=X2vgc1DzAVg",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPeXHiv7gjfu_I8SQk0Pzhw",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 60,
      "durationSource": "https://www.youtube.com/watch?v=X2vgc1DzAVg"
    },
    {
      "title": "꿀벌들이 사라졌대❗🐝",
      "url": "https://www.youtube.com/watch?v=e2dyIJnnKyM",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPeXHiv7gjfu_I8SQk0Pzhw",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 176,
      "durationSource": "https://www.youtube.com/watch?v=e2dyIJnnKyM"
    },
    {
      "title": "무당벌레가 물에 빠졌어요!🐞",
      "url": "https://www.youtube.com/watch?v=DsBMWfyWxRU",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLiQujxowuLQfRFn3k_Juj4FVDUZ3PQLYH",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 264,
      "durationSource": "https://www.youtube.com/watch?v=DsBMWfyWxRU"
    },
    {
      "title": "비 오는 날의 개미를 구출하자",
      "url": "https://www.youtube.com/watch?v=rND0_cOlp9Q",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLiQujxowuLQfRFn3k_Juj4FVDUZ3PQLYH",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 261,
      "durationSource": "https://www.youtube.com/watch?v=rND0_cOlp9Q"
    },
    {
      "title": "사슴벌레의 뿔이 끼였어!",
      "url": "https://www.youtube.com/watch?v=Z9I_O8Ts364",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLiQujxowuLQfRFn3k_Juj4FVDUZ3PQLYH",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 303,
      "durationSource": "https://www.youtube.com/watch?v=Z9I_O8Ts364"
    },
    {
      "title": "벌을 도와줘!🐝",
      "url": "https://www.youtube.com/watch?v=L8j5YBb-Jq4",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLiQujxowuLQfRFn3k_Juj4FVDUZ3PQLYH",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 249,
      "durationSource": "https://www.youtube.com/watch?v=L8j5YBb-Jq4"
    },
    {
      "title": "거미줄에 걸린 나비를 구하자!🦋",
      "url": "https://www.youtube.com/watch?v=M-WIVhYn05g",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLiQujxowuLQfRFn3k_Juj4FVDUZ3PQLYH",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 239,
      "durationSource": "https://www.youtube.com/watch?v=M-WIVhYn05g"
    },
    {"title":"길쭉길쭉 기린","url":"https://www.youtube.com/watch?v=cvgYJBsSyys","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=757","publisher":"핑크퐁 (인기 동요・동화)","durationSeconds":87,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"티라노사우루스 렉스","url":"https://www.youtube.com/watch?v=zxNy2vkWDYM","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=763","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":80,"ages":["24~36개월","3~5세"]},
    {"title":"개구리송","url":"https://www.youtube.com/watch?v=W2-2WIr57cE","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=768","publisher":"린이키즈","durationSeconds":34,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"상어송","url":"https://www.youtube.com/watch?v=omWcOyXOyMg","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=736","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":93,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"동물원에 왔어요","url":"https://www.youtube.com/watch?v=8MECfVwx7wI","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=719","publisher":"Super JoJo-인기동요","durationSeconds":207,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"공룡 아기상어","url":"https://www.youtube.com/watch?v=dG0ZSAf4eRg","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=753","publisher":"핑크퐁","durationSeconds":117,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"코코몽: 눈이 왜 내릴까?","url":"https://www.youtube.com/watch?v=S3BvBqLI95U","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=773","publisher":"코코몽","durationSeconds":112,"ages":["24~36개월","3~5세"]},
    {"title":"쿵쿵 코끼리","url":"https://www.youtube.com/watch?v=cEZasQNLlOk","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=757","publisher":"핑크퐁 (인기 동요・동화)","durationSeconds":87,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"우리는 뿔 공룡","url":"https://www.youtube.com/watch?v=aYGuFcj1K28","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=763","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":79,"ages":["24~36개월","3~5세"]},
    {"title":"올챙이와 개구리","url":"https://www.youtube.com/watch?v=MYa2IYCP8F0","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=768","publisher":"린이키즈","durationSeconds":82,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"쥐가 백마리송","url":"https://www.youtube.com/watch?v=Z3nqVu3jjrs","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=736","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":157,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"공룡 사파리 율동체조 모음","url":"https://www.youtube.com/watch?v=ma_ReV3I0Vk","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=751","publisher":"핑크퐁","durationSeconds":488,"ages":["3~5세"]},
    {"title":"귀여운 코알라","url":"https://www.youtube.com/watch?v=6676TPfinzE","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=757","publisher":"핑크퐁 (인기 동요・동화)","durationSeconds":104,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"공룡들의 저녁식사","url":"https://www.youtube.com/watch?v=WeGW7M5YHIE","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=763","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":90,"ages":["24~36개월","3~5세"]},
    {"title":"하마와 기린","url":"https://www.youtube.com/watch?v=OulonKWpqP4","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=768","publisher":"린이키즈","durationSeconds":58,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"사자송","url":"https://www.youtube.com/watch?v=3o-zXaqITrU","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=736","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":85,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"바다 동물 율동체조 모음","url":"https://www.youtube.com/watch?v=ZhXn1MPCFuY","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=751","publisher":"핑크퐁","durationSeconds":538,"ages":["3~5세"]},
    {"title":"껑충껑충 캥거루","url":"https://www.youtube.com/watch?v=Mw9QXfCEkMs","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=757","publisher":"핑크퐁 (인기 동요・동화)","durationSeconds":98,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"공룡 화석","url":"https://www.youtube.com/watch?v=klWpSp-oaCA","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=763","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":69,"ages":["24~36개월","3~5세"]},
    {"title":"아기 염소","url":"https://www.youtube.com/watch?v=oAS-yebIdRc","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=768","publisher":"린이키즈","durationSeconds":50,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"악어송","url":"https://www.youtube.com/watch?v=DWjDGoXRZCo","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=736","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":94,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"겁쟁이 아기 티라노","url":"https://www.youtube.com/watch?v=fMuKxECvMyc","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=756","publisher":"핑크퐁","durationSeconds":375,"ages":["3~5세"]},
    {"title":"뾰족 코뿔소","url":"https://www.youtube.com/watch?v=57zrvzsrXWQ","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=757","publisher":"핑크퐁 (인기 동요・동화)","durationSeconds":88,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"난 공룡이 아냐","url":"https://www.youtube.com/watch?v=6sceLuR1-_4","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=763","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":94,"ages":["24~36개월","3~5세"]},
    {"title":"개미 심부름","url":"https://www.youtube.com/watch?v=jjWkmCcDb_U","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=768","publisher":"린이키즈","durationSeconds":56,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"원숭이송","url":"https://www.youtube.com/watch?v=-PJmeJw53OE","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=736","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":85,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"트리케라톱스의 뿔은 정말 멋져","url":"https://www.youtube.com/watch?v=TMxzBdyafS4","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=756","publisher":"핑크퐁","durationSeconds":322,"ages":["3~5세"]},
    {"title":"붐붐 고릴라","url":"https://www.youtube.com/watch?v=uzW9KoiJR7U","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=757","publisher":"핑크퐁 (인기 동요・동화)","durationSeconds":79,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"손가락 공룡 인형놀이","url":"https://www.youtube.com/watch?v=vYlf2MXtlj4","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=763","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":158,"ages":["24~36개월","3~5세"]},
    {"title":"악어 떼","url":"https://www.youtube.com/watch?v=Phe-lL4iylU","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=768","publisher":"린이키즈","durationSeconds":50,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"돼지송","url":"https://www.youtube.com/watch?v=baCi3zVFewM","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=736","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":64,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"얼룩말 마수리","url":"https://www.youtube.com/watch?v=nqWLlkPIpEE","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=757","publisher":"핑크퐁 (인기 동요・동화)","durationSeconds":85,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"바닷속 친구들","url":"https://www.youtube.com/watch?v=ISw_8AXPQjY","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=763","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":102,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"펭귄댄스송","url":"https://www.youtube.com/watch?v=4FFgCl_g_ZM","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=736","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":93,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"바닷속 마을","url":"https://www.youtube.com/watch?v=r5ZVoEfEk9I","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=763","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":103,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"코끼리송","url":"https://www.youtube.com/watch?v=UwO-bSoJxNM","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=736","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":90,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"신기한 바다 삼총사","url":"https://www.youtube.com/watch?v=ptZHFZb9gdQ","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=763","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":95,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"허물벗는 메뚜기","url":"https://www.youtube.com/watch?v=aD7pj8xnj4w","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=739","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":387,"ages":["3~5세"]},
    {"title":"심해 친구들","url":"https://www.youtube.com/watch?v=-3Q7WXine2Y","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=763","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":87,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"여왕개미가 나타났어","url":"https://www.youtube.com/watch?v=uOcLnHfzXVU","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=739","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":254,"ages":["3~5세"]},
    {"title":"아기 상어가 노래해","url":"https://www.youtube.com/watch?v=zSynGdNitno","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=763","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":118,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"땅 속을 빠져나오다 (나비)","url":"https://www.youtube.com/watch?v=4rL4Ux8Qmqg","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=739","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":377,"ages":["3~5세"]},
    {"title":"아기상어","url":"https://www.youtube.com/watch?v=ohs5RNBGLlI","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=763","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":104,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"등불을 밝혀라! (반딧불이)","url":"https://www.youtube.com/watch?v=I2zi2BgFd0o","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=739","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":247,"ages":["3~5세"]},
    {"title":"상어 총출동","url":"https://www.youtube.com/watch?v=LQy6gAogliE","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=763","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":102,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"거미줄을 탈출해","url":"https://www.youtube.com/watch?v=q7HA9dNvmFI","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=739","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":339,"ages":["3~5세"]},
    {"title":"고래송","url":"https://www.youtube.com/watch?v=a5TbJH-Uf68","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=763","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":93,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"앗, 고래도 배꼽이 있다고?","url":"https://www.youtube.com/watch?v=0VyxkOZT-Co","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=739","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":345,"ages":["3~5세"]},
    {"title":"알록달록 산호 마을","url":"https://www.youtube.com/watch?v=ADsqnnJmTIY","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=763","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":96,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"씨 이야기 (식물의 번식)","url":"https://www.youtube.com/watch?v=2r5VkbYJJcU","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=739","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":231,"ages":["3~5세"]},
    {"title":"해파리송","url":"https://www.youtube.com/watch?v=NqA0X0gfbQw","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=763","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":103,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"낙타는 어떻게 사막에서 살까?","url":"https://www.youtube.com/watch?v=tiS2GdIhatY","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=739","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":327,"ages":["3~5세"]},
    {"title":"누구의 알일까","url":"https://www.youtube.com/watch?v=JhZRQBT20TM","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=763","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":109,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"동물을 사랑하는 알랑이 (상)","url":"https://www.youtube.com/watch?v=Cy3kCdKK_CU","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=738","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":327,"ages":["3~5세"]},
    {"title":"동물원에 가면","url":"https://www.youtube.com/watch?v=1yr-XKO6alo","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=763","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":90,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"동물을 사랑하는 알랑이 (하)","url":"https://www.youtube.com/watch?v=4MYj_GZZHRY","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=738","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":337,"ages":["3~5세"]},
    {"title":"아프리카 콩가","url":"https://www.youtube.com/watch?v=B4_-Oz8yWHM","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=763","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":73,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"사막이 난 좋아","url":"https://www.youtube.com/watch?v=s8tqW2_GIsw","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=763","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":96,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"내 뿔이 최고야","url":"https://www.youtube.com/watch?v=ZGchRHe21iw","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=763","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":97,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"밤이 좋은 동물들","url":"https://www.youtube.com/watch?v=SWj4zKED2-o","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=763","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":156,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"동물 무늬 패션쇼","url":"https://www.youtube.com/watch?v=7xYdpaKsYfI","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=763","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":106,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"서로 돕는 친구들","url":"https://www.youtube.com/watch?v=bZqem9pill0","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=763","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":89,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"내 동물 친구","url":"https://www.youtube.com/watch?v=ZpUBfLSFks8","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=763","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":280,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"몽키 바나나","url":"https://www.youtube.com/watch?v=Nm319lIT7dQ","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=763","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":128,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"모기송","url":"https://www.youtube.com/watch?v=wn3c0nhJKk8","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=763","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":159,"ages":["24~36개월","3~5세"]},
    {"title":"꼬리 꼬리 내 꼬리","url":"https://www.youtube.com/watch?v=U7lZQQP8GpE","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=763","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":162,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"동물들의 응가송","url":"https://www.youtube.com/watch?v=VAwmk2UYZto","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=763","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":176,"ages":["24~36개월","3~5세"]},
    {"title":"동물 세계신기록 1","url":"https://www.youtube.com/watch?v=toIgNUjo4cc","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=763","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":81,"ages":["24~36개월","3~5세"]},
    {"title":"동물 세계신기록 2","url":"https://www.youtube.com/watch?v=0qm7PWC8B2E","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=763","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":130,"ages":["24~36개월","3~5세"]},
    {"title":"동물 음악대","url":"https://www.youtube.com/watch?v=ufYXV0-FjoQ","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=763","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":237,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"강아지 vs 고양이 누가 더 귀엽지?","url":"https://www.youtube.com/watch?v=TnYVVoTO2Bw","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=763","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":217,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"코끼리 vs 코뿔소 누가 더 많이 먹을까?","url":"https://www.youtube.com/watch?v=sI8heUfGcXk","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=763","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":236,"ages":["24~36개월","3~5세"]},
    {"title":"동물 활동가 · 직업동요","url":"https://www.youtube.com/watch?v=EGrVMNltLKw","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=781","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":211,"ages":["24~36개월","3~5세"]},
    {"title":"하마와 기린","url":"https://www.youtube.com/watch?v=Z9madFZzNlk","language":"ko","durationSeconds":79,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=783","publisher":"톰토미","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=783"},
    {"title":"올챙이와 개구리","url":"https://www.youtube.com/watch?v=Dya9oK7AY0E","language":"ko","durationSeconds":92,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=783","publisher":"톰토미","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=783"},
    {"title":"아기오리 댄스","url":"https://www.youtube.com/watch?v=anUgenrbxwg","language":"ko","durationSeconds":101,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=783","publisher":"톰토미","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=783"},
    {"title":"코끼리 아저씨","url":"https://www.youtube.com/watch?v=YmUmlQdNRZ4","language":"ko","durationSeconds":92,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=783","publisher":"톰토미","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=783"},
    {"title":"자연관찰: 잠자리","url":"https://www.youtube.com/watch?v=vDu_cErzJDY","language":"ko","durationSeconds":229,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=818","publisher":"규리앤프렌즈 (튼튼영어)","ages":["3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=818"},
    {"title":"자연관찰: 나비","url":"https://www.youtube.com/watch?v=oILoZpqsAJc","language":"ko","durationSeconds":175,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=818","publisher":"규리앤프렌즈 (튼튼영어)","ages":["3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=818"},
    {"title":"자연관찰: 벌이 춤을 추는 이유","url":"https://www.youtube.com/watch?v=IZ2N2f7nEIY","language":"ko","durationSeconds":121,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=818","publisher":"규리앤프렌즈 (튼튼영어)","ages":["3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=818"},
    {"title":"자연관찰: 장수풍뎅이","url":"https://www.youtube.com/watch?v=vzVhNGtTPNY","language":"ko","durationSeconds":241,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=818","publisher":"규리앤프렌즈 (튼튼영어)","ages":["3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=818"},
    {"title":"자연관찰: 사슴벌레","url":"https://www.youtube.com/watch?v=rzYJYx9RbBg","language":"ko","durationSeconds":233,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=818","publisher":"규리앤프렌즈 (튼튼영어)","ages":["3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=818"},
    {"title":"자연관찰: 매미","url":"https://www.youtube.com/watch?v=wCRl8ofc5GE","language":"ko","durationSeconds":204,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=818","publisher":"규리앤프렌즈 (튼튼영어)","ages":["3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=818"},
    {"title":"자연관찰: 무당벌레","url":"https://www.youtube.com/watch?v=zcXmncNna_Y","language":"ko","durationSeconds":185,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=818","publisher":"규리앤프렌즈 (튼튼영어)","ages":["3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=818"},
    {"title":"자연관찰: 귀뚜라미","url":"https://www.youtube.com/watch?v=rmtz8cQF_nU","language":"ko","durationSeconds":205,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=818","publisher":"규리앤프렌즈 (튼튼영어)","ages":["3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=818"},
    {"title":"자연관찰: 소금쟁이","url":"https://www.youtube.com/watch?v=Fdj2hDBqYM8","language":"ko","durationSeconds":256,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=818","publisher":"규리앤프렌즈 (튼튼영어)","ages":["3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=818"},
    {"title":"자연관찰: 달팽이","url":"https://www.youtube.com/watch?v=VA-X3yALVQg","language":"ko","durationSeconds":305,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=818","publisher":"규리앤프렌즈 (튼튼영어)","ages":["3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=818"},
    {"title":"자연관찰: 개미","url":"https://www.youtube.com/watch?v=GjpqeydrQsw","language":"ko","durationSeconds":148,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=818","publisher":"규리앤프렌즈 (튼튼영어)","ages":["3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=818"},
    {"title":"자연관찰: 모기","url":"https://www.youtube.com/watch?v=4G_mrmeHAO0","language":"ko","durationSeconds":221,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=818","publisher":"규리앤프렌즈 (튼튼영어)","ages":["3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=818"},
    {"title":"벌레 먹는 식물","url":"https://www.youtube.com/watch?v=RI3vMjFZq_g","language":"ko","durationSeconds":124,"source":"https://www.youtube.com/@hogi_korean","publisher":"호기·핑크퐁","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@hogi_korean"}
  ],
  "자동차·기차·탈것 알아보기": [
    {
      "title": "요이요이 경찰차 체조",
      "url": "https://www.youtube.com/watch?v=VfCCDfQKYyg",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=VfCCDfQKYyg",
      "durationSeconds": 95,
      "durationSource": "https://www.youtube.com/watch?v=VfCCDfQKYyg"
    },
    {
      "title": "경찰차 · 요이요이 경찰차 출동",
      "url": "https://www.youtube.com/watch?v=pOiX3U0Vp-s",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=pOiX3U0Vp-s",
      "durationSeconds": 88,
      "durationSource": "https://www.youtube.com/watch?v=pOiX3U0Vp-s"
    },
    {
      "title": "소방차 인기 동요·게임·동화 모음",
      "url": "https://www.youtube.com/watch?v=VtOTs3rBYxU",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=VtOTs3rBYxU",
      "durationSeconds": 1108,
      "durationSource": "https://www.youtube.com/watch?v=VtOTs3rBYxU"
    },
    {
      "title": "슈퍼 구조대 · 그림자 극장",
      "url": "https://www.youtube.com/watch?v=hIkrMfLR_ys",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=hIkrMfLR_ys",
      "durationSeconds": 165,
      "durationSource": "https://www.youtube.com/watch?v=hIkrMfLR_ys"
    },
    {
      "title": "트럭 | 핑크퐁 자동차 동요",
      "url": "https://www.youtube.com/watch?v=SaEYSBF5axM",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=SaEYSBF5axM",
      "durationSeconds": 101,
      "durationSource": "https://www.youtube.com/watch?v=SaEYSBF5axM"
    },
    {
      "title": "운전송 | 핑크퐁 자동차 동요",
      "url": "https://www.youtube.com/watch?v=WZfyoqLdZXA",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=WZfyoqLdZXA",
      "durationSeconds": 79,
      "durationSource": "https://www.youtube.com/watch?v=WZfyoqLdZXA"
    },
    {
      "title": "불도저 | 핑크퐁 자동차 동요",
      "url": "https://www.youtube.com/watch?v=RxafXAKeJVg",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=RxafXAKeJVg",
      "durationSeconds": 96,
      "durationSource": "https://www.youtube.com/watch?v=RxafXAKeJVg"
    },
    {
      "title": "소방차 | 핑크퐁 자동차 동요",
      "url": "https://www.youtube.com/watch?v=JnxwbY07jmY",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=JnxwbY07jmY",
      "durationSeconds": 91,
      "durationSource": "https://www.youtube.com/watch?v=JnxwbY07jmY"
    },
    {
      "title": "기차 | 핑크퐁 자동차 동요",
      "url": "https://www.youtube.com/watch?v=ya_B_G4QKAY",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=ya_B_G4QKAY",
      "durationSeconds": 83,
      "durationSource": "https://www.youtube.com/watch?v=ya_B_G4QKAY"
    },
    {
      "title": "핑크퐁 로켓송",
      "url": "https://www.youtube.com/watch?v=ANnA7BaA6GY",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPeXHiv7gjfu_I8SQk0Pzhw",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 95,
      "durationSource": "https://www.youtube.com/watch?v=ANnA7BaA6GY"
    },
    {
      "title": "우린 중장비 삼총사!",
      "url": "https://www.youtube.com/watch?v=YGmqMN7Ab4o",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYOP1YWxrlvoYq-URyQiNgry",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 193,
      "durationSource": "https://www.youtube.com/watch?v=YGmqMN7Ab4o"
    },
    {
      "title": "칙칙폭폭! 기차가 고장났어요!",
      "url": "https://www.youtube.com/watch?v=n4X4K7E41JE",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYOP1YWxrlvoYq-URyQiNgry",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 509,
      "durationSource": "https://www.youtube.com/watch?v=n4X4K7E41JE"
    },
    {"title":"간다 간다","url":"https://www.youtube.com/watch?v=2Jiw4ayFwZY","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=768","publisher":"린이키즈","durationSeconds":57,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"경찰차송","url":"https://www.youtube.com/watch?v=qM_9EatnY_0","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=736","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":113,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"자동차 정비공 · 직업동요","url":"https://www.youtube.com/watch?v=NnigSTgNYJ8","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=781","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":199,"ages":["24~36개월","3~5세"]},
    {"title":"경주차 달려요!","url":"https://www.youtube.com/watch?v=lpIDRO2rVYo","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=748","publisher":"베이비버스","durationSeconds":318,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"자동차 동요 체조 모음","url":"https://www.youtube.com/watch?v=Ev7K60ybXKM","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=751","publisher":"핑크퐁","durationSeconds":472,"ages":["3~5세"]},
    {"title":"코코몽의 자동차놀이","url":"https://www.youtube.com/watch?v=9fiYRn6e5cA","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=773","publisher":"코코몽","durationSeconds":441,"ages":["24~36개월","3~5세"]},
    {"title":"소방차송","url":"https://www.youtube.com/watch?v=RiWs08CiXPU","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=736","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":92,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"조종사와 승무원 · 직업동요","url":"https://www.youtube.com/watch?v=73o0nUtDQzE","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=781","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":268,"ages":["24~36개월","3~5세"]},
    {"title":"코코몽 정비자동차","url":"https://www.youtube.com/watch?v=Ym2fBzT_LIk","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=773","publisher":"코코몽","durationSeconds":94,"ages":["24~36개월","3~5세"]},
    {"title":"포클레인송","url":"https://www.youtube.com/watch?v=V43vLv1kfeA","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=736","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":116,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"버스송","url":"https://www.youtube.com/watch?v=8T-sQ_9Kq30","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=736","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":92,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"기차송","url":"https://www.youtube.com/watch?v=SmnRI-8M13c","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=736","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":134,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"비행기송","url":"https://www.youtube.com/watch?v=vHuvVFu9U_o","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=736","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":127,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"자전거송","url":"https://www.youtube.com/watch?v=H4S8dK5gQiw","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=736","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":78,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"구급차송","url":"https://www.youtube.com/watch?v=-m94ycuVT74","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=736","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":93,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"버스 바퀴가 빙글빙글","url":"https://www.youtube.com/watch?v=bNL1pit9EoI","language":"ko","durationSeconds":87,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=783","publisher":"톰토미","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=783"},
    {"title":"칙칙폭폭 기차여행","url":"https://www.youtube.com/watch?v=6Xugr77L0io","language":"ko","durationSeconds":92,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=783","publisher":"톰토미","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=783"},
    {"title":"떴다 떴다 비행기","url":"https://www.youtube.com/watch?v=t3mDaNkY3gc","language":"ko","durationSeconds":60,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=783","publisher":"톰토미","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=783"},
    {"title":"톰토미 경찰차","url":"https://www.youtube.com/watch?v=0XMbk5owkC4","language":"ko","durationSeconds":118,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=783","publisher":"톰토미","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=783"},
    {"title":"톰토미 소방차","url":"https://www.youtube.com/watch?v=sr0J55b_Exo","language":"ko","durationSeconds":89,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=783","publisher":"톰토미","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=783"},
    {"title":"베이비버스 부릉부릉 버스송","url":"https://www.youtube.com/watch?v=ZJAGbaiQOwo","language":"ko","durationSeconds":196,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=835","publisher":"베이비버스","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=835"},
    {"title":"칙칙폭폭 색깔 기차","url":"https://www.youtube.com/watch?v=fu1bwFGiqyI","language":"ko","durationSeconds":152,"source":"https://www.youtube.com/@hogi_korean","publisher":"호기·핑크퐁","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@hogi_korean"}
  ],
  "음악·리듬·율동": [
    {
      "title": "펭귄 댄스",
      "url": "https://www.youtube.com/watch?v=L1nHZNMN9gU",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=L1nHZNMN9gU",
      "durationSeconds": 126,
      "durationSource": "https://www.youtube.com/watch?v=L1nHZNMN9gU"
    },
    {
      "title": "랄랄라 동물요가",
      "url": "https://www.youtube.com/watch?v=Bb23vL6nOPE",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=Bb23vL6nOPE",
      "durationSeconds": 226,
      "durationSource": "https://www.youtube.com/watch?v=Bb23vL6nOPE"
    },
    {
      "title": "핑크퐁 율동 체조 교실 11곡 모음",
      "url": "https://www.youtube.com/watch?v=2SS2flwrLag",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=2SS2flwrLag",
      "durationSeconds": 962,
      "durationSource": "https://www.youtube.com/watch?v=2SS2flwrLag"
    },
    {
      "title": "티라노사우루스 율동 동요",
      "url": "https://www.youtube.com/watch?v=WGddHP9wTgs",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=WGddHP9wTgs",
      "durationSeconds": 123,
      "durationSource": "https://www.youtube.com/watch?v=WGddHP9wTgs"
    },
    {
      "title": "요이요이 경찰차 체조",
      "url": "https://www.youtube.com/watch?v=VfCCDfQKYyg",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=VfCCDfQKYyg",
      "durationSeconds": 95,
      "durationSource": "https://www.youtube.com/watch?v=VfCCDfQKYyg"
    },
    {
      "title": "곰 세 마리",
      "url": "https://www.youtube.com/watch?v=L6_y2KvGNts",
      "durationSeconds": 86,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=L6_y2KvGNts"
    },
    {
      "title": "머리 어깨 무릎 발 · 한글 단어 놀이",
      "url": "https://www.youtube.com/watch?v=i_xeXXEd5R4",
      "durationSeconds": 83,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=i_xeXXEd5R4"
    },
    {
      "title": "머리 어깨 무릎 발! · 호기와 노래해요",
      "url": "https://www.youtube.com/watch?v=5fP1lCU_mwY",
      "durationSeconds": 193,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=5fP1lCU_mwY"
    },
    {
      "title": "동물의 왕 사자 · 핑크퐁 체조 교실",
      "url": "https://www.youtube.com/watch?v=4TSwX7J3zko",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=4TSwX7J3zko",
      "durationSeconds": 132,
      "durationSource": "https://www.youtube.com/watch?v=4TSwX7J3zko"
    },
    {
      "title": "주먹 쥐고 · 율동동요",
      "url": "https://www.youtube.com/watch?v=WIkZRmn2e5s",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=WIkZRmn2e5s",
      "durationSeconds": 104,
      "durationSource": "https://www.youtube.com/watch?v=WIkZRmn2e5s"
    },
    {
      "title": "하쿠나 마타타 율동 | 핑크퐁 체조 교실",
      "url": "https://www.youtube.com/watch?v=wwIkwVQPxLg",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=wwIkwVQPxLg",
      "durationSeconds": 185,
      "durationSource": "https://www.youtube.com/watch?v=wwIkwVQPxLg"
    },
    {
      "title": "태권 파워 체조",
      "url": "https://www.youtube.com/watch?v=y291Inw4U6Q",
      "language": "ko",
      "source": "https://g-iedu.jge.go.kr/home/board/91?act=read&page=21&write_id=6736",
      "durationSeconds": 282,
      "durationSource": "https://www.youtube.com/watch?v=y291Inw4U6Q"
    },
    {
      "title": "붐칙붐칙 댄싱 로봇",
      "url": "https://www.youtube.com/watch?v=XpOZAybC3EY",
      "language": "ko",
      "source": "https://g-iedu.jge.go.kr/home/board/91?act=read&page=21&write_id=6736",
      "durationSeconds": 187,
      "durationSource": "https://www.youtube.com/watch?v=XpOZAybC3EY"
    },
    {
      "title": "바리밥밥 바디송",
      "url": "https://www.youtube.com/watch?v=w6bUAkHOzb4",
      "language": "ko",
      "source": "https://g-iedu.jge.go.kr/home/board/91?act=read&page=21&write_id=6736",
      "durationSeconds": 70,
      "durationSource": "https://www.youtube.com/watch?v=w6bUAkHOzb4"
    },
    {
      "title": "팅팅탱탱 리듬파티",
      "url": "https://www.youtube.com/watch?v=CjlN839x0uc",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPeXHiv7gjfu_I8SQk0Pzhw",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 92,
      "durationSource": "https://www.youtube.com/watch?v=CjlN839x0uc"
    },
    {
      "title": "Go Go! 튼튼쌤과 아기상어 리믹스 체조",
      "url": "https://www.youtube.com/watch?v=PrdvjFwhqOQ",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYOP1YWxrlvoYq-URyQiNgry",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 100,
      "durationSource": "https://www.youtube.com/watch?v=PrdvjFwhqOQ"
    },
    {
      "title": "튼튼쌤 호이와 둥글게 둥글게~👏",
      "url": "https://www.youtube.com/watch?v=F0lYrTJ9HyU",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYOP1YWxrlvoYq-URyQiNgry",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 144,
      "durationSource": "https://www.youtube.com/watch?v=F0lYrTJ9HyU"
    },
    {
      "title": "더 빠르게! 둥글게 둥글게",
      "url": "https://www.youtube.com/watch?v=L21Yd-dYM1s",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYOP1YWxrlvoYq-URyQiNgry",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 97,
      "durationSource": "https://www.youtube.com/watch?v=L21Yd-dYM1s"
    },
    {
      "title": "[키즈 발레] 바나나차차 발레 체조",
      "url": "https://www.youtube.com/watch?v=TDW04ce3SGw",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLawdY97HdndR6ebu9vcT6urAGdCOAlBVS",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 300,
      "durationSource": "https://www.youtube.com/watch?v=TDW04ce3SGw"
    },
    {
      "title": "뽀로로 손가락놀이",
      "url": "https://www.youtube.com/watch?v=Y-w5voqxuYI",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLawdY97HdndSvKzUpvIXhgcHGH-2X-ikJ",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 258,
      "durationSource": "https://www.youtube.com/watch?v=Y-w5voqxuYI"
    },
    {"title":"코끼리와 거미줄","url":"https://www.youtube.com/watch?v=gOX9OG6bUzQ","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=768","publisher":"린이키즈","durationSeconds":94,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"그러면 안돼","url":"https://www.youtube.com/watch?v=hczfFQoVfU8","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=736","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":71,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"스스로 척척척","url":"https://www.youtube.com/watch?v=tJd4UloT-78","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=784","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":104,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"런던다리가 무너져요","url":"https://www.youtube.com/watch?v=OaUR8p9UCMc","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=721","publisher":"Super JoJo-인기동요","durationSeconds":162,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"아기상어 체조","url":"https://www.youtube.com/watch?v=K2fkCcjzBrQ","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=753","publisher":"핑크퐁","durationSeconds":116,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"코코몽의 악기놀이","url":"https://www.youtube.com/watch?v=MF6kEDy2dJg","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=773","publisher":"코코몽","durationSeconds":273,"ages":["24~36개월","3~5세"]},
    {"title":"거미가 줄을 타고 올라갑니다","url":"https://www.youtube.com/watch?v=VP6zMiZsPTU","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=768","publisher":"린이키즈","durationSeconds":51,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"수박파티","url":"https://www.youtube.com/watch?v=qAwxfY7rL4U","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=736","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":232,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"죠죠 생일축하송","url":"https://www.youtube.com/watch?v=qvTbagVVW80","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=721","publisher":"Super JoJo-인기동요","durationSeconds":160,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"아카펠라 버전 아기상어","url":"https://www.youtube.com/watch?v=PrBLhw20Xcg","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=753","publisher":"핑크퐁","durationSeconds":111,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"코코몽의 데굴데굴 댄스","url":"https://www.youtube.com/watch?v=4tVjDsqTn70","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=773","publisher":"코코몽","durationSeconds":73,"ages":["24~36개월","3~5세"]},
    {"title":"새들의 결혼식","url":"https://www.youtube.com/watch?v=2JHG7wlaKQA","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=768","publisher":"린이키즈","durationSeconds":49,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"아름다운 세상","url":"https://www.youtube.com/watch?v=JlFJiEYkn5Q","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=736","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":371,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"산타할아버지","url":"https://www.youtube.com/watch?v=VmJmtMR7iPU","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=721","publisher":"Super JoJo-인기동요","durationSeconds":145,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"아기상어 딸꾹질","url":"https://www.youtube.com/watch?v=VOARxUWp-0U","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=753","publisher":"핑크퐁","durationSeconds":92,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"산중호걸","url":"https://www.youtube.com/watch?v=dSgi9cqY4a4","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=768","publisher":"린이키즈","durationSeconds":63,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"곰세마리","url":"https://www.youtube.com/watch?v=zj3yBXTu5Rc","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=736","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":49,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"춤추는 프리도","url":"https://www.youtube.com/watch?v=iLAb6EQeoXM","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=754","publisher":"핑크퐁","durationSeconds":707,"ages":["3~5세"]},
    {"title":"숲 속 작은 집","url":"https://www.youtube.com/watch?v=4wxoXH_yB-Y","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=768","publisher":"린이키즈","durationSeconds":81,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"병원놀이","url":"https://www.youtube.com/watch?v=HGg4Dtp7j8g","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=736","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":78,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"귀여운 꼬마","url":"https://www.youtube.com/watch?v=3YaXIubrRTk","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=768","publisher":"린이키즈","durationSeconds":83,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"멋쟁이 토마토","url":"https://www.youtube.com/watch?v=qyB4z0OWgo4","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=736","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":194,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"코끼리와 거미줄","url":"https://www.youtube.com/watch?v=MSfgocu4tlA","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=736","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":86,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"핑크퐁 니니모 크리스마스 캐럴","url":"https://www.youtube.com/watch?v=E18quNLJLlM","language":"ko","source":"https://www.pinkfong.com/ko/watch","publisher":"핑크퐁","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":207,"durationSource":"https://www.youtube.com/watch?v=E18quNLJLlM"},
    {"title":"베베핀 댄스타임","url":"https://www.youtube.com/watch?v=_56zs_anuOw","language":"ko","source":"https://www.pinkfong.com/ko/watch","publisher":"베베핀","ages":["12~24개월","24~36개월","3~5세"],"durationSeconds":89,"durationSource":"https://www.youtube.com/watch?v=_56zs_anuOw"},
    {"title":"모양 따라 춤춰요","url":"https://www.youtube.com/watch?v=9AxZ1T4iXsA","language":"ko","durationSeconds":174,"source":"https://www.youtube.com/@hogi_korean","publisher":"호기·핑크퐁","ages":["24~36개월","3~5세"],"durationSource":"https://www.youtube.com/@hogi_korean"}
  ],
  "소근육·대근육 놀이 따라하기": [
    {
      "title": "펭귄 댄스",
      "url": "https://www.youtube.com/watch?v=L1nHZNMN9gU",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=L1nHZNMN9gU",
      "durationSeconds": 126,
      "durationSource": "https://www.youtube.com/watch?v=L1nHZNMN9gU"
    },
    {
      "title": "랄랄라 동물요가",
      "url": "https://www.youtube.com/watch?v=Bb23vL6nOPE",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=Bb23vL6nOPE",
      "durationSeconds": 226,
      "durationSource": "https://www.youtube.com/watch?v=Bb23vL6nOPE"
    },
    {
      "title": "핑크퐁 율동 체조 교실 11곡 모음",
      "url": "https://www.youtube.com/watch?v=2SS2flwrLag",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=2SS2flwrLag",
      "durationSeconds": 962,
      "durationSource": "https://www.youtube.com/watch?v=2SS2flwrLag"
    },
    {
      "title": "티라노사우루스 율동 동요",
      "url": "https://www.youtube.com/watch?v=WGddHP9wTgs",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=WGddHP9wTgs",
      "durationSeconds": 123,
      "durationSource": "https://www.youtube.com/watch?v=WGddHP9wTgs"
    },
    {
      "title": "요이요이 경찰차 체조",
      "url": "https://www.youtube.com/watch?v=VfCCDfQKYyg",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=VfCCDfQKYyg",
      "durationSeconds": 95,
      "durationSource": "https://www.youtube.com/watch?v=VfCCDfQKYyg"
    },
    {
      "title": "꿀꿀 돼지의 꼬리 찾기 · 종이접기",
      "url": "https://www.youtube.com/watch?v=ZBAtZgSw5gM",
      "durationSeconds": 187,
      "durationSource": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=752",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=ZBAtZgSw5gM"
    },
    {
      "title": "머리 어깨 무릎 발 · 한글 단어 놀이",
      "url": "https://www.youtube.com/watch?v=i_xeXXEd5R4",
      "durationSeconds": 83,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=i_xeXXEd5R4"
    },
    {
      "title": "머리 어깨 무릎 발! · 호기와 노래해요",
      "url": "https://www.youtube.com/watch?v=5fP1lCU_mwY",
      "durationSeconds": 193,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=5fP1lCU_mwY"
    },
    {
      "title": "동물의 왕 사자 · 핑크퐁 체조 교실",
      "url": "https://www.youtube.com/watch?v=4TSwX7J3zko",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=4TSwX7J3zko",
      "durationSeconds": 132,
      "durationSource": "https://www.youtube.com/watch?v=4TSwX7J3zko"
    },
    {
      "title": "주먹 쥐고 · 율동동요",
      "url": "https://www.youtube.com/watch?v=WIkZRmn2e5s",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=WIkZRmn2e5s",
      "durationSeconds": 104,
      "durationSource": "https://www.youtube.com/watch?v=WIkZRmn2e5s"
    },
    {
      "title": "따라 그리면서 배워요 | 공룡, 모양, 숫자",
      "url": "https://www.youtube.com/watch?v=lo6AHBdLuPY",
      "durationSeconds": 1105,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=lo6AHBdLuPY"
    },
    {
      "title": "하쿠나 마타타 율동 | 핑크퐁 체조 교실",
      "url": "https://www.youtube.com/watch?v=wwIkwVQPxLg",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=wwIkwVQPxLg",
      "durationSeconds": 185,
      "durationSource": "https://www.youtube.com/watch?v=wwIkwVQPxLg"
    },
    {
      "title": "태권 파워 체조",
      "url": "https://www.youtube.com/watch?v=y291Inw4U6Q",
      "language": "ko",
      "source": "https://g-iedu.jge.go.kr/home/board/91?act=read&page=21&write_id=6736",
      "durationSeconds": 282,
      "durationSource": "https://www.youtube.com/watch?v=y291Inw4U6Q"
    },
    {
      "title": "붐칙붐칙 댄싱 로봇",
      "url": "https://www.youtube.com/watch?v=XpOZAybC3EY",
      "language": "ko",
      "source": "https://g-iedu.jge.go.kr/home/board/91?act=read&page=21&write_id=6736",
      "durationSeconds": 187,
      "durationSource": "https://www.youtube.com/watch?v=XpOZAybC3EY"
    },
    {
      "title": "바리밥밥 바디송",
      "url": "https://www.youtube.com/watch?v=w6bUAkHOzb4",
      "language": "ko",
      "source": "https://g-iedu.jge.go.kr/home/board/91?act=read&page=21&write_id=6736",
      "durationSeconds": 70,
      "durationSource": "https://www.youtube.com/watch?v=w6bUAkHOzb4"
    },
    {
      "title": "Go Go! 튼튼쌤과 아기상어 리믹스 체조",
      "url": "https://www.youtube.com/watch?v=PrdvjFwhqOQ",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYOP1YWxrlvoYq-URyQiNgry",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 100,
      "durationSource": "https://www.youtube.com/watch?v=PrdvjFwhqOQ"
    },
    {
      "title": "[키즈 발레] 바나나차차 발레 체조",
      "url": "https://www.youtube.com/watch?v=TDW04ce3SGw",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLawdY97HdndR6ebu9vcT6urAGdCOAlBVS",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 300,
      "durationSource": "https://www.youtube.com/watch?v=TDW04ce3SGw"
    },
    {
      "title": "뽀로로 손가락놀이",
      "url": "https://www.youtube.com/watch?v=Y-w5voqxuYI",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLawdY97HdndSvKzUpvIXhgcHGH-2X-ikJ",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 258,
      "durationSource": "https://www.youtube.com/watch?v=Y-w5voqxuYI"
    },
    {
      "title": "다섯 손가락",
      "url": "https://www.youtube.com/watch?v=Rhf7sNcG-a4",
      "durationSeconds": 113,
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=Rhf7sNcG-a4",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "손가락 놀이 상어 가족",
      "url": "https://www.youtube.com/watch?v=mvYM-KuUx-k",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=mvYM-KuUx-k",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 103,
      "durationSource": "https://www.youtube.com/watch?v=mvYM-KuUx-k"
    },
    {
      "title": "농장 동물 손가락 놀이🖐🏻ㅣ핑크퐁의 동물 농장ㅣ하나, 둘, 셋🤚🏻농장 동물 어디있나~?ㅣ농장 동물 동요ㅣ핑크퐁! 인기동요",
      "url": "https://www.youtube.com/watch?v=XQID6cSjQ2M",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=XQID6cSjQ2M",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 191,
      "durationSource": "https://www.youtube.com/watch?v=XQID6cSjQ2M"
    },
    {
      "title": "호기와 손가락 놀이해요!🖐️",
      "url": "https://www.youtube.com/watch?v=ptbojZAOc0s",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=ptbojZAOc0s",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 194,
      "durationSource": "https://www.youtube.com/watch?v=ptbojZAOc0s"
    },
    {
      "title": "손가락 사바나 동물",
      "url": "https://www.youtube.com/watch?v=gi-3P-2OKVU",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=gi-3P-2OKVU",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 116,
      "durationSource": "https://www.youtube.com/watch?v=gi-3P-2OKVU"
    },
    {"title":"수영이 좋아","url":"https://www.youtube.com/watch?v=t3Mb9XNLPu0","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=757","publisher":"핑크퐁 (인기 동요・동화)","durationSeconds":96,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"손가락 놀이 상어 가족","url":"https://www.youtube.com/watch?v=1APAf-tnpYs","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=719","publisher":"Super JoJo-인기동요","durationSeconds":175,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"온 몸 악기송","url":"https://www.youtube.com/watch?v=HuTXnzJIS3U","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=766","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":192,"ages":["24~36개월","3~5세"]},
    {"title":"미녀와 야수 왕관 종이접기","url":"https://www.youtube.com/watch?v=5cMhYwaekO0","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=752","publisher":"핑크퐁","durationSeconds":200,"ages":["3~5세"]},
    {"title":"축구가 좋아","url":"https://www.youtube.com/watch?v=O7fYf3UKmek","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=757","publisher":"핑크퐁 (인기 동요・동화)","durationSeconds":144,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"소방관이 될래요 (댄스버전)","url":"https://www.youtube.com/watch?v=CL_me1QwfPY","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=719","publisher":"Super JoJo-인기동요","durationSeconds":148,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"쑥쑥쭉쭉 체조송","url":"https://www.youtube.com/watch?v=wc0Fq1H34Q4","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=784","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":91,"ages":["24~36개월","3~5세"]},
    {"title":"핑크퐁 책갈피 종이접기","url":"https://www.youtube.com/watch?v=gY0zVcU0Mlc","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=752","publisher":"핑크퐁","durationSeconds":204,"ages":["3~5세"]},
    {"title":"달리기가 좋아","url":"https://www.youtube.com/watch?v=922qJHXTcTI","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=757","publisher":"핑크퐁 (인기 동요・동화)","durationSeconds":98,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"공룡춤을 춰요","url":"https://www.youtube.com/watch?v=hiE9eTwQ9ZY","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=719","publisher":"Super JoJo-인기동요","durationSeconds":144,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"띵동띵동 피아노 종이접기","url":"https://www.youtube.com/watch?v=QQwo5I--nEc","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=752","publisher":"핑크퐁","durationSeconds":206,"ages":["3~5세"]},
    {"title":"우리 가족 운동해요","url":"https://www.youtube.com/watch?v=CjcSb9-ph_c","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=757","publisher":"핑크퐁 (인기 동요・동화)","durationSeconds":95,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"새해복 많이 받으세요","url":"https://www.youtube.com/watch?v=9aRuQap_-js","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=719","publisher":"Super JoJo-인기동요","durationSeconds":156,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"인어공주 반지 종이접기","url":"https://www.youtube.com/watch?v=Dq0E8rxxCzc","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=752","publisher":"핑크퐁","durationSeconds":210,"ages":["3~5세"]},
    {"title":"반짝반짝 작은 별","url":"https://www.youtube.com/watch?v=Qb1h-AvNJII","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=719","publisher":"Super JoJo-인기동요","durationSeconds":146,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"백설공주 리본 종이접기","url":"https://www.youtube.com/watch?v=uZQe9VkyNtI","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=752","publisher":"핑크퐁","durationSeconds":186,"ages":["3~5세"]},
    {"title":"손을 돌려요","url":"https://www.youtube.com/watch?v=CAvdyRojNac","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=719","publisher":"Super JoJo-인기동요","durationSeconds":152,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"신데렐라 유리구두 종이접기","url":"https://www.youtube.com/watch?v=iCCLLFvmiRw","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=752","publisher":"핑크퐁","durationSeconds":180,"ages":["3~5세"]},
    {"title":"빙고 빙고 사랑해","url":"https://www.youtube.com/watch?v=NEbZ1KnHF2U","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=719","publisher":"Super JoJo-인기동요","durationSeconds":142,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"인어공주 보석함 종이접기","url":"https://www.youtube.com/watch?v=kE8C60pA8kE","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=752","publisher":"핑크퐁","durationSeconds":217,"ages":["3~5세"]},
    {"title":"늑대와 숨바꼭질","url":"https://www.youtube.com/watch?v=20LoFQUUBU4","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=721","publisher":"Super JoJo-인기동요","durationSeconds":174,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"라푼젤 팔찌 종이접기","url":"https://www.youtube.com/watch?v=xg8_RC3zz28","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=752","publisher":"핑크퐁","durationSeconds":171,"ages":["3~5세"]},
    {"title":"재미있는 얼굴놀이","url":"https://www.youtube.com/watch?v=a6JtbUCJ3uE","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=721","publisher":"Super JoJo-인기동요","durationSeconds":151,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"미녀와 야수 드레스 종이접기","url":"https://www.youtube.com/watch?v=XZB14cOTqTg","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=752","publisher":"핑크퐁","durationSeconds":216,"ages":["3~5세"]},
    {"title":"꼭꼭 숨어라","url":"https://www.youtube.com/watch?v=4OOdw14gSW4","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=721","publisher":"Super JoJo-인기동요","durationSeconds":164,"ages":["12~24개월","24~36개월","3~5세"]},
    {"title":"삐용삐용 경찰차 종이접기","url":"https://www.youtube.com/watch?v=3L5fbVu4fhI","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=752","publisher":"핑크퐁","durationSeconds":213,"ages":["3~5세"]},
    {"title":"작은 주전자 종이접기","url":"https://www.youtube.com/watch?v=sEwc9Zacjh0","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=752","publisher":"핑크퐁","durationSeconds":188,"ages":["3~5세"]},
    {"title":"아기상어 종이접기","url":"https://www.youtube.com/watch?v=3tQhNGSHyfE","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=752","publisher":"핑크퐁","durationSeconds":357,"ages":["3~5세"]},
    {"title":"내 동물 친구 강아지 종이접기","url":"https://www.youtube.com/watch?v=4y6gSdbhmfQ","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=752","publisher":"핑크퐁","durationSeconds":199,"ages":["3~5세"]},
    {"title":"야옹야옹 고양이 종이접기","url":"https://www.youtube.com/watch?v=b_IyHGaZDTg","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=752","publisher":"핑크퐁","durationSeconds":158,"ages":["3~5세"]},
    {"title":"펭귄 댄스 종이접기","url":"https://www.youtube.com/watch?v=_9iwF8o1pA0","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=752","publisher":"핑크퐁","durationSeconds":203,"ages":["3~5세"]},
    {"title":"밀림의 왕 사자 종이접기","url":"https://www.youtube.com/watch?v=t8zXJc8JlhQ","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=752","publisher":"핑크퐁","durationSeconds":150,"ages":["3~5세"]},
    {"title":"아기상어 종이접기 버전","url":"https://www.youtube.com/watch?v=P3SHkbRjH2o","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=753","publisher":"핑크퐁","durationSeconds":120,"ages":["3~5세"]},
    {"title":"짝짝쿵과 점핑 체조 모음","url":"https://www.youtube.com/watch?v=gFl7b1DRBhs","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=751","publisher":"핑크퐁","durationSeconds":480,"ages":["3~5세"]},
    {"title":"스포츠 동요 체조 모음","url":"https://www.youtube.com/watch?v=Hp8bJFdTkzE","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=751","publisher":"핑크퐁","durationSeconds":561,"ages":["3~5세"]},
    {"title":"재미있는 손가락 체조 모음","url":"https://www.youtube.com/watch?v=wOd8jCBj-tg","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=751","publisher":"핑크퐁","durationSeconds":528,"ages":["3~5세"]},
    {"title":"훌라후프로 놀아요","url":"https://www.youtube.com/watch?v=dHWcNIzRrxM","language":"ko","source":"https://g-iedu.jge.go.kr/home/board/91?act=read&page=16&write_id=6406","publisher":"EBS키즈","ages":["3~5세"],"durationSeconds":705,"durationSource":"https://www.youtube.com/watch?v=dHWcNIzRrxM"},
    {"title":"컵스택스를 이용한 신체활동","url":"https://www.youtube.com/watch?v=CITKou6dDY4","language":"ko","source":"https://g-iedu.jge.go.kr/home/board/91?act=read&page=21&write_id=6736","publisher":"성북구체육회","ages":["3~5세"],"durationSeconds":590,"durationSource":"https://www.youtube.com/watch?v=CITKou6dDY4"},
    {"title":"로보카폴리 터치터치 체조","url":"https://www.youtube.com/watch?v=W7VsJ1E0i7M","language":"ko","durationSeconds":221,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=836","publisher":"로보카폴리","ages":["12~24개월","24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=836"}
  ],
  "생활 속 안전": [
    {
      "title": "키키묘묘와 같이 버스예절을 지켜요 | 차례 차례 줄서요",
      "url": "https://www.youtube.com/watch?v=mRQlysrPpGk",
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=835",
      "durationSeconds": 206,
      "durationSource": "https://www.youtube.com/watch?v=mRQlysrPpGk"
    },
    {
      "title": "장난전화 송",
      "url": "https://www.youtube.com/watch?v=yPY9_6nolu8",
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=836",
      "durationSeconds": 135,
      "durationSource": "https://www.youtube.com/watch?v=yPY9_6nolu8"
    },
    {
      "title": "불장난 송",
      "url": "https://www.youtube.com/watch?v=3Dz98b7y768",
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=836",
      "durationSeconds": 150,
      "durationSource": "https://www.youtube.com/watch?v=3Dz98b7y768"
    },
    {
      "title": "화재 시 행동요령 송",
      "url": "https://www.youtube.com/watch?v=giOh4nnPGCg",
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=836",
      "durationSeconds": 168,
      "durationSource": "https://www.youtube.com/watch?v=giOh4nnPGCg"
    },
    {
      "title": "지진대피 송",
      "url": "https://www.youtube.com/watch?v=agYdSC86bq4",
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=836",
      "durationSeconds": 113,
      "durationSource": "https://www.youtube.com/watch?v=agYdSC86bq4"
    },
    {
      "title": "고마워요 소방관 송",
      "url": "https://www.youtube.com/watch?v=2ogjz21Fiho",
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=836",
      "durationSeconds": 146,
      "durationSource": "https://www.youtube.com/watch?v=2ogjz21Fiho"
    },
    {
      "title": "화재신고 송",
      "url": "https://www.youtube.com/watch?v=-0OH2K1u9lE",
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=836",
      "durationSeconds": 178,
      "durationSource": "https://www.youtube.com/watch?v=-0OH2K1u9lE"
    },
    {
      "title": "미끌미끌! 비 오는 날은 더 조심해요! ☔️",
      "url": "https://www.youtube.com/watch?v=Y_LFYTS6TfM",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPnlC-vV9j_qpoSo9s06sCX",
      "ages": [
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 69,
      "durationSource": "https://www.youtube.com/watch?v=Y_LFYTS6TfM"
    },
    {
      "title": "지하철 탈 때는 뛰면 안 돼요! ❌",
      "url": "https://www.youtube.com/watch?v=MhlQFn6__qU",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPnlC-vV9j_qpoSo9s06sCX",
      "ages": [
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 67,
      "durationSource": "https://www.youtube.com/watch?v=MhlQFn6__qU"
    },
    {
      "title": "에스컬레이터에서는 손잡이를 꼭 잡아요",
      "url": "https://www.youtube.com/watch?v=HJ_tbQ_8EKY",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPnlC-vV9j_qpoSo9s06sCX",
      "ages": [
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 69,
      "durationSource": "https://www.youtube.com/watch?v=HJ_tbQ_8EKY"
    },
    {
      "title": "똑똑똑, 누구세요?",
      "url": "https://www.youtube.com/watch?v=z2IzEkD7zFs",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPnlC-vV9j_qpoSo9s06sCX",
      "ages": [
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 218,
      "durationSource": "https://www.youtube.com/watch?v=z2IzEkD7zFs"
    },
    {
      "title": "지진이다!! 모두 안전한 곳으로 대피해요!",
      "url": "https://www.youtube.com/watch?v=deVsTJ2oqvo",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPnlC-vV9j_qpoSo9s06sCX",
      "ages": [
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 215,
      "durationSource": "https://www.youtube.com/watch?v=deVsTJ2oqvo"
    },
    {
      "title": "잠깐! 물놀이 준비 운동",
      "url": "https://www.youtube.com/watch?v=hF0bebNvXA0",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPnlC-vV9j_qpoSo9s06sCX",
      "ages": [
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 85,
      "durationSource": "https://www.youtube.com/watch?v=hF0bebNvXA0"
    },
    {
      "title": "앗 뜨거워! 조심해요! 🔥",
      "url": "https://www.youtube.com/watch?v=amC79hcG9zM",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPnlC-vV9j_qpoSo9s06sCX",
      "ages": [
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 198,
      "durationSource": "https://www.youtube.com/watch?v=amC79hcG9zM"
    },
    {
      "title": "#등원친구 위험한 장난 안 돼 안 돼! ❌",
      "url": "https://www.youtube.com/watch?v=QyhcfcDGRCI",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPnlC-vV9j_qpoSo9s06sCX",
      "ages": [
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 193,
      "durationSource": "https://www.youtube.com/watch?v=QyhcfcDGRCI"
    },
    {
      "title": "#등원친구 삑 삑! 마트에서 뛰면 안돼요 🙅‍♀️",
      "url": "https://www.youtube.com/watch?v=-ZuSeDOkRRo",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPnlC-vV9j_qpoSo9s06sCX",
      "ages": [
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 183,
      "durationSource": "https://www.youtube.com/watch?v=-ZuSeDOkRRo"
    },
    {
      "title": "친구들과 놀이터에서 재밌게 노는 방법! 알아볼까요?",
      "url": "https://www.youtube.com/watch?v=M9qVfxD32ZE",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPnlC-vV9j_qpoSo9s06sCX",
      "ages": [
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 198,
      "durationSource": "https://www.youtube.com/watch?v=M9qVfxD32ZE"
    },
    {
      "title": "미아 예방송",
      "url": "https://www.youtube.com/watch?v=hwYBC7WrSm4",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPnlC-vV9j_qpoSo9s06sCX",
      "ages": [
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 91,
      "durationSource": "https://www.youtube.com/watch?v=hwYBC7WrSm4"
    },
    {
      "title": "아기상어 안전벨트송",
      "url": "https://www.youtube.com/watch?v=dNo1rbKSxy8",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPnlC-vV9j_qpoSo9s06sCX",
      "ages": [
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 120,
      "durationSource": "https://www.youtube.com/watch?v=dNo1rbKSxy8"
    },
    {
      "title": "물놀이 안전송",
      "url": "https://www.youtube.com/watch?v=yATUGvIOyh0",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPnlC-vV9j_qpoSo9s06sCX",
      "ages": [
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 95,
      "durationSource": "https://www.youtube.com/watch?v=yATUGvIOyh0"
    },
    {
      "title": "만지면 안 돼! 야외 안전송",
      "url": "https://www.youtube.com/watch?v=mDwKYFlaDoE",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPnlC-vV9j_qpoSo9s06sCX",
      "ages": [
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 94,
      "durationSource": "https://www.youtube.com/watch?v=mDwKYFlaDoE"
    },
    {
      "title": "에스컬레이터 탈 때! 실내 안전송",
      "url": "https://www.youtube.com/watch?v=3dNhwQ4Fsh8",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPnlC-vV9j_qpoSo9s06sCX",
      "ages": [
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 98,
      "durationSource": "https://www.youtube.com/watch?v=3dNhwQ4Fsh8"
    },
    {
      "title": "교통 안전송",
      "url": "https://www.youtube.com/watch?v=9ojZ5jPh1bg",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPnlC-vV9j_qpoSo9s06sCX",
      "ages": [
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 113,
      "durationSource": "https://www.youtube.com/watch?v=9ojZ5jPh1bg"
    },
    {
      "title": "생활 안전송",
      "url": "https://www.youtube.com/watch?v=O9I5KHALhtk",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPnlC-vV9j_qpoSo9s06sCX",
      "ages": [
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 97,
      "durationSource": "https://www.youtube.com/watch?v=O9I5KHALhtk"
    },
    {
      "title": "화재 안전송",
      "url": "https://www.youtube.com/watch?v=uScNhgxas5k",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPnlC-vV9j_qpoSo9s06sCX",
      "ages": [
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 90,
      "durationSource": "https://www.youtube.com/watch?v=uScNhgxas5k"
    },
    {
      "title": "불이 났을 때 어떻게 하지?",
      "url": "https://www.youtube.com/watch?v=58Bu4MUhJ-s",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLiQujxowuLQfwUOXZPIQ3-W-4imVpnSaX",
      "ages": [
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 178,
      "durationSource": "https://www.youtube.com/watch?v=58Bu4MUhJ-s"
    },
    {
      "title": "벌이 나타났을 때는 어떻게 하지?",
      "url": "https://www.youtube.com/watch?v=NZ1EqfwFK_4",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLiQujxowuLQfwUOXZPIQ3-W-4imVpnSaX",
      "ages": [
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 128,
      "durationSource": "https://www.youtube.com/watch?v=NZ1EqfwFK_4"
    },
    {
      "title": "지진이 났을 때는 어떻게 하지?",
      "url": "https://www.youtube.com/watch?v=xFYLziDTsLE",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLiQujxowuLQfwUOXZPIQ3-W-4imVpnSaX",
      "ages": [
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 169,
      "durationSource": "https://www.youtube.com/watch?v=xFYLziDTsLE"
    },
    {
      "title": "비 오는 날은 어떻게 하지?",
      "url": "https://www.youtube.com/watch?v=VX7_0Qc0Fuc",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLiQujxowuLQfwUOXZPIQ3-W-4imVpnSaX",
      "ages": [
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 144,
      "durationSource": "https://www.youtube.com/watch?v=VX7_0Qc0Fuc"
    },
    {
      "title": "횡단보도송",
      "url": "https://www.youtube.com/watch?v=IPo0CE4GbVQ",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=IPo0CE4GbVQ",
      "ages": [
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 89,
      "durationSource": "https://www.youtube.com/watch?v=IPo0CE4GbVQ"
    },
    {
      "title": "딩동댕유치원 - 놀이터에서 지켜야 할 약속_#001",
      "url": "https://www.youtube.com/watch?v=4UJugv416Ds",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=4UJugv416Ds",
      "ages": [
        "24~36개월",
        "3~5세"
      ],
      "durationSeconds": 664,
      "durationSource": "https://www.youtube.com/watch?v=4UJugv416Ds"
    },
    {"title":"위기일발의 아침","url":"https://www.youtube.com/watch?v=bxe7lgPcMbY","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=737","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":268,"ages":["3~5세"]},
    {"title":"미세먼지송","url":"https://www.youtube.com/watch?v=MRpGIOaSThE","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=784","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":128,"ages":["24~36개월","3~5세"]},
    {"title":"교통 안전 율동체조 모음","url":"https://www.youtube.com/watch?v=ilEvY3QXp8c","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=751","publisher":"핑크퐁","durationSeconds":476,"ages":["3~5세"]},
    {"title":"코코몽과 안전한 여름 물놀이","url":"https://www.youtube.com/watch?v=sXWMRsl-aNQ","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=773","publisher":"코코몽","durationSeconds":143,"ages":["24~36개월","3~5세"]},
    {"title":"위험한 산책","url":"https://www.youtube.com/watch?v=37ljFxC5v-0","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=737","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":490,"ages":["3~5세"]},
    {"title":"올바른 시청습관송","url":"https://www.youtube.com/watch?v=F3deLf6fqOY","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=784","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":94,"ages":["24~36개월","3~5세"]},
    {"title":"생활 안전 율동체조 모음","url":"https://www.youtube.com/watch?v=M0d3iWkriJI","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=751","publisher":"핑크퐁","durationSeconds":473,"ages":["3~5세"]},
    {"title":"안전하게 쌩쌩","url":"https://www.youtube.com/watch?v=aQ9utHGurRo","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=737","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":446,"ages":["3~5세"]},
    {"title":"횡단보도 안전송","url":"https://www.youtube.com/watch?v=LMIX2VducdE","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=784","publisher":"주니토니 동요동화 - 키즈캐슬","durationSeconds":224,"ages":["24~36개월","3~5세"]},
    {"title":"판돌이의 집은 어디?","url":"https://www.youtube.com/watch?v=RjYSCaWWVtQ","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=737","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":491,"ages":["3~5세"]},
    {"title":"불이야 불이야","url":"https://www.youtube.com/watch?v=NnYOqadmVuU","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=737","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":352,"ages":["3~5세"]},
    {"title":"찌릿찌릿 킁킁","url":"https://www.youtube.com/watch?v=E4F48uLlMTY","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=737","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":477,"ages":["3~5세"]},
    {"title":"엄마를 찾아줘","url":"https://www.youtube.com/watch?v=T_C5tSoBlxM","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=737","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":453,"ages":["3~5세"]},
    {"title":"놀이터의 몽구맨","url":"https://www.youtube.com/watch?v=a8n8Aow8KjI","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=737","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":375,"ages":["3~5세"]},
    {"title":"집을 지켜라!","url":"https://www.youtube.com/watch?v=5so4-l3HSMI","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=737","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":580,"ages":["3~5세"]},
    {"title":"따라가면 안 돼요","url":"https://www.youtube.com/watch?v=NViNIgs_lwE","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=737","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":613,"ages":["3~5세"]},
    {"title":"으악! 지진이다!","url":"https://www.youtube.com/watch?v=eoCVuTQ7uG4","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=737","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":520,"ages":["3~5세"]},
    {"title":"미세먼지를 물리쳐 ft.캡틴마스크","url":"https://www.youtube.com/watch?v=IjX4mZj4kZI","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=737","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":276,"ages":["3~5세"]},
    {"title":"에스컬레이터를 조심해","url":"https://www.youtube.com/watch?v=qOJOqoDWj2Y","language":"ko","source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=737","publisher":"깨비키즈 [KEBIKIDS]","durationSeconds":210,"ages":["3~5세"]},
    {"title":"실내 놀이터에서 안전하게","url":"https://www.youtube.com/watch?v=rd2Tx5-BhBs","language":"ko","source":"https://g-iedu.jge.go.kr/home/board/89?act=read&page=13&write_id=7049","publisher":"행정안전부","ages":["3~5세"],"durationSeconds":209,"durationSource":"https://www.youtube.com/watch?v=rd2Tx5-BhBs"},
    {"title":"손이 꽁꽁 발이 꽁꽁","url":"https://www.youtube.com/watch?v=w1cAh5eHN_A","language":"ko","source":"https://g-iedu.jge.go.kr/home/board/89?act=read&page=13&write_id=7049","publisher":"깨비키즈","ages":["3~5세"],"durationSeconds":204,"durationSource":"https://www.youtube.com/watch?v=w1cAh5eHN_A"},
    {"title":"여러분의 집은 안전할까요","url":"https://www.youtube.com/watch?v=Y1CmvolbnEo","language":"ko","source":"https://g-iedu.jge.go.kr/home/board/89?act=read&page=13&write_id=7049","publisher":"세이프키즈","ages":["3~5세"],"durationSeconds":261,"durationSource":"https://www.youtube.com/watch?v=Y1CmvolbnEo"},
    {"title":"콩순이 교통안전 송","url":"https://www.youtube.com/watch?v=e32Q2Evv9TQ","language":"ko","source":"https://g-iedu.jge.go.kr/home/board/89?act=read&page=13&write_id=7049","publisher":"콩순이","ages":["3~5세"],"durationSeconds":113,"durationSource":"https://www.youtube.com/watch?v=e32Q2Evv9TQ"},
    {"title":"차가 멈췄는지 살피고 건너요","url":"https://www.youtube.com/watch?v=WHGrHJQMysQ","language":"ko","source":"https://g-iedu.jge.go.kr/home/board/89?act=read&page=13&write_id=7049","publisher":"아동사이버","ages":["3~5세"],"durationSeconds":222,"durationSource":"https://www.youtube.com/watch?v=WHGrHJQMysQ"},
    {"title":"높은 곳은 위험!","url":"https://www.youtube.com/watch?v=9AItZ0MrDq8","language":"ko","source":"https://g-iedu.jge.go.kr/home/board/89?act=read&page=9&write_id=6734","publisher":"베이비버스","ages":["3~5세"],"durationSeconds":1518,"durationSource":"https://www.youtube.com/watch?v=9AItZ0MrDq8"},
    {"title":"놀이터에서의 안전","url":"https://www.youtube.com/watch?v=9qsSMQRQzvo","language":"ko","source":"https://g-iedu.jge.go.kr/home/board/89?act=read&page=9&write_id=6734","publisher":"국민서관","ages":["3~5세"],"durationSeconds":173,"durationSource":"https://www.youtube.com/watch?v=9qsSMQRQzvo"},
    {"title":"공주님들의 가을 소풍 – 가을철 안전","url":"https://www.youtube.com/watch?v=pNU0w2LG2xE","language":"ko","source":"https://g-iedu.jge.go.kr/home/board/89?act=read&page=9&write_id=6734","publisher":"지니키즈","ages":["3~5세"],"durationSeconds":792,"durationSource":"https://www.youtube.com/watch?v=pNU0w2LG2xE"},
    {"title":"노래로 배우는 욕실 안전","url":"https://www.youtube.com/watch?v=o9-2dRy-lps","language":"ko","source":"https://g-iedu.jge.go.kr/home/board/89?act=read&page=13&write_id=7049","publisher":"행정안전부","ages":["3~5세"],"durationSeconds":143,"durationSource":"https://www.youtube.com/watch?v=o9-2dRy-lps"},
    {"title":"헤어드라이기를 조심해요","url":"https://www.youtube.com/watch?v=bRhaTvVtEU8","language":"ko","source":"https://g-iedu.jge.go.kr/home/board/89?act=read&page=13&write_id=7049","publisher":"깨비키즈","ages":["3~5세"],"durationSeconds":230,"durationSource":"https://www.youtube.com/watch?v=bRhaTvVtEU8"},
    {"title":"버스에 갇혔어요","url":"https://www.youtube.com/watch?v=LPvkTUuYjP0","language":"ko","source":"https://g-iedu.jge.go.kr/home/board/89?act=read&page=9&write_id=6734","publisher":"지니키즈","ages":["3~5세"],"durationSeconds":155,"durationSource":"https://www.youtube.com/watch?v=LPvkTUuYjP0"},
    {"title":"천천히 걸어요","url":"https://www.youtube.com/watch?v=wbtKWQa62SQ","language":"ko","source":"https://g-iedu.jge.go.kr/home/board/89?act=read&page=13&write_id=7049","publisher":"깨비키즈","ages":["3~5세"],"durationSeconds":186,"durationSource":"https://www.youtube.com/watch?v=wbtKWQa62SQ"},
    {"title":"벌떼를 조심해요","url":"https://www.youtube.com/watch?v=zcNjyu1wYE8","language":"ko","source":"https://g-iedu.jge.go.kr/home/board/89?act=read&page=9&write_id=6734","publisher":"깨비키즈","ages":["3~5세"],"durationSeconds":466,"durationSource":"https://www.youtube.com/watch?v=zcNjyu1wYE8"},
    {"title":"먹으면 위험해요","url":"https://www.youtube.com/watch?v=a3rndj5veVY","language":"ko","source":"https://g-iedu.jge.go.kr/home/board/89?act=read&page=9&write_id=6734","publisher":"깨비키즈","ages":["3~5세"],"durationSeconds":284,"durationSource":"https://www.youtube.com/watch?v=a3rndj5veVY"},
    {"title":"코코몽: 낯선 사람을 따라가지 않아요","url":"https://www.youtube.com/watch?v=_N1x4xA02Rw","language":"ko","durationSeconds":249,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=770","publisher":"코코몽","ages":["3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=770"},
    {"title":"길을 잃었을 때 어떻게 할까요?","url":"https://www.youtube.com/watch?v=CFL72Ioi4Cw","language":"ko","durationSeconds":113,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=839","publisher":"누리놀이","ages":["24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=839"},
    {"title":"길을 잃었어요","url":"https://www.youtube.com/watch?v=Fy6yjOwsqXY","language":"ko","durationSeconds":52,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=839","publisher":"누리놀이","ages":["24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=839"},
    {"title":"안전하게 길을 건너요","url":"https://www.youtube.com/watch?v=GaKnJMCNrt4","language":"ko","durationSeconds":55,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=839","publisher":"누리놀이","ages":["24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=839"},
    {"title":"안전벨트를 매요","url":"https://www.youtube.com/watch?v=NJpH8MHv8Nw","language":"ko","durationSeconds":54,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=839","publisher":"누리놀이","ages":["24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=839"},
    {"title":"내 몸은 소중해요","url":"https://www.youtube.com/watch?v=09-roUMV3mQ","language":"ko","durationSeconds":42,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=839","publisher":"누리놀이","ages":["24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=839"},
    {"title":"햇볕은 뜨거워요","url":"https://www.youtube.com/watch?v=R7N4kr2vT0g","language":"ko","durationSeconds":54,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=839","publisher":"누리놀이","ages":["24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=839"},
    {"title":"손가락을 다쳤어요","url":"https://www.youtube.com/watch?v=v371FIR2jfI","language":"ko","durationSeconds":115,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=839","publisher":"누리놀이","ages":["24~36개월","3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=839"},
    {"title":"폴리: 위험한 곳에 숨으면 안 돼!","url":"https://www.youtube.com/watch?v=DGkdYfw5byk","language":"ko","durationSeconds":305,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=837","publisher":"로보카폴리","ages":["3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=837"},
    {"title":"폴리: 위험한 놀이는 안 돼!","url":"https://www.youtube.com/watch?v=g89ZYKiY1b8","language":"ko","durationSeconds":301,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=837","publisher":"로보카폴리","ages":["3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=837"},
    {"title":"폴리: 처음 본 어른을 따라가면 안 돼!","url":"https://www.youtube.com/watch?v=867VL3oPhGk","language":"ko","durationSeconds":277,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=837","publisher":"로보카폴리","ages":["3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=837"},
    {"title":"폴리: 언덕에서는 더욱 조심해요","url":"https://www.youtube.com/watch?v=khp5-6F--s4","language":"ko","durationSeconds":322,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=837","publisher":"로보카폴리","ages":["3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=837"},
    {"title":"폴리: 길에서 노는 건 위험해","url":"https://www.youtube.com/watch?v=mRDZve3WQOo","language":"ko","durationSeconds":308,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=837","publisher":"로보카폴리","ages":["3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=837"},
    {"title":"폴리: 횡단보도 안전하게 건너기","url":"https://www.youtube.com/watch?v=dOHKBkp_jxY","language":"ko","durationSeconds":412,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=837","publisher":"로보카폴리","ages":["3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=837"},
    {"title":"폴리: 비 오는 날 안전수칙","url":"https://www.youtube.com/watch?v=GAtAhPAto1A","language":"ko","durationSeconds":117,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=837","publisher":"로보카폴리","ages":["3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=837"},
    {"title":"폴리: 반려동물 안전수칙","url":"https://www.youtube.com/watch?v=YlY46UjIx3Q","language":"ko","durationSeconds":152,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=837","publisher":"로보카폴리","ages":["3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=837"},
    {"title":"폴리: 주방 안전","url":"https://www.youtube.com/watch?v=jm1jIE7ggGc","language":"ko","durationSeconds":108,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=837","publisher":"로보카폴리","ages":["3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=837"},
    {"title":"폴리: 가전제품 안전","url":"https://www.youtube.com/watch?v=UEK8xMWI5oU","language":"ko","durationSeconds":138,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=837","publisher":"로보카폴리","ages":["3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=837"},
    {"title":"폴리: 길을 잃지 않게 조심해!","url":"https://www.youtube.com/watch?v=1VkvBDMonVY","language":"ko","durationSeconds":316,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=838","publisher":"로보카폴리","ages":["3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=838"},
    {"title":"폴리: 집에 가는 길을 모르겠을 땐","url":"https://www.youtube.com/watch?v=TXC8EMlX4C0","language":"ko","durationSeconds":311,"source":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=838","publisher":"로보카폴리","ages":["3~5세"],"durationSource":"https://www.dolearn.ai/sub/lecture/lecture_detail?idx=838"}
  ]
};
