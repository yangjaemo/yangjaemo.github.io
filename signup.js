// =============================================
// signup.js : 회원가입 페이지에서만 쓰는 JavaScript
//  - 입력칸 옆에 검사 결과 바로 보여주기 (초록 = 통과, 빨강 = 다시 확인)
//  - 가입 완료되면 "○○님 환영합니다!" 보여주기
// =============================================

// ----- 1. 필요한 요소 찾아두기 -----
var form = document.getElementById("signupForm");

var userid = document.getElementById("userid");
var pw = document.getElementById("pw");
var pw2 = document.getElementById("pw2");
var email = document.getElementById("email");
var food = document.getElementById("food");
var cook = document.getElementById("cook");
var agree = document.getElementById("agree");

var idMsg = document.getElementById("idMsg");
var pwMsg = document.getElementById("pwMsg");
var pw2Msg = document.getElementById("pw2Msg");
var emailMsg = document.getElementById("emailMsg");
var foodMsg = document.getElementById("foodMsg");
var cookValue = document.getElementById("cookValue");
var agreeMsg = document.getElementById("agreeMsg");
var submitMsg = document.getElementById("submitMsg");


// ----- 2. 메시지를 보여주는 함수 -----
// 초록 글씨 (통과)
function showOk(msgBox, text) {
  msgBox.innerHTML = "✔ " + text;
  msgBox.className = "msg ok";
}

// 빨간 글씨 (다시 확인)
function showError(msgBox, text) {
  msgBox.innerHTML = "✖ " + text;
  msgBox.className = "msg error";
}

// 회색 글씨 (도움말)
function showHelp(msgBox, text) {
  msgBox.innerHTML = text;
  msgBox.className = "msg";
}


// ----- 3. 칸마다 검사하는 함수 (통과하면 true, 아니면 false) -----

// 아이디 : 영문과 숫자만, 4~12자
function checkId() {
  var id = userid.value;

  if (id.length == 0) {
    showError(idMsg, "아이디를 입력해 주세요");
    return false;
  }

  // 한 글자씩 꺼내서 영문 또는 숫자인지 확인
  for (var i = 0; i < id.length; i++) {
    var c = id[i];
    var isLetter = (c >= "a" && c <= "z") || (c >= "A" && c <= "Z");
    var isNumber = (c >= "0" && c <= "9");

    if (!isLetter && !isNumber) {
      showError(idMsg, "영문과 숫자만 쓸 수 있어요");
      return false;
    }
  }

  if (id.length < 4 || id.length > 12) {
    showError(idMsg, id.length + "자 (4~12자로 입력해 주세요)");
    return false;
  }

  showOk(idMsg, id.length + "자 사용 가능");
  return true;
}

// 비밀번호 : 8자 이상
function checkPw() {
  if (pw.value.length < 8) {
    showError(pwMsg, "8자 이상 입력해 주세요 (지금 " + pw.value.length + "자)");
    return false;
  }

  showOk(pwMsg, "사용할 수 있는 비밀번호예요");
  return true;
}

// 비밀번호 확인 : 위의 비밀번호와 같은지
function checkPw2() {
  if (pw2.value.length == 0) {
    showError(pw2Msg, "비밀번호를 한 번 더 입력해 주세요");
    return false;
  }

  if (pw2.value != pw.value) {
    showError(pw2Msg, "비밀번호가 일치하지 않아요");
    return false;
  }

  showOk(pw2Msg, "비밀번호가 일치해요");
  return true;
}

// 이메일 : 안 써도 되지만, 쓴다면 @가 있어야 함
function checkEmail() {
  if (email.value.length == 0) {
    emailMsg.innerHTML = "";
    return true;
  }

  if (email.value.indexOf("@") == -1) {
    showError(emailMsg, "이메일에 @가 빠졌어요");
    return false;
  }

  showOk(emailMsg, "좋아요");
  return true;
}

// 약관 동의 : 꼭 체크해야 함
function checkAgree() {
  if (agree.checked == false) {
    showError(agreeMsg, "약관에 동의해야 가입할 수 있어요");
    return false;
  }

  showOk(agreeMsg, "동의했어요");
  return true;
}


// ----- 4. 이벤트 연결하기 -----

// [이벤트] keyup : 아이디 칸에서 키보드 키를 눌렀다 뗄 때마다 실행
// → 글자 수를 세고 바로 검사
userid.addEventListener("keyup", function () {
  checkId();
});

// [이벤트] focus : 비밀번호 칸을 클릭해서 입력을 시작할 때 실행
// → 도움말 보여주기
pw.addEventListener("focus", function () {
  showHelp(pwMsg, "8자 이상 입력해 주세요");
});

// [이벤트] blur : 비밀번호 칸에서 다른 곳으로 빠져나갈 때 실행
// → 다 쓴 비밀번호 검사
pw.addEventListener("blur", function () {
  checkPw();

  // 비밀번호를 고쳤다면, 이미 써 둔 비밀번호 확인도 다시 검사
  if (pw2.value.length > 0) {
    checkPw2();
  }
});

// [이벤트] keyup : 비밀번호 확인 칸에서 키를 눌렀다 뗄 때마다 실행
// → 위의 비밀번호와 같은지 바로 검사
pw2.addEventListener("keyup", function () {
  checkPw2();
});

// [이벤트] blur : 이메일 칸에서 빠져나갈 때 실행
email.addEventListener("blur", function () {
  checkEmail();
});

// [이벤트] change : 좋아하는 음식 선택이 바뀌었을 때 실행
food.addEventListener("change", function () {
  if (food.value == "") {
    foodMsg.innerHTML = "";
  } else if (food.value == "kimchi") {
    showOk(foodMsg, "김치찜! 저도 김치찜 전문가예요 🍲");
  } else {
    showOk(foodMsg, "좋은 선택이에요!");
  }
});

// [이벤트] input : 요리 실력 슬라이더를 움직이는 동안 계속 실행
// → 지금 점수와 등급을 옆에 보여주기
cook.addEventListener("input", function () {
  var score = cook.value;
  var level;

  if (score <= 3) {
    level = "초보";
  } else if (score <= 7) {
    level = "중수";
  } else {
    level = "고수";
  }

  cookValue.innerHTML = score + "점 · " + level;
});

// [이벤트] change : 약관 동의 체크박스를 체크하거나 풀 때 실행
agree.addEventListener("change", function () {
  checkAgree();
});

// [이벤트] submit : '가입하기' 버튼을 눌러 폼을 보낼 때 실행
// → 모든 칸을 검사해서 통과하면 환영 메시지 보여주기
form.addEventListener("submit", function (event) {

  // 폼이 실제로 서버에 전송되지 않게 막기 (GitHub Pages에는 받을 서버가 없음)
  event.preventDefault();

  // 모든 칸 검사 (빨간 글씨가 한꺼번에 다 보이도록 하나씩 따로 실행)
  var okId = checkId();
  var okPw = checkPw();
  var okPw2 = checkPw2();
  var okEmail = checkEmail();
  var okAgree = checkAgree();

  if (okId && okPw && okPw2 && okEmail && okAgree) {
    // 모두 통과 → 입력한 아이디로 환영 메시지 만들기
    document.getElementById("welcomeTitle").innerHTML = "🎉 " + userid.value + "님 환영합니다!";
    document.getElementById("welcomeBox").style.display = "block";
    document.getElementById("formBox").style.display = "none";
    window.scrollTo(0, 0);
  } else {
    showError(submitMsg, "빨간 글씨가 있는 칸을 다시 확인해 주세요");
  }
});


// ----- 5. HTML 속성 방식 이벤트에서 부르는 함수 -----

// [이벤트] reset : '다시 작성' 버튼을 눌렀을 때 실행
// → signup.html의 <form onreset="resetMessages()"> 에서 부름 (HTML 속성 방식)
function resetMessages() {
  idMsg.innerHTML = "";
  pwMsg.innerHTML = "";
  pw2Msg.innerHTML = "";
  emailMsg.innerHTML = "";
  foodMsg.innerHTML = "";
  agreeMsg.innerHTML = "";
  submitMsg.innerHTML = "";
  cookValue.innerHTML = "5점 · 중수";   // 슬라이더가 처음 값(5)으로 돌아가므로 글씨도 맞춰줌
}
