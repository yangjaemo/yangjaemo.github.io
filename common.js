// =============================================
// common.js : 모든 페이지에서 같이 쓰는 JavaScript
//  - 맨 위로 버튼
//  - 시간대별 인사말 (홈 화면)
// =============================================

// 필요한 요소 찾아두기
var topBtn = document.getElementById("topBtn");
var greeting = document.getElementById("greeting");


// [이벤트] load : 페이지가 모두 열렸을 때 한 번 실행
// → 지금 시간에 맞는 인사말 보여주기
window.addEventListener("load", function () {

  // 인사말 자리는 홈(index.html)에만 있으므로, 없는 페이지에서는 건너뜀
  if (greeting == null) {
    return;
  }

  var hour = new Date().getHours();   // 지금 몇 시인지 (0 ~ 23)
  var message;

  if (hour < 6) {
    message = "🌙 늦은 밤이에요. 식물도 저도 쉬는 시간!";
  } else if (hour < 12) {
    message = "☀️ 좋은 아침이에요! 오늘도 식물에 물 주고 왔어요.";
  } else if (hour < 18) {
    message = "🌿 좋은 오후예요! 광합성하기 딱 좋은 시간이에요.";
  } else {
    message = "🌙 좋은 저녁이에요! 오늘 하루도 수고 많으셨어요.";
  }

  greeting.innerHTML = message;
});


// [이벤트] scroll : 화면을 위아래로 스크롤할 때마다 실행
// → 어느 정도 내려가면 '맨 위로' 버튼 보이기
window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
});


// [이벤트] click : '맨 위로' 버튼을 클릭했을 때 실행
// → 페이지 맨 위로 이동
topBtn.addEventListener("click", function () {
  window.scrollTo(0, 0);
});
