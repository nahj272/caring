// 공통 검색창: 메인, 렌트카, 최저가 숙소에서 같이 씀 (스타일은 css/search.css)
// 사용법: const searchBar = createSearchBar(form요소, { 문구와 옵션, onSubmit });

const SEARCH_ICONS = {
  place: "./images/main/pin_ser.png",
  start: "./images/main/day_ser.png",
  end: "./images/main/return_day.png",
};

// 날짜 → 2026-10-02
function toDateString(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

// 2026-10-02 → 그날 0시 (new Date("2026-10-02")는 세계 표준시 기준이라 직접 만듦)
function parseDate(value) {
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y, m - 1, d);
}

// 2026-10-02 → 2026.10.02 (금)
function toDisplayDate(value) {
  const week = "일월화수목금토"[parseDate(value).getDay()];
  return `${value.replaceAll("-", ".")} (${week})`;
}

// 2026-10-02 + 1일 → 2026-10-03
function addDays(value, days) {
  const date = parseDate(value);
  date.setDate(date.getDate() + days);
  return toDateString(date);
}

function createSearchBar(form, options) {
  const {
    placeText = "대여장소 검색",
    startText = "대여 날짜",
    endText = "반납 날짜",
    placeRequired = true, // false면 장소를 비워도 검색됨
    suggestions = [], // 장소 칸에 추천할 지역 이름
    onSubmit,
  } = options;

  const listId = `${form.id}Places`;
  const dateField = (name, text) => `
    <label class="search-field">
      <img src="${SEARCH_ICONS[name]}" alt="">
      <input type="text" class="search-${name}" placeholder="${text}" aria-label="${text}" readonly>
      <input type="date" class="date-picker" data-picker="${name}" tabindex="-1" aria-hidden="true">
    </label>`;

  form.noValidate = true;
  form.innerHTML = `
    <label class="search-field search-place">
      <img src="${SEARCH_ICONS.place}" alt="">
      <input type="text" class="search-keyword" placeholder="${placeText}" aria-label="${placeText}"
        ${suggestions.length ? `list="${listId}"` : ""}>
      ${suggestions.length ? `<datalist id="${listId}">${suggestions.map((s) => `<option value="${s}"></option>`).join("")}</datalist>` : ""}
    </label>
    ${dateField("start", startText)}
    ${dateField("end", endText)}
    <button type="submit" class="search-submit">최저가 가격비교 시작</button>`;

  const place = form.querySelector(".search-keyword");
  const start = form.querySelector(".search-start");
  const end = form.querySelector(".search-end");
  const startPicker = form.querySelector('[data-picker="start"]');
  const endPicker = form.querySelector('[data-picker="end"]');

  // 고른 날짜를 칸에 보여주고, 끝 날짜는 시작 다음 날부터만 고르게 함
  function syncDates() {
    const today = toDateString(new Date());
    startPicker.min = today;
    if (startPicker.value && startPicker.value < today) startPicker.value = "";

    endPicker.min = addDays(startPicker.value || today, 1);
    if (endPicker.value && endPicker.value < endPicker.min) endPicker.value = "";

    start.value = startPicker.value ? toDisplayDate(startPicker.value) : "";
    end.value = endPicker.value ? toDisplayDate(endPicker.value) : "";
  }

  function setError(input, isError) {
    input.closest(".search-field").classList.toggle("is-error", isError);
    input.setAttribute("aria-invalid", isError);
  }

  function openPicker(picker) {
    if (picker.showPicker) {
      picker.showPicker();
    } else {
      picker.focus(); // showPicker를 지원하지 않는 옛 브라우저
      picker.click();
    }
  }

  // 날짜 칸을 누르거나(아이콘 포함) 엔터·스페이스를 치면 달력이 열림
  [
    [start, startPicker],
    [end, endPicker],
  ].forEach(([input, picker]) => {
    input.addEventListener("click", () => openPicker(picker));
    input.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      openPicker(picker);
    });
    picker.addEventListener("change", () => {
      syncDates();
      if (input.value) setError(input, false);
    });
  });

  place.addEventListener("input", () => setError(place, false));

  function getValues() {
    return {
      place: place.value.trim(),
      start: startPicker.value,
      end: endPicker.value,
    };
  }

  // 값을 넣어 줌 (넘기지 않은 값은 그대로 둠, 잘못된 날짜는 빈칸이 됨)
  function setValues(values) {
    if (values.place != null) place.value = values.place;
    if (values.start != null) startPicker.value = values.start;
    if (values.end != null) endPicker.value = values.end;
    syncDates();
    [place, start, end].forEach((input) => input.value && setError(input, false));
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const required = placeRequired ? [place, start, end] : [start, end];
    required.forEach((input) => setError(input, !input.value.trim()));

    const firstEmpty = required.find((input) => !input.value.trim());
    if (firstEmpty) {
      firstEmpty.focus();
      return;
    }
    onSubmit(getValues());
  });

  syncDates();
  return { getValues, setValues };
}
