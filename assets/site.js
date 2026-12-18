(function () { var copyBtn = document.getElementById("copy-mail"); if (!copyBtn) return;
copyBtn.addEventListener("click", function () {
  var btn = this, mail = btn.getAttribute("data-mail");
  function say(t) { btn.textContent = t; setTimeout(function () { btn.textContent = "Copy address"; }, 2500); }
  function fallback() {
    var ok = false, ta = document.createElement("textarea");
    ta.value = mail; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    if (ok) { say("Copied"); return; }
    var range = document.createRange(), sel = window.getSelection();
    range.selectNodeContents(document.querySelector(".contact-card a.mail"));
    sel.removeAllRanges(); sel.addRange(range);
    say("Press Ctrl+C");
  }
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(mail).then(function () { say("Copied"); }, fallback);
  } else {
    fallback();
  }
});
})();
