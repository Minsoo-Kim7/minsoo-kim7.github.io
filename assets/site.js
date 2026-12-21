/* 이메일 주소를 만들고 복사 버튼을 켭니다.
   JavaScript가 꺼진 브라우저에서도 페이지는 그대로 읽힙니다
   (그때는 index.html에 적어 둔 "… at …" 글자가 그대로 보이고, 복사 버튼은 나오지 않습니다). */
(function () {
  "use strict";

  var link = document.getElementById("email");
  if (!link || !link.dataset.user || !link.dataset.domain) return;

  // 주소를 여기서 조립하므로 HTML 소스에는 주소가 그대로 적혀 있지 않습니다.
  var address = link.dataset.user + "@" + link.dataset.domain;
  link.href = "mailto:" + address;
  link.textContent = address;

  var button = document.getElementById("copy-email");
  if (!button) return;

  var timer;
  function show(text) {
    button.textContent = text;
    window.clearTimeout(timer);
    timer = window.setTimeout(function () { button.textContent = "Copy"; }, 2000);
  }

  // 클립보드를 쓸 수 없을 때: 주소를 선택해 두어 Ctrl+C(맥은 Cmd+C)로 복사할 수 있게 합니다.
  function selectAddress() {
    var range = document.createRange();
    range.selectNodeContents(link);
    var selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    show("Selected");
  }

  button.addEventListener("click", function () {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(address).then(function () { show("Copied"); }, selectAddress);
    } else {
      selectAddress();
    }
  });

  button.setAttribute("aria-live", "polite");
  button.hidden = false;
})();
