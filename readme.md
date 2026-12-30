<p align="center">
  <img src="images/common/footer_logo.png" alt="돌하루팡 로고" width="280" />
</p>

<h1 align="center">돌하루팡 리뉴얼 (Caring)</h1>

<p align="center">
  <b>여행의 첫 단계, 렌트카 예약을 더 넓고 단순하게</b><br>
  제주 렌트카 가격비교 서비스 돌하루팡의 화면 구조와 정보 위계를 다시 설계한 UX/UI 리뉴얼 프로젝트입니다.
</p>

<p align="center">
  <a href="https://nahj272.github.io/caring/">배포 사이트</a> ·
  <a href="https://github.com/114soyeon/caring">팀 저장소</a> ·
  <a href="https://www.dolharupang.com/cars">원본 사이트</a>
</p>

<p align="center">
  2026.10.01 ~ 2026.10.06 · 4인 팀 프로젝트<br>
  <b>담당 : 메인 페이지 UI/UX 디자인 및 퍼블리싱</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Figma-F24E1E?logo=figma&logoColor=white" alt="Figma" height="20" /> <img src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white" alt="HTML5" height="20" /> <img src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white" alt="CSS3" height="20" /> <img src="https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript" height="20" /> <img src="https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white" alt="GitHub" height="20" /> <img src="https://img.shields.io/badge/GitHub_Pages-222222?logo=githubpages&logoColor=white" alt="GitHub Pages" height="20" />
</p>

<img src="docs/main.png" alt="리뉴얼한 메인 화면" width="100%" />

## 🖌️ 디자인 규칙

먼저 할 일이 눈에 띄고, 나머지 정보는 편하게 읽히도록 정한 규칙입니다.

| 색 | HEX | 역할 |
| --- | --- | --- |
| 파랑 | <img src="docs/colors/0a78ff.svg" alt="파랑 색상" width="40" height="20" /> `#0A78FF` | 헤더, 주요 버튼, 강조 숫자 |
| 연한 파랑 | <img src="docs/colors/dbe7fc.svg" alt="연한 파랑 색상" width="40" height="20" /> `#DBE7FC` | 메인 배너 배경 |
| 글자 | <img src="docs/colors/333333.svg" alt="글자 색상" width="40" height="20" /> `#333333` | 기본 글자 |
| 보조 글자 | <img src="docs/colors/666666.svg" alt="보조 글자 색상" width="40" height="20" /> `#666666` | 설명 |
| 배경 | <img src="docs/colors/edf2f6.svg" alt="배경 색상" width="40" height="20" /> `#EDF2F6` | 페이지 배경 |

| 규칙 | 내용 | 이유 |
| --- | --- | --- |
| 강조색 | 파랑은 헤더, 주요 버튼, 강조 숫자에 사용 | 눌러야 할 곳과 중요한 숫자가 먼저 보이게 |
| 박스 | 검색, 예약 현황을 모서리가 둥근 박스로 묶음 | 정보의 구분이 한눈에 보이게 |
| 글꼴 | Pretendard, 크기와 굵기로 순서 구분 | 제목과 숫자부터 읽히게 |
| 화면 | 1920 × 1080 기준, 콘텐츠 최대 폭 1440px | 큰 화면에서도 글자가 작아 보이지 않게 |

## 👀 보기 편하게 바꾼 점

<table>
  <tr>
    <th width="50%">Before</th>
    <th width="50%">After</th>
  </tr>
  <tr>
    <td><img src="docs/before_main.png" alt="기존 메인 화면" width="100%" /></td>
    <td><img src="docs/after_main.png" alt="리뉴얼한 메인 화면" width="100%" /></td>
  </tr>
</table>

| 기존 화면에서 불편한 점 | 리뉴얼 |
| --- | --- |
| 콘텐츠가 가운데에 몰려 큰 화면에서 정보가 작게 보임 | 화면 폭을 넓게 써서 편하게 읽히게 함 |
| 검색, 예약 현황, 안내가 비슷한 무게로 나열됨 | 배너 → 검색 → 안내 순서로 나누고 검색을 강조함 |
| 배너, SNS, 로고, 8개 메뉴가 헤더에 겹침 | 헤더를 로고와 핵심 메뉴 4개로 줄임 |

### 1. 검색은 한 줄로, 빈칸은 바로 보이게

<img src="docs/search.gif" alt="장소와 날짜를 입력하는 검색바" width="100%" />

- 기존에는 검색 영역이 배너 옆에 작게 있었고, 가격비교를 시작하기 전 단계가 많았습니다.
- 장소 → 대여 날짜 → 반납 날짜 → 버튼을 한 줄에 놓아 순서대로 고르면 바로 비교할 수 있습니다.
- 입력하지 않은 칸은 빨간 테두리로 표시해 어디를 채워야 하는지 알 수 있습니다.

### 2. 배너는 크게, 넘기는 건 사용자가

<img src="docs/slider.gif" alt="메인 슬라이더 전환" width="100%" />

- 나란히 있던 배너와 검색 영역을 위아래로 나누어, 위에서부터 차례로 읽히게 했습니다.
- 3초마다 자동으로 넘어가지만 이전·일시정지·다음 버튼으로 직접 조작할 수 있습니다.
- 배너에 마우스를 올리면 잠시 멈춰 내용을 끝까지 읽을 수 있습니다.

### 3. 안내 정보는 훑어봐도 읽히게

- **제주 날씨** 여행 날짜를 정할 때 참고하도록 7일치 요일과 최고·최저 기온을 보여줍니다.
- **이용 고객** 누적 고객 수를 큰 숫자로 강조했습니다.
- **실시간 예약** 글자로만 나열되던 내역을 차종·지점·예약자·상태로 나누었습니다.

## 🔧 다시 써 보고 고친 점

팀 프로젝트가 끝난 뒤 개인 저장소에서 더 고친 내용입니다. 렌트카와 최저가 숙소는 검색 부분만 고쳤습니다.

<img src="docs/improve/search_flow.gif" alt="메인에서 고른 장소와 날짜가 렌트카 화면에 채워지는 모습" width="100%" />

| 개선 | 전 | 후 |
| --- | --- | --- |
| 조건 연결 | 렌트카 화면에서 다시 입력 | 고른 장소와 날짜가 채워지고, 날짜가 대여 시간과 가격에 반영 |
| 공통 검색창 | 화면마다 모양과 동작이 다름 | 메인·렌트카·숙소가 검색창 하나를 같이 사용 |
| 메인 배너 | 1100 × 500 | 1280 × 582로 키우고 검색창 위치는 유지 |

<img src="docs/improve/search_compare.jpg" alt="빈칸으로 검색했을 때 렌트카와 숙소 검색창의 개선 전후 비교" width="100%" />

_빈칸으로 검색 버튼을 눌렀을 때의 화면입니다._

화면 점검과 구현에 Claude Code를 활용했고, 개선 방향과 적용 범위는 직접 결정했습니다.

## 💡 배운 점

- 처음 만든 날씨 영역은 요일과 기온이 고정되어 있어 언제 접속해도 같은 날씨가 보였습니다. 여행 날짜를 정할 때 참고하는 정보라 실제 제주 예보로 바꿨고, 디자인할 때 내용이 바뀌는 경우도 같이 생각해야 한다는 것을 배웠습니다.
- 메인 검색창만 볼 때는 몰랐는데, 렌트카 화면으로 넘어가면 고른 장소와 날짜가 사라졌습니다. 화면을 하나씩 보지 말고 이어서 써 봐야 이런 문제를 찾을 수 있다는 것을 배웠습니다.

---

_본 저장소는 학습·기획 목적의 팀 프로젝트이며, 원본 서비스의 화면과 캐릭터 저작권은 각 권리자에게 있습니다._
