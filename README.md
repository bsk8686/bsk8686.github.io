# 라인,결 LINE.GYEOL — 공식 홈페이지

충북 충주시 성서동, 1인 프라이빗 반영구 스튜디오 **라인,결**의 공식 홈페이지입니다.
순수 HTML/CSS/JS로 만들어져 있어 **GitHub Pages 같은 무료 정적 호스팅에 폴더째 올리면 바로 동작**합니다.

## 파일 구성

```
website/
├─ index.html                 홈페이지 (한국어 문구가 기본으로 들어 있음)
├─ robots.txt                 검색엔진 수집 안내
├─ sitemap.xml                사이트맵 (주소 확정 후 수정)
├─ README.md                  이 문서
└─ assets/
   ├─ style.css               디자인 (색·타이포·반응형)
   ├─ i18n.js                 6개 언어 문구 (ko / en / zh-CN / ja / zh-TW / vi)
   ├─ main.js                 언어 전환·예약 문구 생성·갤러리 확대
   ├─ exterior.jpg            매장 외관
   ├─ interior.jpg            내부 인테리어
   ├─ bed.jpg                 시술 베드
   ├─ ba-brows-1221.jpg       14P 머신 헤어스트록 시술 전·후 (실제 고객)
   ├─ ba-brows-1223-side.jpg  14P 머신 헤어스트록 측면 전·후 (실제 고객)
   ├─ ba-brows-1223-client2.jpg 초자연눈썹 시술 전·후 (실제 고객)
   ├─ ba-residue-blue.jpg     푸른 눈썹 잔흔제거 전·후 (실제 고객)
   ├─ ba-residue-brow.jpg     눈썹 잔흔제거 전·후 (실제 고객)
   ├─ ba-residue-eyeliner.jpg 아이라인 잔흔제거 전·후 (실제 고객)
   ├─ 5d-silicone.jpg         5D 실리콘 눈썹 결
   ├─ logo.jpg                로고
   ├─ director.jpg            대표 원장 백수경 프로필 사진
   ├─ director-placeholder.svg 원장님 사진 자리 (예비용, 현재 쓰지 않음)
   └─ favicon.svg             파비콘
```

## 공개하기 (GitHub Pages)

1. GitHub에 저장소를 만들고 이 `website` 폴더의 **안쪽 내용 전체**를 올립니다.
2. 저장소 → Settings → Pages → Source를 `Deploy from a branch`, 브랜치 `main` / 폴더 `/ (root)`로 지정합니다.
3. 잠시 뒤 `https://<아이디>.github.io/<저장소이름>/` 주소로 열립니다.
   (저장소 이름을 `<아이디>.github.io`로 만들면 주소가 `https://<아이디>.github.io/`가 됩니다.)
4. 주소가 정해지면 아래 3곳의 `https://linegyeol.github.io/` 를 실제 주소로 바꿔 주세요.
   - `index.html`의 `<link rel="canonical">` 와 hreflang 6줄
   - `index.html`의 `og:url`, `og:image`, `twitter:image`
   - `index.html`의 JSON-LD(`BeautySalon`) 안 `"url"`, `"image"`, `"logo"`, `"@id"`, `"hasMap"`
   - `robots.txt`의 `Sitemap:` 주소, `sitemap.xml`의 `<loc>` 주소

## 자주 고치는 곳

| 바꾸고 싶은 것 | 위치 |
|---|---|
| 원장님 사진 | `assets/director.jpg` 를 같은 이름으로 덮어쓰면 됩니다. (아치 틀 비율 600:760) |
| 시술 가격 | `index.html`의 가격 섹션(금액·기타 안내·리뷰 이벤트)과 `assets/i18n.js`의 `price.*`·`menu*`·`guide*`·`rv*` 문구를 6개 언어 함께 수정 |
| 문구 수정 | `assets/i18n.js` (같은 key를 6개 언어에서 함께 고치면 됩니다) |
| 카카오톡·인스타 링크 | `index.html`의 `https://pf.kakao.com/_XxhFvX/chat`, `https://ig.me/m/line.gyeol` |
| 전화번호·주소·영업시간 | `index.html` + `assets/i18n.js`의 `loc.*` 문구 |
| 색감·서체 | `assets/style.css` 맨 위 `:root` 변수 |

## 확인된 동작

- 언어 선택기(KO·EN·简·日·繁·VI) 클릭 시 페이지 전체 문구·제목·설명(meta)이 즉시 바뀝니다.
- 첫 방문 시 브라우저 언어를 감지하고, `?lang=en` 같은 주소로도 언어를 고정할 수 있습니다. 선택은 브라우저에 기억됩니다.
- 간단 예약 문의: 시술·날짜·시간·성함·연락처를 고르면 **한국어+영어 문의 문구**가 자동으로 만들어지고, `카톡으로 문의`·`문구 복사`·`인스타 DM 열기` 버튼으로 바로 보낼 수 있습니다.
- 카카오톡 1:1 채팅·인스타그램 DM으로 바로 연결되는 버튼(상단·예약 섹션·모바일 하단 바).
- 갤러리 사진 클릭 시 확대 보기(ESC·바깥 클릭으로 닫힘).
- 모바일(360px)~데스크톱(1440px) 가로 스크롤 없이 반응형.
- 구글 지도 삽입 + "구글 지도로 열기" 링크, 주소 복사 버튼.

## 아직 남은 일

- 공개 주소(도메인) 확정 후 canonical·OG·sitemap 주소 갱신
- 구글 서치 콘솔·네이버 서치어드바이저에 사이트 등록(주소 확정 후)
