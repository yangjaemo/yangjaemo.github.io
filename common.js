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
    message = "🌙 늦은 시간에 와주셨네요.";
  } else if (hour < 12) {
    message = "☀️ 좋은 아침입니다!";
  } else if (hour < 18) {
    message = "🌿 좋은 오후입니다!";
  } else {
    message = "🌙 좋은 저녁입니다. 오늘도 수고하셨어요.";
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


// =============================================
// 마우스를 따라 떨어지는 나뭇잎 효과
//  - 너무 많이 나오지 않게 0.12초에 하나씩만 만들기
//  - 나뭇잎은 클릭을 막지 않음 (style.css의 pointer-events: none)
// =============================================

var leafIcons = ["🍃", "🌿", "🌱"];   // 떨어질 나뭇잎 종류
var lastLeafTime = 0;                 // 마지막으로 나뭇잎을 만든 시각

// [이벤트] mousemove : 마우스를 움직일 때마다 계속 실행
// → 마우스 위치에 나뭇잎 하나를 만들어서 떨어뜨리기
document.addEventListener("mousemove", function (event) {

  // 지금 시각 (1/1000초 단위). 마지막 나뭇잎에서 120 안 지났으면 만들지 않음
  var now = Date.now();
  if (now - lastLeafTime < 120) {
    return;
  }
  lastLeafTime = now;

  // 1. 나뭇잎 요소 새로 만들기
  var leaf = document.createElement("span");
  leaf.className = "leaf";

  // 2. 세 가지 나뭇잎 중 하나를 무작위로 고르기 (0, 1, 2 중 하나)
  var pick = Math.floor(Math.random() * leafIcons.length);
  leaf.innerHTML = leafIcons[pick];

  // 3. 마우스 위치 바로 아래쪽에 놓기 (event.clientX, clientY = 마우스 좌표)
  leaf.style.left = (event.clientX + 8) + "px";
  leaf.style.top = (event.clientY + 8) + "px";

  // 4. 크기도 조금씩 다르게 (14px ~ 21px)
  leaf.style.fontSize = (14 + Math.random() * 7) + "px";

  // 5. 절반은 왼쪽, 절반은 오른쪽으로 흔들리며 떨어지게
  if (Math.random() < 0.5) {
    leaf.className = "leaf leaf-left";
  } else {
    leaf.className = "leaf leaf-right";
  }

  // 6. 화면에 붙이기
  document.body.appendChild(leaf);

  // 7. 떨어지는 동작(1.2초)이 끝나면 지우기 (안 지우면 계속 쌓임)
  setTimeout(function () {
    leaf.remove();
  }, 1200);
});
