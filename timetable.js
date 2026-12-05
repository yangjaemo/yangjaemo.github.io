// =============================================
// timetable.js : 시간표 페이지에서만 쓰는 JavaScript
//  - 오늘 요일 세로줄 강조
//  - 오늘 수업 안내 문장
// =============================================

// [이벤트] load : 페이지가 모두 열렸을 때 한 번 실행
// → 오늘 요일을 찾아서 강조하기
window.addEventListener("load", function () {

  var today = new Date().getDay();   // 오늘 요일 번호 (일=0, 월=1, ... 토=6)
  var dayNames = ["일", "월", "화", "수", "목", "금", "토"];

  // 1. 오늘 요일 세로줄과 요일 제목 칸에 이름표(class) 붙이기
  //    → 색은 style.css의 .today-col, .today-head 에서 정함
  document.getElementById("day" + today).className = "today-col";
  document.getElementById("head" + today).className = "today-head";

  // 2. 오늘 수업 안내 문장 만들기
  var message;

  if (today == 1) {
    message = "오늘은 월요일! 18:55에 사진촬영 스튜디오 수업이 있어요 📷";
  } else if (today == 6) {
    message = "오늘은 토요일! 브랜드디자인, UX디자인 사례분석, 인포메이션 디자인 수업이 있어요 💪";
  } else {
    message = "오늘은 " + dayNames[today] + "요일! 오프라인 수업이 없는 날이에요 🌱";
  }

  document.getElementById("todayMsg").innerHTML = message;
});
