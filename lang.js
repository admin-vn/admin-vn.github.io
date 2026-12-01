/* Ô chọn ngôn ngữ (Google Dịch) - NQG Software Hub, tác giả Nguyễn Quang Giàu */
(function(){
  var L=[["vi","Tiếng Việt","VI"],["en","English","EN"],["zh-CN","中文","中"],["ja","日本語","日"],["ko","한국어","한"],["fr","Français","FR"],["de","Deutsch","DE"],["ru","Русский","RU"],["lo","ລາວ","ລາວ"],["km","ខ្មែរ","ខ្មែរ"],["th","ไทย","TH"]];

  function star(cx,cy,r,c){var p=[];for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*0.382:r;p.push((cx+rr*Math.cos(a)).toFixed(2)+","+(cy+rr*Math.sin(a)).toFixed(2))}return '<polygon fill="'+c+'" points="'+p.join(" ")+'"/>'}
  function h3(a,b,c){return '<rect width="30" height="20" fill="'+a+'"/><rect y="6.67" width="30" height="6.67" fill="'+b+'"/><rect y="13.33" width="30" height="6.67" fill="'+c+'"/>'}
  var F={
    vi:'<rect width="30" height="20" fill="#DA251D"/>'+star(15,10,6,"#FFFF00"),
    en:'<rect width="30" height="20" fill="#012169"/><path d="M0 0L30 20M30 0L0 20" stroke="#fff" stroke-width="4"/><path d="M0 0L30 20M30 0L0 20" stroke="#C8102E" stroke-width="1.4"/><path d="M15 0v20M0 10h30" stroke="#fff" stroke-width="6"/><path d="M15 0v20M0 10h30" stroke="#C8102E" stroke-width="3.4"/>',
    "zh-CN":'<rect width="30" height="20" fill="#DE2910"/>'+star(5.5,5.5,3.2,"#FFDE00")+star(10.5,2.2,1,"#FFDE00")+star(12.3,4.3,1,"#FFDE00")+star(12.3,7.2,1,"#FFDE00")+star(10.5,9.2,1,"#FFDE00"),
    ja:'<rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="6" fill="#BC002D"/>',
    ko:'<rect width="30" height="20" fill="#fff"/><path d="M10 10a5 5 0 0 1 10 0z" fill="#CD2E3A"/><path d="M10 10a5 5 0 0 0 10 0z" fill="#0047A0"/><path d="M4 3l3 2.5M3 4.5l3 2.5M23 13l3 2.5M24 12l3 2.5M23 7l3-2.5M24 8l3-2.5M4 17l3-2.5M3 15.5l3-2.5" stroke="#000" stroke-width="1"/>',
    fr:'<rect width="30" height="20" fill="#fff"/><rect width="10" height="20" fill="#0055A4"/><rect x="20" width="10" height="20" fill="#EF4135"/>',
    de:h3("#000","#DD0000","#FFCE00"),
    ru:h3("#fff","#0039A6","#D52B1E"),
    th:'<rect width="30" height="20" fill="#A51931"/><rect y="3.33" width="30" height="13.34" fill="#F4F5F8"/><rect y="6.67" width="30" height="6.66" fill="#2D2A4A"/>',
    lo:'<rect width="30" height="20" fill="#CE1126"/><rect y="5" width="30" height="10" fill="#002868"/><circle cx="15" cy="10" r="4" fill="#fff"/>',
    km:'<rect width="30" height="20" fill="#032EA1"/><rect y="5" width="30" height="10" fill="#E00025"/><path d="M10 13.5h10v-1h-1v-2h-1.2v-2l-.8-1.2-.8-2.3-.6-1-.6 1-.8 2.3-.8 1.2v2H12v2h-1z" fill="#fff"/>'
  };
  function flag(k){return '<svg class="fl" viewBox="0 0 30 20" aria-hidden="true">'+(F[k]||"")+'</svg>'}
  function cur(){var m=document.cookie.match(/googtrans=\/vi\/([^;]+)/);return m?decodeURIComponent(m[1]):"vi"}
  function setC(v){var h=location.hostname,ex="expires=Thu, 01 Jan 1970 00:00:00 GMT";
    ["", ";domain="+h, ";domain=."+h].forEach(function(d){document.cookie="googtrans=;path=/;"+ex+d});
    if(v!=="vi"){document.cookie="googtrans=/vi/"+v+";path=/";}}
  var css=document.createElement("style");
  css.textContent=".nqg-lang{position:relative;flex:none;font-family:inherit}.nqg-lang>button{display:inline-flex;align-items:center;gap:6px;height:40px;padding:0 12px;border-radius:10px;border:1px solid rgba(127,140,170,.35);background:rgba(255,255,255,.08);color:inherit;font:inherit;font-weight:700;font-size:14px;cursor:pointer}.nqg-lang>button:hover{background:rgba(37,84,232,.12)}.nqg-lang svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.nqg-lang ul{position:absolute;right:0;top:46px;min-width:170px;margin:0;padding:6px;list-style:none;background:#fff;color:#0f172a;border:1px solid #e2e8f0;border-radius:12px;box-shadow:0 18px 40px -16px rgba(15,23,42,.45);z-index:999;display:none;max-height:70vh;overflow:auto}.nqg-lang.open ul{display:block}.nqg-lang li button{display:flex;width:100%;align-items:center;gap:10px;padding:8px 10px;border:0;background:none;border-radius:8px;font:inherit;font-size:14.5px;color:inherit;cursor:pointer;text-align:left}.nqg-lang li button:hover,.nqg-lang li button.on{background:#e8eefe;color:#1b43c4;font-weight:700}.nqg-lang small{opacity:.6;font-size:12px;margin-left:auto}.nqg-lang svg.fl{width:24px;height:16px;border-radius:3px;box-shadow:0 0 0 1px rgba(0,0,0,.12);stroke:none;flex:none}.nqg-lang>button svg:first-child{display:none}@media (max-width:640px){.nqg-lang>button{padding:0 9px}.nqg-lang>button b{display:none}}"+
    "body{top:0!important}.skiptranslate iframe,iframe.skiptranslate,#goog-gt-tt,.goog-te-balloon-frame,.goog-te-banner-frame{display:none!important}#google_translate_element{display:none}font{background:none!important;box-shadow:none!important}";
  document.head.appendChild(css);
  var c=cur(),me=L.filter(function(x){return x[0]===c})[0]||L[0];
  var box=document.createElement("div");box.className="nqg-lang notranslate";box.setAttribute("translate","no");
  box.innerHTML='<button type="button" aria-haspopup="true" aria-label="Chọn ngôn ngữ / Language"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/></svg>'+flag(me[0])+'<b>'+me[2]+'</b></button><ul>'+
    L.map(function(x){return '<li><button type="button" data-l="'+x[0]+'"'+(x[0]===c?' class="on"':'')+'>'+flag(x[0])+'<span>'+x[1]+'</span><small>'+x[2]+'</small></button></li>'}).join("")+'</ul>';
  var b=box.firstChild;
  b.onclick=function(e){e.stopPropagation();box.classList.toggle("open")};
  document.addEventListener("click",function(){box.classList.remove("open")});
  box.querySelectorAll("li button").forEach(function(x){x.onclick=function(){setC(x.getAttribute("data-l"));location.reload()}});
  var t=document.getElementById("themeBtn");
  var tr=document.querySelector("header .tr");if(t)t.parentNode.insertBefore(box,t);else if(tr)tr.insertBefore(box,tr.firstChild);else{var w=document.querySelector("header .wrap");if(w)w.appendChild(box);else document.body.appendChild(box);}
  if(c!=="vi"){
    var g=document.createElement("div");g.id="google_translate_element";document.body.appendChild(g);
    window.nqgGT=function(){new google.translate.TranslateElement({pageLanguage:"vi",autoDisplay:false},"google_translate_element")};
    var s=document.createElement("script");s.src="https://translate.google.com/translate_a/element.js?cb=nqgGT";document.body.appendChild(s);
  }
})();
