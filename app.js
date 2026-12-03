// وظائف واجهة يذكّركم - من دون أي قراءة صوتية آلية لصيغ الذكر.
var S={s:0,f:0,c:0};
function sv(){try{localStorage.setItem("dk3",JSON.stringify(S))}catch(e){}}
try{var r=localStorage.getItem("dk3");if(r){var old=JSON.parse(r);S.c=Math.max(0,Math.min(9999999,Number(old.c)||0));S.f=Math.max(0,Math.min(5,Number(old.f)||0));}}catch(e){}
(function(){var s='<svg viewBox="0 0 64 64"><defs><linearGradient id="lgx" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8d6fc4"/><stop offset="1" stop-color="#4b2f86"/></linearGradient></defs>';
for(var i=0;i<14;i++){var a=i/14*6.2832;s+='<circle cx="'+(32+23*Math.cos(a)).toFixed(1)+'" cy="'+(32+23*Math.sin(a)).toFixed(1)+'" r="'+(i%7?3.2:4.4)+'" fill="'+(i%7?'url(#lgx)':'#c39a3b')+'"/>'}
$("lg").innerHTML=s+'<circle cx="32" cy="32" r="12" fill="#f1eafa" stroke="#6f4f9f" stroke-width="1.5"/><path d="M32 39l-1.5-1.4c-4-3.7-6.5-5.9-6.5-8.6 0-2.2 1.7-3.9 3.9-3.9 1.2 0 2.4.6 3.1 1.5.7-.9 1.9-1.5 3.1-1.5 2.2 0 3.9 1.7 3.9 3.9 0 2.7-2.500 4.900-6.500 8.600z" fill="#4b2f86" transform="translate(0 -1)"/></svg>'})();
function lines(a,pair){return a.map(function(l,i){return '<div'+((pair&&i&&i%2==0)?' class="g"':'')+'>'+l+'</div>'}).join("")}
var ACC=["#6bb07a","#7b9ee0","#e3a06c"];
function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;")}
function renderF(){
  var f=F[S.f],h='<span class="tag">من الملف الأصلي</span><h3 class="t" style="font-size:28px">الصيغة '+ORD[S.f]+'</h3>';
  h+='<div class="lines">'+lines(f.t,f.g)+'</div>';
  if(f.n)h+='<div class="note">'+esc(f.n).replace(/\n/g,"<br>")+'</div>';
  (f.x||[]).forEach(function(b,i){
    h+='<div class="blk" style="--a:'+(S.f==4?ACC[i]:"var(--gold)")+'"><h3>'+b[0]+'</h3><div class="lines">'+lines(b[1],S.f==4)+'</div></div>'});
  h+='<h3 class="t" style="margin-top:20px">الدليل</h3><div class="dal">'+f.d.map(function(p){return '<p>'+esc(p)+'</p>'}).join("")+'</div>';
  h+='<div class="row"><button class="pill" id="sh">↗ مشاركة الذكر</button><button class="ghost" id="cp">نسخ النص</button></div>';
  $("fm").innerHTML=h;$("tb").innerHTML="";
  ORD.forEach(function(o,i){var b=document.createElement("button");b.textContent=D(i+1);b.setAttribute("aria-label","صيغة الذكر رقم "+D(i+1));b.setAttribute("role","tab");b.setAttribute("aria-selected",i==S.f);b.onclick=function(){S.f=i;sv();stop();renderF()};$("tb").appendChild(b)});
  function full(){return f.t.join("\n")+(f.x?"\n"+f.x.map(function(b){return b[0]+"\n"+b[1].join("\n")}).join("\n"):"")}
   $("cp").onclick=function(){copyText(full())};
   $("sh").onclick=function(){var t=full()+"\n\nيذكّركم · اذكروا الله يذكركم";if(navigator.share)navigator.share({text:t}).catch(function(){copyText(t)});else copyText(t)};
}
function copyText(t){
  function fallback(){var a=document.createElement("textarea");a.value=t;a.style.cssText="position:fixed;opacity:0;top:0;left:0";document.body.appendChild(a);a.focus();a.select();var ok=false;try{ok=document.execCommand("copy")}catch(e){}a.remove();toast(ok?"تم نسخ النص":"تعذّر النسخ، استخدم المشاركة")};
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(function(){toast("تم نسخ النص")}).catch(fallback)}else fallback();
}
function toast(m){var t=$("ts");t.textContent=m;t.classList.add("on");clearTimeout(toast.h);toast.h=setTimeout(function(){t.classList.remove("on")},3500)}
// Recorded audio is retained for the Qur'anic verse and poem only.
// Synthetic speech for all six dhikr formulas has been completely removed.
function stop(){try{var a=$("av");a.pause();$("vb").textContent="▶ استماع للآية"}catch(e){}}
/* encouragement by milestone */
var T=[[0,["بداية مباركة، جعلها الله في ميزان حسناتك.","خطوات أولى جميلة في طريق الذكر.","ما شاء الله، لسان يذكر وقلب حاضر.","بارك الله في هذه البداية."]],
[50,["ما شاء الله، واصلي هذا الخير.","لسان ذاكر وقلب شاكر.","هنيئًا لك هذه المداومة، ثبّتك الله.","كل ذِكر أجر... وكل تسبيحة كنز"]],
[100,["همة عالية في ذكر الله، بارك الله فيك.","ما أجمل المداومة على ذكر الله!","الذكر يملأ القلب سكينة، فاستمري.","ألا بذكر الله تطمئن القلوب"]],
[500,["مئات من الذكر في ميزانك، تقبّل الله منك.","جعل الله ذكرك نورًا لقلبك.","ثباتك على الذكر نعمة، فاشكري الله عليها.","أنتِ في خير عظيم، فواصلي."]],
[1000,["ألف ذكر وأكثر! تقبّل الله منك وزادك من فضله.","لسان لا يفتر عن ذكر الله، نسأل الله لك الثبات.","ما أعظم هذه المداومة! بارك الله في وقتك.","اللهم اجعل هذا الذكر نورًا لك في الدنيا والآخرة."]],
[5000,["إنجاز عظيم، نسأل الله لك القبول والثبات.","آلاف من الذكر في ميزانك، تقبّل الله منك.","هنيئًا لك هذه الهمة، فاحمدي الله على التوفيق.","جعل الله ذكرك حجة لك يوم القيامة."]]];
var HND={100:"مئة ذكر! هنيئًا لك هذا الإنجاز.",200:"مئتا ذكر، لسان ذاكر وقلب شاكر.",300:"ثلاثمئة ذكر، ما شاء الله.",500:"نصف ألف ذكر! همة عالية، بارك الله فيك.",1000:"ألف ذكر! تقبّل الله منك وزادك من فضله.",2000:"ألفا ذكر، ما أجمل المداومة على ذكر الله!",5000:"خمسة آلاف ذكر! جعل الله ذكرك نورًا لقلبك.",10000:"عشرة آلاف ذكر، إنجاز عظيم، نسأل الله لك القبول والثبات."};
function msg(c){if(c%100===0)return HND[c]||D(c)+" ذكر، هنيئًا لك هذا الإنجاز.";if(c%7===0){var t=T[0];T.forEach(function(x){if(c>=x[0])t=x});return t[1][Math.floor(c/7)%t[1].length]}return""}
function say(m){var s=$("sy");s.textContent=m;s.classList.add("on");clearTimeout(say.h);say.h=setTimeout(function(){s.classList.remove("on")},4200)}
function rc(){var p=S.c===0?0:((S.c-1)%100)+1,t=p/100,a=[11,11,15],b=[246,236,203];
  $("ht").style.fill="rgb("+a.map(function(x,i){return Math.round(x+(b[i]-x)*t)}).join(",")+")";
  $("n").textContent=D(S.c);$("fl").style.height=p+"%"}
var sc="";for(var i=0;i<=10;i++)sc+='<span style="bottom:calc('+i*10+'% )">'+D(i*10)+'</span>';$("sc").innerHTML=sc;
$("rg").onclick=function(){S.c++;if(navigator.vibrate)try{navigator.vibrate(S.c%100===0?[40,30,40]:12)}catch(e){}sv();rc();var m=msg(S.c);if(m)say(m)};
$("rs").onclick=function(){S.c=0;sv();rc()};
var tm=null,RM=["أذكروا الله يذكركم","ألا بذكر الله تطمئن القلوب","لحظة ذكر: سبحان الله وبحمده"];
$("rb").onclick=function(){var b=$("rb");
  if(tm){clearInterval(tm);tm=null;b.textContent="تشغيل التذكير";$("rst").textContent="التذكير متوقف";return}
  var m=+$("ev").value;tm=setInterval(function(){var t=RM[Math.floor(Math.random()*RM.length)];toast(t);try{if(window.Notification&&Notification.permission==="granted"&&location.protocol==="https:")new Notification("يذكّركم",{body:t})}catch(e){}},m*60000);
  b.textContent="إيقاف التذكير";$("rst").textContent="التذكير يعمل كل "+D(m)+" دقيقة"};
$("vb").onclick=function(){var a=$("av");if(!a.paused){a.pause();this.textContent="▶ استماع للآية";return}stop();try{$("au").pause()}catch(e){}a.currentTime=a.ended?0:a.currentTime;a.play().then(function(){$("vb").textContent="■ إيقاف"}).catch(function(){toast("تعذّر تشغيل الصوت")})};
$("av").onended=function(){$("vb").textContent="▶ استماع للآية"};
$("au").onplay=function(){stop()};
function go(i){stop();try{$("au").pause()}catch(e){}S.s=Math.max(0,Math.min(3,i));sv();
  for(var k=0;k<4;k++)$("s"+(k+1)).classList.toggle("on",k===S.s);
  var st=$("st");st.innerHTML="";[0,1,2,3].forEach(function(k){var b=document.createElement("button");b.textContent=D(k+1);if(k===S.s)b.setAttribute("aria-current","step");b.setAttribute("aria-label","صفحة "+D(k+1));b.onclick=function(){go(k)};st.appendChild(b)});
  $("pg").textContent=D(S.s+1)+" من ٤";$("pv").disabled=S.s===0;
  $("nx").textContent=S.s===3?"العودة للبداية":"التالي";document.body.classList.toggle("d3",S.s===2);try{window.scrollTo(0,0)}catch(e){}}
$("nx").onclick=function(){go(S.s===3?0:S.s+1)};$("pv").onclick=function(){go(S.s-1)};$("bk").onclick=function(){go(2)};
$("th").onclick=function(){var r=document.documentElement,d=r.dataset.theme?r.dataset.theme==="dark":matchMedia("(prefers-color-scheme:dark)").matches;r.dataset.theme=d?"light":"dark"};
try{renderF();rc();go(S.s)}catch(error){console.error("Initialization error",error);var ts=$("ts");if(ts){ts.textContent="حدث خطأ في تهيئة الصفحة، يرجى تحديثها";ts.classList.add("on")}}
