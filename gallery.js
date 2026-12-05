// =============================================
// gallery.js : 사진 갤러리 페이지에서만 쓰는 JavaScript
//  - 사진에 마우스를 올리면 커지고 테두리 생기기
//  - 사진을 누르면 화면이 어두워지면서 가운데에 크게 보기
//  - 크게 보기 화면을 누르면 닫기
// =============================================

// 필요한 요소 찾아두기
var overlay = document.getElementById("overlay");       // 어두운 배경
var bigImg = document.getElementById("bigImg");         // 크게 보이는 사진
var bigCaption = document.getElementById("bigCaption"); // 크게 볼 때 사진 설명

// 갤러리 사진들 (class="gallery-img"인 사진 4장)
var photos = document.getElementsByClassName("gallery-img");

// 사진 4장에 하나씩 이벤트 연결하기
for (var i = 0; i < photos.length; i++) {

  // [이벤트] mouseover : 사진 위에 마우스를 올렸을 때 실행
  // → 사진을 살짝 키우고 연두색 테두리 보여주기
  photos[i].addEventListener("mouseover", function () {
    this.style.transform = "scale(1.05)";
    this.style.boxShadow = "0 0 0 4px #9ccb3b";
  });

  // [이벤트] mouseout : 사진에서 마우스가 벗어났을 때 실행
  // → 원래 모습으로 되돌리기
  photos[i].addEventListener("mouseout", function () {
    this.style.transform = "";
    this.style.boxShadow = "";
  });

  // [이벤트] click : 사진을 클릭했을 때 실행
  // → 누른 사진(this)을 어두운 화면 가운데에 크게 보여주기
  photos[i].addEventListener("click", function () {
    bigImg.src = this.src;           // 누른 사진의 파일 주소를 그대로 가져오기
    bigImg.alt = this.alt;
    bigCaption.innerHTML = this.alt; // 사진의 alt 글을 설명으로 보여주기
    overlay.style.display = "block";
  });
}

// [이벤트] click : 어두운 화면(크게 보기)을 클릭했을 때 실행
// → 크게 보기 닫기
overlay.addEventListener("click", function () {
  overlay.style.display = "none";
});
