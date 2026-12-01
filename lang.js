/* Ô chọn ngôn ngữ (Google Dịch) - NQG Software Hub, tác giả Nguyễn Quang Giàu */
(function(){
  var L=[["vi","Tiếng Việt","VI"],["en","English","EN"],["zh-CN","中文","中"],["ja","日本語","日"],["ko","한국어","한"],["fr","Français","FR"],["de","Deutsch","DE"],["ru","Русский","RU"],["lo","ລາວ","ລາວ"],["km","ខ្មែរ","ខ្មែរ"],["th","ไทย","TH"]];
  function cur(){var m=document.cookie.match(/googtrans=\/vi\/([^;]+)/);return m?decodeURIComponent(m[1]):"vi"}
  function setC(v){var h=location.hostname,ex="expires=Thu, 01 Jan 1970 00:00:00 GMT";
    ["", ";domain="+h, ";domain=."+h].forEach(function(d){document.cookie="googtrans=;path=/;"+ex+d});
    if(v!=="vi"){document.cookie="googtrans=/vi/"+v+";path=/";}}
  var css=document.createElement("style");
  css.textContent=".nqg-lang{position:relative;flex:none;font-family:inherit}.nqg-lang>button{display:inline-flex;align-items:center;gap:6px;height:40px;padding:0 12px;border-radius:10px;border:1px solid rgba(127,140,170,.35);background:rgba(255,255,255,.08);color:inherit;font:inherit;font-weight:700;font-size:14px;cursor:pointer}.nqg-lang>button:hover{background:rgba(37,84,232,.12)}.nqg-lang svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.nqg-lang ul{position:absolute;right:0;top:46px;min-width:170px;margin:0;padding:6px;list-style:none;background:#fff;color:#0f172a;border:1px solid #e2e8f0;border-radius:12px;box-shadow:0 18px 40px -16px rgba(15,23,42,.45);z-index:999;display:none;max-height:70vh;overflow:auto}.nqg-lang.open ul{display:block}.nqg-lang li button{display:flex;width:100%;justify-content:space-between;gap:10px;padding:8px 10px;border:0;background:none;border-radius:8px;font:inherit;font-size:14.5px;color:inherit;cursor:pointer;text-align:left}.nqg-lang li button:hover,.nqg-lang li button.on{background:#e8eefe;color:#1b43c4;font-weight:700}.nqg-lang small{opacity:.6;font-size:12px}"+
    "body{top:0!important}.skiptranslate iframe,iframe.skiptranslate,#goog-gt-tt,.goog-te-balloon-frame,.goog-te-banner-frame{display:none!important}#google_translate_element{display:none}font{background:none!important;box-shadow:none!important}";
  document.head.appendChild(css);
  var c=cur(),me=L.filter(function(x){return x[0]===c})[0]||L[0];
  var box=document.createElement("div");box.className="nqg-lang notranslate";box.setAttribute("translate","no");
  box.innerHTML='<button type="button" aria-haspopup="true" aria-label="Chọn ngôn ngữ / Language"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/></svg>'+me[2]+'</button><ul>'+
    L.map(function(x){return '<li><button type="button" data-l="'+x[0]+'"'+(x[0]===c?' class="on"':'')+'>'+x[1]+'<small>'+x[2]+'</small></button></li>'}).join("")+'</ul>';
  var b=box.firstChild;
  b.onclick=function(e){e.stopPropagation();box.classList.toggle("open")};
  document.addEventListener("click",function(){box.classList.remove("open")});
  box.querySelectorAll("li button").forEach(function(x){x.onclick=function(){setC(x.getAttribute("data-l"));location.reload()}});
  var t=document.getElementById("themeBtn");
  if(t)t.parentNode.insertBefore(box,t);else{var w=document.querySelector("header .wrap");if(w)w.appendChild(box);else document.body.appendChild(box);}
  if(c!=="vi"){
    var g=document.createElement("div");g.id="google_translate_element";document.body.appendChild(g);
    window.nqgGT=function(){new google.translate.TranslateElement({pageLanguage:"vi",autoDisplay:false},"google_translate_element")};
    var s=document.createElement("script");s.src="https://translate.google.com/translate_a/element.js?cb=nqgGT";document.body.appendChild(s);
  }
})();
