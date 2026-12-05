// =============================================
// home.js : 홈(index.html)에서만 쓰는 JavaScript
//  - 화분을 누를 때마다 씨앗 → 새싹 → 줄기 → 꽃 → 열매로 자라기
//    (하는 일·진로 페이지의 '꿈까지 자라는 5단계'와 같은 순서)
// =============================================

// 필요한 요소 찾아두기
var potBtn = document.getElementById("potBtn");
var plant = document.getElementById("plant");
var stageName = document.getElementById("stageName");
var stageText = document.getElementById("stageText");
var waterCount = document.getElementById("waterCount");

// 단계별 그림, 이름, 설명 (배열의 0번이 1단계)
var icons = ["🌰", "🌱", "🌿", "🌷", "🍎"];
var names = ["1단계 · 씨앗", "2단계 · 새싹", "3단계 · 줄기", "4단계 · 꽃", "5단계 · 열매"];
var texts = [
  "학과 수업으로 디자인 기초를 다지는 중이에요.",
  "식물 괴물 캐릭터들의 모습과 세계관을 만들어요.",
  "3D 모델링을 배우고 첫 번째 피규어를 만들어요.",
  "아트토이 페어에 나가서 제 캐릭터를 알려요.",
  "🎉 드디어 나만의 전시회를 열었어요! (한 번 더 누르면 다시 씨앗부터)"
];

var stage = 0;   // 지금 몇 번째 단계인지 (0 ~ 4)
var water = 0;   // 물 준 횟수


// [이벤트] click : 화분을 클릭했을 때 실행
// → 물 준 횟수를 올리고, 식물을 다음 단계로 키우기
potBtn.addEventListener("click", function () {

  water = water + 1;
  stage = stage + 1;

  // 열매(마지막 단계) 다음에 누르면 다시 씨앗으로
  if (stage > 4) {
    stage = 0;
  }

  // 단계에 맞게 그림, 이름, 설명 바꾸기
  plant.innerHTML = icons[stage];
  stageName.innerHTML = names[stage];
  stageText.innerHTML = texts[stage];
  waterCount.innerHTML = water;

  // 단계가 올라갈수록 식물을 크게 (50px, 62px, 74px ...)
  plant.style.fontSize = (50 + stage * 12) + "px";

  // '뿅' 하고 커졌다가 0.2초 뒤에 원래 크기로
  plant.style.transform = "scale(1.3)";
  setTimeout(function () {
    plant.style.transform = "";
  }, 200);
});
