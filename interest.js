// =============================================
// interest.js : 관심사 페이지에서만 쓰는 JavaScript
//  - '더보기' 버튼을 누르면 자세한 내용 펼치기 / 접기
// =============================================

// 번호(1~4)를 받아서, 그 번호의 버튼과 내용을 연결해 주는 함수
// 예) setupMore(1) → btn1 버튼을 누르면 more1 내용이 펼쳐지고 접힘
function setupMore(num) {
  var btn = document.getElementById("btn" + num);
  var more = document.getElementById("more" + num);

  // [이벤트] click : '더보기' 버튼을 클릭했을 때 실행
  // → 닫혀 있으면 펼치고, 펼쳐져 있으면 접기
  btn.addEventListener("click", function () {
    if (more.style.display == "block") {
      // 지금 펼쳐져 있음 → 접기
      more.style.display = "none";
      btn.innerHTML = "더보기 ▼";
    } else {
      // 지금 접혀 있음 → 펼치기
      more.style.display = "block";
      btn.innerHTML = "접기 ▲";
    }
  });
}

// 카드 4개에 각각 연결하기
setupMore(1);
setupMore(2);
setupMore(3);
setupMore(4);
