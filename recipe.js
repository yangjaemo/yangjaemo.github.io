// =============================================
// recipe.js : 레시피 페이지에서만 쓰는 JavaScript
//  - 조리 순서를 누르면 완료 표시(체크 + 줄 긋기)
//  - 몇 단계 끝났는지 세어서 보여주기
// =============================================

// 레시피 카드 안의 조리 순서(li) 전부 찾기
// querySelectorAll : CSS 선택자(.recipe li)와 같은 방법으로 요소를 한꺼번에 찾음
var steps = document.querySelectorAll(".recipe li");
var cookProgress = document.getElementById("cookProgress");
var resetSteps = document.getElementById("resetSteps");


// 완료한 단계 수를 세서 보여주는 함수
function updateProgress() {
  var doneCount = document.getElementsByClassName("done").length;

  if (doneCount == steps.length) {
    cookProgress.innerHTML = "🎉 " + doneCount + " / " + steps.length + " 모든 요리 완성!";
  } else {
    cookProgress.innerHTML = doneCount + " / " + steps.length + " 단계 완료";
  }
}


// 조리 순서 하나하나에 이벤트 연결하기
for (var i = 0; i < steps.length; i++) {

  // [이벤트] click : 조리 순서 한 줄을 클릭했을 때 실행
  // → 안 한 단계면 완료 표시, 이미 완료한 단계면 다시 원래대로
  steps[i].addEventListener("click", function () {
    if (this.className == "done") {
      this.className = "";
    } else {
      this.className = "done";
    }

    updateProgress();
  });
}


// [이벤트] click : '처음부터 다시' 버튼을 클릭했을 때 실행
// → 모든 완료 표시 지우기
resetSteps.addEventListener("click", function () {
  for (var i = 0; i < steps.length; i++) {
    steps[i].className = "";
  }

  updateProgress();
});
