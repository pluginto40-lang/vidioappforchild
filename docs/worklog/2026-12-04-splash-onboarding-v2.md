# 2026-12-04 · 스플래시와 앱 온보딩 v2

- 웹 랜딩이 먼저 열리는 v1과 달리, 주소를 열면 흰 배경 중앙에서 파란 앱 아이콘과 꼬마한편 이름이 나타난 뒤 약 0.94초에 사라진다.
- 첫 실행: 로고 → 환영 → 한국어·영어 영상 → 1~3편과 합계 시간 → 가입 또는 둘러보기. 이전과 건너뛰기를 제공한다.
- 온보딩을 마치거나 건너뛰면 완료 여부만 브라우저에 저장한다. 같은 브라우저에서 주소를 다시 열면 로고 뒤 바로 홈으로 간다. 홈의 ‘첫 실행 다시 보기’는 처음 흐름을 재현한다. 기기의 모션 줄이기 설정에서는 동작 효과를 없애고 전환을 단축한다.
- 브라우저에서 로고 노출과 환영 진입, 세 장 순서, 게스트 홈, 다시 접속했을 때 소개 생략, 첫 실행 재생, 건너뛰기를 확인했다. 실제 아이폰·안드로이드 앱, 실계정, 결제, 스토어 제출은 아직 구현·검증하지 않았다.
- 네이티브 계획: [iOS](https://developer.apple.com/design/human-interface-guidelines/launching)는 시스템 시작 화면과 앱 안의 짧은 전환을 구분하고, [Android](https://developer.android.com/develop/ui/views/launch/splash-screen)는 시스템 스플래시를 활용해 로고가 중복되지 않게 한다.
- [v2 소스](../../prototypes/first-run/v2/) · [폰에서 첫 실행 테스트](https://kkoma-hanpyeon-first-run.jongyounlee.chatgpt.site)
