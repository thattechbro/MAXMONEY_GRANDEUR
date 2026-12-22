const LOGO="assets/logo.png",PH="assets/jerry-maya.jpg";document.querySelectorAll("[data-l]").forEach(i=>i.src=LOGO);document.querySelectorAll("[data-p]").forEach(i=>i.src=PH);
document.querySelectorAll(".c,.tl>div").forEach((n,i)=>{n.classList.add("rv");n.style.transitionDelay=(i%4)*90+"ms";n.addEventListener("transitionend",()=>n.style.transitionDelay="0s",{once:true})});
document.addEventListener("mousemove",e=>{const c=e.target.closest&&e.target.closest(".c");if(c){const r=c.getBoundingClientRect();c.style.setProperty("--mx",e.clientX-r.left+"px");c.style.setProperty("--my",e.clientY-r.top+"px")}});
const AUD=["audio/forever-full-mix.mp3","audio/free-the-styles.mp3"];
const T=[{t:"Forever (Full Mix)",g:"Official Audio",d:237,s:AUD[0]},{t:"Free the Styles",g:"Official Audio",d:93,s:AUD[1]}];
const $=i=>document.getElementById(i),fmt=s=>Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0");
let i=0,on=false,sim=false,el=0,tm=null;const au=$("au");
function list(){$("list").innerHTML=T.map((k,x)=>`<div class="tr ${x==i?"on":""}" data-i="${x}"><div><b>${k.t}</b><small>Jerry Maya · ${k.g}</small></div><small>${fmt(k.d)}</small></div>`).join("");}
function ui(){$("pp").textContent=on?"❚❚":"▶";$("eq").classList.toggle("p",!on);$("cv").classList.toggle("sp",on);}
function stop(){clearInterval(tm);tm=null}
function runSim(){sim=true;stop();$("note").textContent="Preview mode: add your MP3 files in an audio/ folder to stream the real masters.";tm=setInterval(()=>{if(!on)return stop();el++;if(el>=T[i].d)return go(1);$("ct").textContent=fmt(el);$("sc").value=el/T[i].d*100},1000)}
function load(x,p){i=x;sim=false;el=0;stop();$("tt").textContent=T[i].t;$("du").textContent=fmt(T[i].d);$("ct").textContent="0:00";$("sc").value=0;$("note").textContent="";au.src=T[i].s;au.volume=+$("vl").value;list();p?play():pause()}
function play(){on=true;ui();if(sim)return runSim();au.play().catch(runSim)}
function pause(){on=false;au.pause();stop();ui()}
function go(d){load((i+d+T.length)%T.length,true)}
$("pp").onclick=()=>on?pause():play();$("nx").onclick=()=>go(1);$("pv").onclick=()=>go(-1);
$("list").onclick=e=>{const r=e.target.closest(".tr");if(r)load(+r.dataset.i,true)};
$("vl").oninput=e=>au.volume=+e.target.value;
au.ontimeupdate=()=>{if(sim||!au.duration)return;$("ct").textContent=fmt(au.currentTime);$("du").textContent=fmt(au.duration);$("sc").value=au.currentTime/au.duration*100};
au.onended=()=>go(1);
$("sc").oninput=e=>{const p=e.target.value/100;if(sim){el=Math.floor(p*T[i].d);$("ct").textContent=fmt(el)}else if(au.duration)au.currentTime=p*au.duration};
load(0,false);
$("mb").onclick=()=>$("nv").classList.toggle("o");$("nv").onclick=e=>{if(e.target.tagName=="A")$("nv").classList.remove("o")};
const secs=[...document.querySelectorAll("section[id]")],links=[...document.querySelectorAll("nav a")];
let tk=0;addEventListener("scroll",()=>{if(tk)return;tk=requestAnimationFrame(()=>{tk=0;$("hd").classList.toggle("s",scrollY>30);let c="";secs.forEach(s=>{if(scrollY>=s.offsetTop-160)c=s.id});links.forEach(a=>a.classList.toggle("on",a.getAttribute("href")=="#"+c))});},{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("v");io.unobserve(e.target)}}),{threshold:.08});
document.querySelectorAll(".rv").forEach(n=>io.observe(n));
$("fm").onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),b=encodeURIComponent(`Name: ${f.get("n")}\nEmail: ${f.get("e")}\nType: ${f.get("t")}\nLink: ${f.get("l")}\n\n${f.get("m")}`);
$("ok").style.display="block";$("ok").textContent="Thank you, "+f.get("n")+". Your email app will open so you can send this to our A&R team.";
location.href="mailto:ar@maxmoneygrandeur.com?subject="+encodeURIComponent(f.get("t"))+"&body="+b;e.target.reset()};