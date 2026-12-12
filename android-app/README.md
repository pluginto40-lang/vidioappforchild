# 꼬마한편 안드로이드 앱

드래프트 3(`draft-3/` 폴더)의 화면 파일을 **앱 안에 그대로 담은** 안드로이드 앱이에요.
화면은 휴대폰 안에서 열리고, 영상만 인터넷(유튜브)에서 불러와요.
구글 플레이 어린이 앱 규정에 "웹사이트를 띄우기만 하는 앱은 안 된다"는 조항이 있어서,
웹 주소를 띄우는 대신 파일을 앱에 담는 방식으로 만들었어요.

| 항목 | 값 |
|---|---|
| 앱 고유 이름(바꿀 수 없음) | `com.kkomahanpyeon.app` |
| 앱 이름 | 꼬마한편 |
| 버전 | 0.1 (내부 번호 1) |
| 최소 안드로이드 | 7.0 |

예전에 만든 `android/` 폴더(웹 주소를 띄우는 방식, 이름 `kidvideo`)는 건드리지 않았어요.

## 앱 파일은 깃헙이 만들어요

이 가지에 `android-app/`이나 `draft-3/`를 고쳐 올리면, 깃헙이 자동으로 앱 파일을 만들어요.
저장소의 **Actions** 탭 → "꼬마한편 안드로이드 앱 만들기" → 맨 위 실행 → 아래쪽 **Artifacts**에서 받아요.

- `kkomahanpyeon-test-apk` → 폰에 직접 설치해서 시험해 보는 파일(압축을 풀면 `app-debug.apk`)
- `kkomahanpyeon-play-aab` → 플레이 콘솔에 올리는 파일(`app-release.aab`)

## 플레이에 올리려면 "도장"(업로드 키)을 한 번 등록해야 해요

플레이는 도장이 찍힌 파일만 받아요. 도장 파일과 비밀번호는 깃헙 **비밀 보관함**(Secrets)에 넣어 두면,
깃헙이 앱을 만들 때마다 알아서 찍어 줘요. 저장소는 공개라서 도장 파일을 폴더에 직접 넣으면 절대 안 돼요.

예전에 만든 도장(`문서\android-keys\kidvideo.keystore`)을 그대로 써도 돼요. 도장은 앱 이름과 상관없어요.

1. 그 컴퓨터에서 PowerShell을 열고 아래 한 줄을 붙여 넣어요. 도장 파일이 글자로 바뀌어 복사돼요.
   ```
   [Convert]::ToBase64String([IO.File]::ReadAllBytes("$env:USERPROFILE\Documents\android-keys\kidvideo.keystore")) | Set-Clipboard
   ```
2. 깃헙 저장소 → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**에서 네 개를 만들어요.
   - `UPLOAD_KEYSTORE_BASE64`: 1번에서 복사한 글자를 붙여 넣기
   - `UPLOAD_KEY_ALIAS`: `kidvideo`
   - `UPLOAD_STORE_PASSWORD`: 도장을 만들 때 정한 비밀번호
   - `UPLOAD_KEY_PASSWORD`: 도장을 만들 때 정한 비밀번호(보통 위와 같아요)
3. Actions 탭에서 가장 최근 실행을 열고 **Re-run all jobs**를 눌러요. 이번엔 도장 찍힌 AAB가 나와요.

도장 파일과 비밀번호는 USB나 개인 클라우드에 따로 백업해 두세요. 잃어버리면 업데이트가 어려워져요.
(플레이 콘솔은 처음 올릴 때 **Play 앱 서명**을 켜 주는데, 그러면 도장을 잃어도 구글에 재설정을 요청할 수 있어요.)

## 새 버전을 올릴 때

플레이는 같은 번호를 두 번 받지 않아요. `app/build.gradle`의 `versionCode`를 1씩 올리고 `versionName`도 바꿔요.
