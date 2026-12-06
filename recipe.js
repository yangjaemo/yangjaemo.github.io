// =============================================
// recipe.js : 레시피 페이지에서만 쓰는 JavaScript
//  - 조리 순서를 누르면 완료 표시(체크 + 줄 긋기)
//  - 레시피마다 몇 단계 끝났는지 따로 세어서 보여주기
// =============================================

// 레시피 카드 4개 전부 찾기
// querySelectorAll : CSS 선택자(.recipe)와 같은 방법으로 요소를 한꺼번에 찾음
var cards = document.querySelectorAll(".recipe");
var resetSteps = document.getElementById("resetSteps");


// 카드 하나의 진행 상황(예: 2 / 3)을 세서 보여주는 함수
function updateCard(card) {
  var steps = card.querySelectorAll("li");          // 이 레시피의 조리 순서
  var doneCount = card.querySelectorAll("li.done").length;  // 그중 끝낸 단계
  var count = card.querySelector(".step-count");    // 제목 옆 숫자 자리

  if (doneCount == steps.length) {
    // 이 레시피의 단계를 다 끝냄 → 카드에 완성 표시
    count.innerHTML = "🎉 완성!";
    card.className = "card half recipe cooked";
  } else {
    count.innerHTML = doneCount + " / " + steps.length;
    card.className = "card half recipe";
  }
}


// 카드 하나에 들어 있는 조리 순서에 이벤트 연결하는 함수
// (카드마다 따로 불러야 각 순서가 자기 카드를 기억함)
function setupCard(card) {
  var steps = card.querySelectorAll("li");

  for (var i = 0; i < steps.length; i++) {

    // [이벤트] click : 조리 순서 한 줄을 클릭했을 때 실행
    // → 안 한 단계면 완료 표시, 이미 완료한 단계면 다시 원래대로
    steps[i].addEventListener("click", function () {
      if (this.className == "done") {
        this.className = "";
      } else {
        this.className = "done";
      }

      updateCard(card);
    });
  }
}

// 카드 4개에 각각 연결하기
for (var k = 0; k < cards.length; k++) {
  setupCard(cards[k]);
}


// [이벤트] click : '처음부터 다시' 버튼을 클릭했을 때 실행
// → 모든 레시피의 완료 표시 지우기
resetSteps.addEventListener("click", function () {
  for (var k = 0; k < cards.length; k++) {
    var steps = cards[k].querySelectorAll("li");

    for (var i = 0; i < steps.length; i++) {
      steps[i].className = "";
    }

    updateCard(cards[k]);
  }
});
