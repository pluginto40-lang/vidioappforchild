// 영상 목록은 이 파일 하나에서 관리합니다.
// 해당 분류의 [ ] 안에 한 줄씩 추가하세요.
// { title: "영상 제목", url: "유튜브 주소", language: "ko", source: "제목과 주소를 확인한 출처" },
// 영어는 language: "en" 으로 쓰고 '영어 노출, 영어 동요' 분류에만 넣습니다.
// durationSeconds: 86 처럼 확인한 영상 길이를 초 단위로 적습니다. 미확인 길이는 생략합니다.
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
      ]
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
    }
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
    }
  ],
  "숫자·색깔·모양 같은 기초 개념": [
    {
      "title": "아기상어와 숫자송 모음",
      "url": "https://www.youtube.com/watch?v=pT6fKuzTrXY",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=pT6fKuzTrXY"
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
      "source": "https://www.youtube.com/watch?v=WEzFNy-MD3Q"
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
    }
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
      "source": "https://www.youtube.com/watch?v=J5ZMY3ejZsk&pp=ygUU7Iud7IKsIOyKteq0gCDrj5nsmpTSBwkJRwwBhyohjO8%3D"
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
      ]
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
      ]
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
    {
      "title": "꼭꼭! 먹을 땐 말하지 않아요 🍚 #핑크퐁 #식사예절",
      "url": "https://www.youtube.com/watch?v=FwXq-mmd0gs",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=FwXq-mmd0gs",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
    }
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
    }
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
    }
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
    }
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
      "source": "https://www.youtube.com/watch?v=875Gl5vFEek"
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
    }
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
    }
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
    }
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
      ]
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
      ]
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
      ]
    },
    {
      "title": "동생은 너무 귀찮아",
      "url": "https://www.youtube.com/watch?v=pkQ4rZRtB38",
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
      ]
    },
    {
      "title": "셋까지 세어 봐",
      "url": "https://www.youtube.com/watch?v=BXFAthA-c-w",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=BXFAthA-c-w",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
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
      ]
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
      ]
    }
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
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=835"
    },
    {
      "title": "재미있는 놀이터 | 사이좋게 놀아요",
      "url": "https://www.youtube.com/watch?v=_q1_44FlkIA",
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=835"
    },
    {
      "title": "장난감 빌리고 싶을 때는 예의바르게 물어봐요",
      "url": "https://www.youtube.com/watch?v=w9_wg9PrcRQ",
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=835"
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
      "source": "https://www.youtube.com/watch?v=wjVAuVVsZ8o"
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
      ]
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
      ]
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
      ]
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
    }
  ],
  "나누기, 친구와 사이좋게 지내기": [
    {
      "title": "친구들의 마음도 생각해줘야 해!",
      "url": "https://www.youtube.com/watch?v=fEqh0ocXv54",
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=838"
    },
    {
      "title": "허락없이 남의 물건에 그림을 그리면 안돼!",
      "url": "https://www.youtube.com/watch?v=mYLjyKyKyBo",
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=838"
    },
    {
      "title": "친구의 생일을 축하해줘요!",
      "url": "https://www.youtube.com/watch?v=C9IBUWz3YeE",
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=838"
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
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=835"
    },
    {
      "title": "웃으면서 안녕! | 유치원에서 친구들과 인사해요",
      "url": "https://www.youtube.com/watch?v=vRMVJ_JcIGU",
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=835"
    },
    {
      "title": "장난감 빌리고 싶을 때는 예의바르게 물어봐요",
      "url": "https://www.youtube.com/watch?v=w9_wg9PrcRQ",
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=835"
    },
    {
      "title": "친구와 나누면 즐거워요!",
      "url": "https://www.youtube.com/watch?v=rSC3wDyErUI",
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=835"
    },
    {
      "title": "키키묘묘 사이좋게 사탕을 나눠먹어요",
      "url": "https://www.youtube.com/watch?v=KKLkTft7D_8",
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=835"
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
      "source": "https://www.youtube.com/watch?v=wjVAuVVsZ8o"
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
      ]
    },
    {
      "title": "🧸동생에게 장난감을 빌려줄 수 있어요!",
      "url": "https://www.youtube.com/watch?v=uAGLg1GHl7I",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=uAGLg1GHl7I",
      "ages": [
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
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "함께 나눠요!",
      "url": "https://www.youtube.com/watch?v=CSU9Mcyqj-s",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=CSU9Mcyqj-s",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "서로 양보해요⚠️",
      "url": "https://www.youtube.com/watch?v=jFtqvd647ps",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=jFtqvd647ps",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "타요 우리 모두 양보해요! l 타요와 생활습관 배우기 l 사회성 기르기 l 꼬마버스 타요",
      "url": "https://www.youtube.com/watch?v=w2QmzMOV9GM",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=w2QmzMOV9GM",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "베베핀의 새 친구 민지가 이사 왔어요!👧🏻💕",
      "url": "https://www.youtube.com/watch?v=bAH5o_qYPcY",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=bAH5o_qYPcY",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "안녕 안녕 반가워!",
      "url": "https://www.youtube.com/watch?v=k0jAxpi7Bt0",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=k0jAxpi7Bt0",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    }
  ],
  "부모와 잠시 떨어지기": [
    {
      "title": "엄마랑 떨어지기 싫어요 | 주니토니",
      "url": "https://www.youtube.com/watch?v=pSz4JzQeuFc",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=pSz4JzQeuFc"
    },
    {
      "title": "엄마랑 떨어지기 싫어요! | 베베핀 (짧은 영상)",
      "url": "https://www.youtube.com/watch?v=UZELUzO4O6I",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=UZELUzO4O6I"
    },
    {
      "title": "엄마와 떨어지고, 친구를 만나고 | 토리의 첫 유치원",
      "url": "https://www.youtube.com/watch?v=Bd7dzjTuKZE",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=Bd7dzjTuKZE"
    },
    {
      "title": "엄마랑 계속 있고 싶어 | 파파쏭 키즈",
      "url": "https://www.youtube.com/watch?v=aVVoRDyHZBs",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=aVVoRDyHZBs"
    },
    {
      "title": "안녕! 우리 악어 인사해 | 엄마 아빠 조금 있다가 만나요 | 핑크퐁",
      "url": "https://www.youtube.com/watch?v=jfh3kFUpVmY",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=jfh3kFUpVmY"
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
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=835"
    },
    {
      "title": "엄마와 떨어지고, 친구를 만나고 | 토리의 첫 유치원",
      "url": "https://www.youtube.com/watch?v=Bd7dzjTuKZE",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=Bd7dzjTuKZE"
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
      "source": "https://www.youtube.com/watch?v=FnAdvK51bB8"
    },
    {
      "title": "유치원 가는 길 | 김성균동요세상",
      "url": "https://www.youtube.com/watch?v=wXK_h-fuhOs",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=wXK_h-fuhOs"
    },
    {
      "title": "유치원가자송 | 똘똘이 자신감 동요",
      "url": "https://www.youtube.com/watch?v=2Wpf-Ub7SXI",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=2Wpf-Ub7SXI"
    },
    {
      "title": "몬스터 유치원 6 | 유치원 가기 싫어요 1 | 지니키즈",
      "url": "https://www.youtube.com/watch?v=DoJ9jOEOgqw",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=DoJ9jOEOgqw"
    },
    {
      "title": "유치원에 갑니다 | 하늘이와 바다의 율동 동요",
      "url": "https://www.youtube.com/watch?v=1l42fcWlZP4",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=1l42fcWlZP4"
    },
    {
      "title": "친구들 보러 유치원에 갈래요! | 핑크퐁",
      "url": "https://www.youtube.com/watch?v=GLXyFZTl5j8",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=GLXyFZTl5j8"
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
      ]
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
      ]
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
      ]
    }
  ],
  "동물·자연·탈것 등 세상 알기": [
    {
      "title": "펭귄 댄스",
      "url": "https://www.youtube.com/watch?v=L1nHZNMN9gU",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=L1nHZNMN9gU"
    },
    {
      "title": "랄랄라 동물요가",
      "url": "https://www.youtube.com/watch?v=Bb23vL6nOPE",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=Bb23vL6nOPE"
    },
    {
      "title": "핑크퐁 율동 체조 교실 11곡 모음",
      "url": "https://www.youtube.com/watch?v=2SS2flwrLag",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=2SS2flwrLag"
    },
    {
      "title": "티라노사우루스 율동 동요",
      "url": "https://www.youtube.com/watch?v=WGddHP9wTgs",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=WGddHP9wTgs"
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
      "source": "https://www.youtube.com/watch?v=VfCCDfQKYyg"
    },
    {
      "title": "경찰차 · 요이요이 경찰차 출동",
      "url": "https://www.youtube.com/watch?v=pOiX3U0Vp-s",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=pOiX3U0Vp-s"
    },
    {
      "title": "핑크퐁 꼬리가 어디갔지? 동물 꼬리 찾기",
      "url": "https://www.youtube.com/watch?v=WEzFNy-MD3Q",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=WEzFNy-MD3Q"
    },
    {
      "title": "꿀꿀 돼지의 꼬리 찾기 · 종이접기",
      "url": "https://www.youtube.com/watch?v=ZBAtZgSw5gM",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=ZBAtZgSw5gM"
    },
    {
      "title": "꼬리 찾기",
      "url": "https://www.youtube.com/watch?v=U_DXjawVb4U",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=U_DXjawVb4U"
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
      "source": "https://www.youtube.com/watch?v=M2cgndHuG04"
    },
    {
      "title": "동물의 왕 사자 · 핑크퐁 체조 교실",
      "url": "https://www.youtube.com/watch?v=4TSwX7J3zko",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=4TSwX7J3zko"
    },
    {
      "title": "소방차 인기 동요·게임·동화 모음",
      "url": "https://www.youtube.com/watch?v=VtOTs3rBYxU",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=VtOTs3rBYxU"
    },
    {
      "title": "슈퍼 구조대 · 그림자 극장",
      "url": "https://www.youtube.com/watch?v=hIkrMfLR_ys",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=hIkrMfLR_ys"
    },
    {
      "title": "트럭 | 핑크퐁 자동차 동요",
      "url": "https://www.youtube.com/watch?v=SaEYSBF5axM",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=SaEYSBF5axM"
    },
    {
      "title": "운전송 | 핑크퐁 자동차 동요",
      "url": "https://www.youtube.com/watch?v=WZfyoqLdZXA",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=WZfyoqLdZXA"
    },
    {
      "title": "불도저 | 핑크퐁 자동차 동요",
      "url": "https://www.youtube.com/watch?v=RxafXAKeJVg",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=RxafXAKeJVg"
    },
    {
      "title": "소방차 | 핑크퐁 자동차 동요",
      "url": "https://www.youtube.com/watch?v=JnxwbY07jmY",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=JnxwbY07jmY"
    },
    {
      "title": "기차 | 핑크퐁 자동차 동요",
      "url": "https://www.youtube.com/watch?v=ya_B_G4QKAY",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=ya_B_G4QKAY"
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
      ]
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
      ]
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
      ]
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
    }
  ],
  "동물·자연 알아보기": [
    {
      "title": "펭귄 댄스",
      "url": "https://www.youtube.com/watch?v=L1nHZNMN9gU",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=L1nHZNMN9gU"
    },
    {
      "title": "랄랄라 동물요가",
      "url": "https://www.youtube.com/watch?v=Bb23vL6nOPE",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=Bb23vL6nOPE"
    },
    {
      "title": "핑크퐁 율동 체조 교실 11곡 모음",
      "url": "https://www.youtube.com/watch?v=2SS2flwrLag",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=2SS2flwrLag"
    },
    {
      "title": "티라노사우루스 율동 동요",
      "url": "https://www.youtube.com/watch?v=WGddHP9wTgs",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=WGddHP9wTgs"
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
      "source": "https://www.youtube.com/watch?v=WEzFNy-MD3Q"
    },
    {
      "title": "꿀꿀 돼지의 꼬리 찾기 · 종이접기",
      "url": "https://www.youtube.com/watch?v=ZBAtZgSw5gM",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=ZBAtZgSw5gM"
    },
    {
      "title": "꼬리 찾기",
      "url": "https://www.youtube.com/watch?v=U_DXjawVb4U",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=U_DXjawVb4U"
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
      "source": "https://www.youtube.com/watch?v=M2cgndHuG04"
    },
    {
      "title": "동물의 왕 사자 · 핑크퐁 체조 교실",
      "url": "https://www.youtube.com/watch?v=4TSwX7J3zko",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=4TSwX7J3zko"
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
    },
    {
      "title": "추석 맞이 달 송",
      "url": "https://www.youtube.com/watch?v=v8SegKRCvk0",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPeXHiv7gjfu_I8SQk0Pzhw",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
    }
  ],
  "자동차·기차·탈것 알아보기": [
    {
      "title": "요이요이 경찰차 체조",
      "url": "https://www.youtube.com/watch?v=VfCCDfQKYyg",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=VfCCDfQKYyg"
    },
    {
      "title": "경찰차 · 요이요이 경찰차 출동",
      "url": "https://www.youtube.com/watch?v=pOiX3U0Vp-s",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=pOiX3U0Vp-s"
    },
    {
      "title": "소방차 인기 동요·게임·동화 모음",
      "url": "https://www.youtube.com/watch?v=VtOTs3rBYxU",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=VtOTs3rBYxU"
    },
    {
      "title": "슈퍼 구조대 · 그림자 극장",
      "url": "https://www.youtube.com/watch?v=hIkrMfLR_ys",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=hIkrMfLR_ys"
    },
    {
      "title": "트럭 | 핑크퐁 자동차 동요",
      "url": "https://www.youtube.com/watch?v=SaEYSBF5axM",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=SaEYSBF5axM"
    },
    {
      "title": "운전송 | 핑크퐁 자동차 동요",
      "url": "https://www.youtube.com/watch?v=WZfyoqLdZXA",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=WZfyoqLdZXA"
    },
    {
      "title": "불도저 | 핑크퐁 자동차 동요",
      "url": "https://www.youtube.com/watch?v=RxafXAKeJVg",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=RxafXAKeJVg"
    },
    {
      "title": "소방차 | 핑크퐁 자동차 동요",
      "url": "https://www.youtube.com/watch?v=JnxwbY07jmY",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=JnxwbY07jmY"
    },
    {
      "title": "기차 | 핑크퐁 자동차 동요",
      "url": "https://www.youtube.com/watch?v=ya_B_G4QKAY",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=ya_B_G4QKAY"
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
      ]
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
      ]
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
      ]
    }
  ],
  "음악·리듬·율동": [
    {
      "title": "펭귄 댄스",
      "url": "https://www.youtube.com/watch?v=L1nHZNMN9gU",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=L1nHZNMN9gU"
    },
    {
      "title": "랄랄라 동물요가",
      "url": "https://www.youtube.com/watch?v=Bb23vL6nOPE",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=Bb23vL6nOPE"
    },
    {
      "title": "핑크퐁 율동 체조 교실 11곡 모음",
      "url": "https://www.youtube.com/watch?v=2SS2flwrLag",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=2SS2flwrLag"
    },
    {
      "title": "티라노사우루스 율동 동요",
      "url": "https://www.youtube.com/watch?v=WGddHP9wTgs",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=WGddHP9wTgs"
    },
    {
      "title": "요이요이 경찰차 체조",
      "url": "https://www.youtube.com/watch?v=VfCCDfQKYyg",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=VfCCDfQKYyg"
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
      "source": "https://www.youtube.com/watch?v=4TSwX7J3zko"
    },
    {
      "title": "주먹 쥐고 · 율동동요",
      "url": "https://www.youtube.com/watch?v=WIkZRmn2e5s",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=WIkZRmn2e5s"
    },
    {
      "title": "하쿠나 마타타 율동 | 핑크퐁 체조 교실",
      "url": "https://www.youtube.com/watch?v=wwIkwVQPxLg",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=wwIkwVQPxLg"
    },
    {
      "title": "태권 파워 체조",
      "url": "https://www.youtube.com/watch?v=y291Inw4U6Q",
      "language": "ko",
      "source": "https://g-iedu.jge.go.kr/home/board/91?act=read&page=21&write_id=6736"
    },
    {
      "title": "붐칙붐칙 댄싱 로봇",
      "url": "https://www.youtube.com/watch?v=XpOZAybC3EY",
      "language": "ko",
      "source": "https://g-iedu.jge.go.kr/home/board/91?act=read&page=21&write_id=6736"
    },
    {
      "title": "방글방글 얼굴체조",
      "url": "https://www.youtube.com/watch?v=izQXHjVavLo",
      "language": "ko",
      "source": "https://g-iedu.jge.go.kr/home/board/91?act=read&page=21&write_id=6736"
    },
    {
      "title": "바리밥밥 바디송",
      "url": "https://www.youtube.com/watch?v=w6bUAkHOzb4",
      "language": "ko",
      "source": "https://g-iedu.jge.go.kr/home/board/91?act=read&page=21&write_id=6736"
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
    }
  ],
  "소근육·대근육 놀이 따라하기": [
    {
      "title": "펭귄 댄스",
      "url": "https://www.youtube.com/watch?v=L1nHZNMN9gU",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=L1nHZNMN9gU"
    },
    {
      "title": "랄랄라 동물요가",
      "url": "https://www.youtube.com/watch?v=Bb23vL6nOPE",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=Bb23vL6nOPE"
    },
    {
      "title": "핑크퐁 율동 체조 교실 11곡 모음",
      "url": "https://www.youtube.com/watch?v=2SS2flwrLag",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=2SS2flwrLag"
    },
    {
      "title": "티라노사우루스 율동 동요",
      "url": "https://www.youtube.com/watch?v=WGddHP9wTgs",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=WGddHP9wTgs"
    },
    {
      "title": "요이요이 경찰차 체조",
      "url": "https://www.youtube.com/watch?v=VfCCDfQKYyg",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=VfCCDfQKYyg"
    },
    {
      "title": "꿀꿀 돼지의 꼬리 찾기 · 종이접기",
      "url": "https://www.youtube.com/watch?v=ZBAtZgSw5gM",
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
      "source": "https://www.youtube.com/watch?v=4TSwX7J3zko"
    },
    {
      "title": "주먹 쥐고 · 율동동요",
      "url": "https://www.youtube.com/watch?v=WIkZRmn2e5s",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=WIkZRmn2e5s"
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
      "source": "https://www.youtube.com/watch?v=wwIkwVQPxLg"
    },
    {
      "title": "태권 파워 체조",
      "url": "https://www.youtube.com/watch?v=y291Inw4U6Q",
      "language": "ko",
      "source": "https://g-iedu.jge.go.kr/home/board/91?act=read&page=21&write_id=6736"
    },
    {
      "title": "붐칙붐칙 댄싱 로봇",
      "url": "https://www.youtube.com/watch?v=XpOZAybC3EY",
      "language": "ko",
      "source": "https://g-iedu.jge.go.kr/home/board/91?act=read&page=21&write_id=6736"
    },
    {
      "title": "방글방글 얼굴체조",
      "url": "https://www.youtube.com/watch?v=izQXHjVavLo",
      "language": "ko",
      "source": "https://g-iedu.jge.go.kr/home/board/91?act=read&page=21&write_id=6736"
    },
    {
      "title": "바리밥밥 바디송",
      "url": "https://www.youtube.com/watch?v=w6bUAkHOzb4",
      "language": "ko",
      "source": "https://g-iedu.jge.go.kr/home/board/91?act=read&page=21&write_id=6736"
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
      ]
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
      ]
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
      "title": "손가락 놀이 상어 가족",
      "url": "https://www.youtube.com/watch?v=mvYM-KuUx-k",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=mvYM-KuUx-k",
      "ages": [
        "12~24개월",
        "24~36개월",
        "3~5세"
      ]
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
      ]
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
      ]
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
      ]
    }
  ],
  "생활 속 안전": [
    {
      "title": "키키묘묘와 같이 버스예절을 지켜요 | 차례 차례 줄서요",
      "url": "https://www.youtube.com/watch?v=mRQlysrPpGk",
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=835"
    },
    {
      "title": "장난전화 송",
      "url": "https://www.youtube.com/watch?v=yPY9_6nolu8",
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=836"
    },
    {
      "title": "불장난 송",
      "url": "https://www.youtube.com/watch?v=3Dz98b7y768",
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=836"
    },
    {
      "title": "화재 시 행동요령 송",
      "url": "https://www.youtube.com/watch?v=giOh4nnPGCg",
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=836"
    },
    {
      "title": "지진대피 송",
      "url": "https://www.youtube.com/watch?v=agYdSC86bq4",
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=836"
    },
    {
      "title": "고마워요 소방관 송",
      "url": "https://www.youtube.com/watch?v=2ogjz21Fiho",
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=836"
    },
    {
      "title": "화재신고 송",
      "url": "https://www.youtube.com/watch?v=-0OH2K1u9lE",
      "language": "ko",
      "source": "https://www.dolearn.ai/sub/lecture/lecture_detail?idx=836"
    },
    {
      "title": "미끌미끌! 비 오는 날은 더 조심해요! ☔️",
      "url": "https://www.youtube.com/watch?v=Y_LFYTS6TfM",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPnlC-vV9j_qpoSo9s06sCX",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "지하철 탈 때는 뛰면 안 돼요! ❌",
      "url": "https://www.youtube.com/watch?v=MhlQFn6__qU",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPnlC-vV9j_qpoSo9s06sCX",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "에스컬레이터에서는 손잡이를 꼭 잡아요",
      "url": "https://www.youtube.com/watch?v=HJ_tbQ_8EKY",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPnlC-vV9j_qpoSo9s06sCX",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "아기상어 미아 예방송",
      "url": "https://www.youtube.com/watch?v=I1Nz4p42afU",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPnlC-vV9j_qpoSo9s06sCX",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "똑똑똑, 누구세요?",
      "url": "https://www.youtube.com/watch?v=z2IzEkD7zFs",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPnlC-vV9j_qpoSo9s06sCX",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "지진이다!! 모두 안전한 곳으로 대피해요!",
      "url": "https://www.youtube.com/watch?v=deVsTJ2oqvo",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPnlC-vV9j_qpoSo9s06sCX",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "잠깐! 물놀이 준비 운동",
      "url": "https://www.youtube.com/watch?v=hF0bebNvXA0",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPnlC-vV9j_qpoSo9s06sCX",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "앗 뜨거워! 조심해요! 🔥",
      "url": "https://www.youtube.com/watch?v=amC79hcG9zM",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPnlC-vV9j_qpoSo9s06sCX",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "#등원친구 위험한 장난 안 돼 안 돼! ❌",
      "url": "https://www.youtube.com/watch?v=QyhcfcDGRCI",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPnlC-vV9j_qpoSo9s06sCX",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "#등원친구 삑 삑! 마트에서 뛰면 안돼요 🙅‍♀️",
      "url": "https://www.youtube.com/watch?v=-ZuSeDOkRRo",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPnlC-vV9j_qpoSo9s06sCX",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "차에 타면 착! 착! 안전띠",
      "url": "https://www.youtube.com/watch?v=3Ljb9BN1qTw",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPnlC-vV9j_qpoSo9s06sCX",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "친구들과 놀이터에서 재밌게 노는 방법! 알아볼까요?",
      "url": "https://www.youtube.com/watch?v=M9qVfxD32ZE",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPnlC-vV9j_qpoSo9s06sCX",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "미아 예방송",
      "url": "https://www.youtube.com/watch?v=hwYBC7WrSm4",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPnlC-vV9j_qpoSo9s06sCX",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "아기상어 안전벨트송",
      "url": "https://www.youtube.com/watch?v=dNo1rbKSxy8",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPnlC-vV9j_qpoSo9s06sCX",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "물놀이 안전송",
      "url": "https://www.youtube.com/watch?v=yATUGvIOyh0",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPnlC-vV9j_qpoSo9s06sCX",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "만지면 안 돼! 야외 안전송",
      "url": "https://www.youtube.com/watch?v=mDwKYFlaDoE",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPnlC-vV9j_qpoSo9s06sCX",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "에스컬레이터 탈 때! 실내 안전송",
      "url": "https://www.youtube.com/watch?v=3dNhwQ4Fsh8",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPnlC-vV9j_qpoSo9s06sCX",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "안전왕 핑크퐁 특공대",
      "url": "https://www.youtube.com/watch?v=urMOQdxHurE",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPnlC-vV9j_qpoSo9s06sCX",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "교통 안전송",
      "url": "https://www.youtube.com/watch?v=9ojZ5jPh1bg",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPnlC-vV9j_qpoSo9s06sCX",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "생활 안전송",
      "url": "https://www.youtube.com/watch?v=O9I5KHALhtk",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPnlC-vV9j_qpoSo9s06sCX",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "화재 안전송",
      "url": "https://www.youtube.com/watch?v=uScNhgxas5k",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLhzBuObIigYPnlC-vV9j_qpoSo9s06sCX",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "불이 났을 때 어떻게 하지?",
      "url": "https://www.youtube.com/watch?v=58Bu4MUhJ-s",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLiQujxowuLQfwUOXZPIQ3-W-4imVpnSaX",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "벌이 나타났을 때는 어떻게 하지?",
      "url": "https://www.youtube.com/watch?v=NZ1EqfwFK_4",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLiQujxowuLQfwUOXZPIQ3-W-4imVpnSaX",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "지진이 났을 때는 어떻게 하지?",
      "url": "https://www.youtube.com/watch?v=xFYLziDTsLE",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLiQujxowuLQfwUOXZPIQ3-W-4imVpnSaX",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "비 오는 날은 어떻게 하지?",
      "url": "https://www.youtube.com/watch?v=VX7_0Qc0Fuc",
      "language": "ko",
      "source": "https://www.youtube.com/playlist?list=PLiQujxowuLQfwUOXZPIQ3-W-4imVpnSaX",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "횡단보도송",
      "url": "https://www.youtube.com/watch?v=IPo0CE4GbVQ",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=IPo0CE4GbVQ",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    },
    {
      "title": "딩동댕유치원 - 놀이터에서 지켜야 할 약속_#001",
      "url": "https://www.youtube.com/watch?v=4UJugv416Ds",
      "language": "ko",
      "source": "https://www.youtube.com/watch?v=4UJugv416Ds",
      "ages": [
        "24~36개월",
        "3~5세"
      ]
    }
  ]
};
