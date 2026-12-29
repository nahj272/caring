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

<img src="docs/main.png" alt="리뉴얼한 메인 화면" width="100%" />

## 📋 프로젝트 정보

| 항목 | 내용 |
| --- | --- |
| 기간 | 2026.10.01 ~ 2026.10.06 (약 1주) |
| 팀 구성 | 4명 (UI/UX 디자인 및 담당 화면 퍼블리싱) |
| **담당** | **나혜진 · 메인 페이지 UI/UX 디자인 및 퍼블리싱, README·PPT 작성** |
| 디자인 | <img src="https://img.shields.io/badge/Figma-F24E1E?logo=figma&logoColor=white" alt="Figma" height="20" /> |
| 퍼블리싱 | <img src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white" alt="HTML5" height="20" /> <img src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white" alt="CSS3" height="20" /> <img src="https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript" height="20" /> |
| 협업·배포 | <img src="https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white" alt="GitHub" height="20" /> <img src="https://img.shields.io/badge/GitHub_Pages-222222?logo=githubpages&logoColor=white" alt="GitHub Pages" height="20" /> |

## 🎯 문제와 목표

팀이 함께 정리한 내용입니다. 헤더 디자인은 김소연 님이 맡았습니다.

| 기존 화면의 문제 | 리뉴얼 목표 |
| --- | --- |
| 콘텐츠가 화면 가운데에 몰려 있어 큰 화면에서 정보가 작게 보입니다. | 화면 폭을 넓게 써서 편하게 읽히게 합니다. |
| 검색, 예약 현황, 안내가 비슷한 무게로 나열되어 무엇부터 봐야 할지 모릅니다. | 가장 먼저 할 일인 날짜 선택과 가격 비교에 집중하게 합니다. |
| 배너, SNS, 아이콘, 로고, 8개 메뉴가 헤더에 겹쳐 시선이 흩어집니다. | 헤더를 로고와 핵심 메뉴 4개로 줄입니다. |

## 🎨 담당 화면 : 메인 페이지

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

### 1. 대여 조건 검색
#### 장소와 날짜를 한 줄에서 고르고 바로 비교를 시작합니다.

<img src="docs/search.gif" alt="장소와 날짜를 입력하는 검색바" width="100%" />

- **문제** 검색 영역이 배너 옆에 작게 놓여 있고, 가격비교를 시작하기 전 단계가 많았습니다.
- **디자인** 장소 → 대여 날짜 → 반납 날짜 → 버튼 순서로 한 줄에 놓고, 흰색 박스로 배경과 분리했습니다.
- **빈 칸 안내** 입력하지 않은 칸은 빨간 테두리로 표시해, 어디를 채워야 하는지 바로 보이게 했습니다.

### 2. 메인 슬라이더
#### 배너를 화면 중앙에 크게 두고, 직접 넘기고 멈출 수 있게 했습니다.

<img src="docs/slider.gif" alt="메인 슬라이더 전환" width="100%" />

- **문제** 배너와 검색 영역이 나란히 놓여 서로 시선을 나눠 가졌습니다.
- **디자인** 배너를 위, 검색바를 아래로 나누어 위에서 아래로 읽히게 했습니다.
- **조작** 3초마다 자동으로 넘어가고, 이전·일시정지·다음 버튼을 두었습니다. 배너에 마우스를 올리면 잠시 멈춥니다.

### 3. 제주 날씨 · 이용 고객 · 실시간 예약
#### 기존 서비스의 신뢰 요소는 살리고, 읽기 쉽게 다시 정리했습니다.

- **제주 날씨** 여행 날짜를 정할 때 참고할 수 있도록 7일치 요일과 최고·최저 기온을 추가했습니다.
- **이용 고객** 누적 고객 수를 큰 숫자로 강조하고, 화면에 보일 때 숫자가 올라가게 했습니다.
- **실시간 예약** 글자로만 나열되던 내역을 차종·지점·예약자·상태로 나누고, 한 줄씩 위로 넘어가게 했습니다.

## 🖌️ 디자인 규칙

| 색 | HEX | 역할 |
| --- | --- | --- |
| 파랑 | <img src="docs/colors/0a78ff.svg" alt="파랑 색상" width="40" height="20" /> `#0A78FF` | 헤더, 주요 버튼, 강조 숫자 |
| 연한 파랑 | <img src="docs/colors/dbe7fc.svg" alt="연한 파랑 색상" width="40" height="20" /> `#DBE7FC` | 메인 배너 배경 |
| 글자 | <img src="docs/colors/333333.svg" alt="글자 색상" width="40" height="20" /> `#333333` | 기본 글자 |
| 보조 글자 | <img src="docs/colors/666666.svg" alt="보조 글자 색상" width="40" height="20" /> `#666666` | 설명 |
| 배경 | <img src="docs/colors/edf2f6.svg" alt="배경 색상" width="40" height="20" /> `#EDF2F6` | 페이지 배경 |

- **화면 규격** 1920 × 1080, 콘텐츠 최대 폭 1440px
- **글꼴** Pretendard

## 🔧 개인 개선

팀 프로젝트가 끝난 뒤 개인 저장소에서 따로 개선한 내용입니다. 렌트카와 최저가 숙소는 팀원이 만든 화면에서 검색 부분만 고쳤습니다.

<img src="docs/improve/search_flow.gif" alt="메인에서 고른 장소와 날짜가 렌트카 화면에 채워지는 모습" width="100%" />

| 개선 | 전 | 후 |
| --- | --- | --- |
| 조건 연결 | 렌트카 화면에서 다시 입력 | 고른 장소와 날짜가 채워지고, 날짜가 대여 시간과 가격에 반영 |
| 공통 검색창 | 화면마다 모양과 동작이 다름 | 메인·렌트카·숙소가 검색창 하나를 같이 사용 |
| 메인 배너 | 1100 × 500 | 1280 × 582로 키우고 검색창 위치는 유지 |

<img src="docs/improve/search_compare.jpg" alt="빈칸으로 검색했을 때 렌트카와 숙소 검색창의 개선 전후 비교" width="100%" />

_빈칸으로 검색 버튼을 눌렀을 때의 화면입니다. 채워야 할 칸을 빨간 테두리로 알려줍니다._

화면 점검과 구현에 Claude Code를 활용했고, 개선 방향과 적용 범위는 직접 결정했습니다.

## 💡 배운 점

- 처음 만든 날씨 영역은 요일과 기온이 고정되어 있어 언제 접속해도 같은 날씨가 보였습니다. 여행 날짜를 정할 때 참고하는 정보라 실제 제주 예보로 바꿨고, 디자인할 때 내용이 바뀌는 경우도 같이 생각해야 한다는 것을 배웠습니다.
- 메인 검색창만 볼 때는 몰랐는데, 렌트카 화면으로 넘어가면 고른 장소와 날짜가 사라졌습니다. 화면을 하나씩 보지 말고 이어서 써 봐야 이런 문제를 찾을 수 있다는 것을 배웠습니다.

## 📁 더 보기

<details name="more">
<summary>팀원 역할과 전체 화면</summary>
<br>

| 이름 | 담당 |
| --- | --- |
| **나혜진** ([@nahj272](https://github.com/nahj272)) | 메인 페이지, README·PPT 작성 |
| 권지원 ([@alice207116116-debug](https://github.com/alice207116116-debug)) | 렌트카, 회의 진행 |
| 김미래 ([@mimimiqqq](https://github.com/mimimiqqq)) | 최저가 숙소, 전반적인 Figma 디자인 피드백 |
| 김소연 ([@114soyeon](https://github.com/114soyeon)) | 헤더·푸터, 혜택 및 이벤트, 이용가이드, Git 관리 |

<table>
  <tr>
    <th width="33%">렌트카 (권지원)</th>
    <th width="33%">최저가 숙소 (김미래)</th>
    <th width="33%">혜택 및 이벤트 (김소연)</th>
  </tr>
  <tr>
    <td><img src="docs/cars.png" alt="렌트카 화면" width="100%" /></td>
    <td><img src="docs/stays.png" alt="최저가 숙소 화면" width="100%" /></td>
    <td><img src="docs/event.png" alt="혜택 및 이벤트 화면" width="100%" /></td>
  </tr>
</table>

<table>
  <tr>
    <th width="50%">자주 묻는 질문 (김소연)</th>
    <th width="50%">고객 만족 리뷰 (김소연)</th>
  </tr>
  <tr>
    <td><img src="docs/faq.png" alt="자주 묻는 질문 화면" width="100%" /></td>
    <td><img src="docs/review.png" alt="고객 만족 리뷰 화면" width="100%" /></td>
  </tr>
</table>

</details>

<details name="more">
<summary>정보 구조 (IA)</summary>

```
메인
├─ 렌트카
├─ 최저가 숙소
├─ 혜택 및 이벤트
└─ 이용가이드 ─┬─ 자주 묻는 질문
               └─ 고객 만족 리뷰
```

</details>

<details name="more">
<summary>폴더 구조</summary>

```
caring
├─ index.html   # 메인
├─ cars.html    # 렌트카
├─ stays.html   # 최저가 숙소
├─ event.html   # 혜택 및 이벤트
├─ faq.html     # 자주 묻는 질문
├─ review.html  # 고객 만족 리뷰
├─ css          # 공통 스타일, 화면별 스타일
├─ js           # 공통 기능, 화면별 기능, 차량·질문·리뷰 데이터
├─ images       # 로고, 아이콘, 화면별 이미지
└─ docs         # README 이미지와 GIF
```

</details>

---

_본 저장소는 학습·기획 목적의 팀 프로젝트이며, 원본 서비스의 화면과 캐릭터 저작권은 각 권리자에게 있습니다._
