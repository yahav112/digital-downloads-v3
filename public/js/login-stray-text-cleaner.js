
(function(){
  function isLoginPage(){
    return location.pathname === "/" ||
           location.pathname.includes("login") ||
           document.title.toLowerCase().includes("login") ||
           document.body.innerText.includes("Login") ||
           document.body.innerText.includes("כניסה");
  }

  function clean(){
    if (!isLoginPage()) return;

    const badTexts = ["\\n", "n\\", "\\ח", "ח\\", "וח", "\\ח\\"];

    Array.from(document.body.childNodes).forEach(function(node){
      if (node.nodeType === Node.TEXT_NODE) {
        const t = (node.nodeValue || "").trim();
        if (badTexts.includes(t) || /^[\\nח/]+$/.test(t)) node.remove();
      }
    });

    document.querySelectorAll("body *").forEach(function(el){
      if (el.id === "language-switcher") return;
      if (el.querySelector("input,button,a,form,select,textarea,img,svg")) return;

      const t = (el.textContent || "").trim();
      if (badTexts.includes(t) || /^[\\nח/]+$/.test(t)) el.remove();
    });
  }

  window.addEventListener("DOMContentLoaded", clean);
  window.addEventListener("load", clean);
  setTimeout(clean, 300);
  setTimeout(clean, 1000);
})();


</div>

<div id="final-terms-footer" style="
position: fixed;
bottom: 12px;
left: 50%;
transform: translateX(-50%);
z-index: 9999;
text-align: center;
">
  <a href="/terms.html" style="
    color:#22d3ee;
    text-decoration:none;
    font-weight:bold;
    font-size:15px;
  ">
    תקנון
  </a>

  <div style="
    margin-top:4px;
    color:#94a3b8;
    font-size:12px;
  ">
    © כל הזכויות שמורות להורדות דיגיטליות
  </div>
</div>
