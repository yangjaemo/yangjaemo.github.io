// =============================================
// career.js : 하는 일·진로 페이지에서만 쓰는 JavaScript
//  - 감정 버튼을 누르면 그 감정의 식물 괴물로 바뀌기
// =============================================

// 필요한 요소 찾아두기
var monster = document.getElementById("monster");
var monsterPlant = document.getElementById("monsterPlant");
var monsterEmotion = document.getElementById("monsterEmotion");
var monsterName = document.getElementById("monsterName");
var monsterText = document.getElementById("monsterText");

var formulaPlant = document.getElementById("formulaPlant");
var formulaEmotion = document.getElementById("formulaEmotion");
var formulaResult = document.getElementById("formulaResult");


// 감정 이름(angry, sad, love)을 받아서 괴물을 바꿔주는 함수
function showMonster(emotion) {

  if (emotion == "angry") {
    monsterPlant.innerHTML = "🌵";
    monsterEmotion.innerHTML = "😡";
    monsterName.innerHTML = "선인장 괴물";
    monsterText.innerHTML = "화가 나면 온몸에 가시가 뾰족뾰족 돋아요!";
    formulaPlant.innerHTML = "🌵 선인장";
    formulaEmotion.innerHTML = "😡 화남";
  } else if (emotion == "sad") {
    monsterPlant.innerHTML = "🌿";
    monsterEmotion.innerHTML = "😢";
    monsterName.innerHTML = "고사리 괴물";
    monsterText.innerHTML = "슬플 때마다 잎이 축 처지고 이슬 눈물을 흘려요.";
    formulaPlant.innerHTML = "🌿 고사리";
    formulaEmotion.innerHTML = "😢 슬픔";
  } else {
    monsterPlant.innerHTML = "🌷";
    monsterEmotion.innerHTML = "😍";
    monsterName.innerHTML = "튤립 괴물";
    monsterText.innerHTML = "설레면 머리 위에 꽃이 활짝 피어나요!";
    formulaPlant.innerHTML = "🌷 튤립";
    formulaEmotion.innerHTML = "💗 설렘";
  }

  formulaResult.innerHTML = "👾 " + monsterName.innerHTML;

  // 감정에 맞는 색으로 바꾸기 (색은 style.css의 .angry, .sad, .love 에서 정함)
  monster.className = "monster " + emotion;
}


// [이벤트] click : 감정 버튼을 클릭했을 때 실행 (버튼 3개)
document.getElementById("angryBtn").addEventListener("click", function () {
  showMonster("angry");
});

document.getElementById("sadBtn").addEventListener("click", function () {
  showMonster("sad");
});

document.getElementById("loveBtn").addEventListener("click", function () {
  showMonster("love");
});
