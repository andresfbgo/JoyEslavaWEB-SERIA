import{initAgenda}from"./agenda.js";import{initRadio}from"./radio.js";import{initChat}from"./chat.js";import{setLang}from"./i18n.js";
let lang=localStorage.getItem("joy-lang")||"es";setLang(lang);
document.getElementById("langToggle").onclick=e=>{lang=lang==="es"?"en":"es";setLang(lang);e.target.textContent=lang==="es"?"EN":"ES";};
initAgenda();initRadio();initChat();
// Menú
fetch("data/menu.json").then(r=>r.json()).then(m=>{const box=document.getElementById("menuList");
 [...m.combinados,...m.otros].forEach(x=>{const p=document.createElement("p");p.textContent=x.name+" — "+x.price+" €";box.append(p);});
 const n=document.createElement("p");n.className="note";n.textContent=m.nota;box.append(n);});
// Vídeos: botón Reproducir, carga bajo demanda (arreglo iPhone)
const VIDEOS=["La Beata · Domingo de Gloria","BellaqueoLab","Latido Latino","Cocoteo FM","Nochebuena","Nochevieja","Palcos","Teatro Eslava"];
const vg=document.getElementById("videoGrid");
VIDEOS.forEach((title,n)=>{const c=document.createElement("article");c.className="card";const h=document.createElement("h3");h.textContent=title;
 const v=document.createElement("video");v.preload="none";v.playsInline=true;v.controls=true;v.style.width="100%";
 const b=document.createElement("button");b.type="button";b.textContent="Reproducir";
 b.onclick=()=>{document.querySelectorAll("video").forEach(x=>{if(x!==v)x.pause();});
  if(!v.src)v.src="assets/videos/video-"+(n+1)+".mp4";b.textContent="Cargando…";v.load();
  const watchdog=setTimeout(()=>{b.textContent="Reintentar";},5000);
  v.play().then(()=>{clearTimeout(watchdog);b.textContent="Reproducir";}).catch(()=>{clearTimeout(watchdog);b.textContent="Reintentar";});};
 c.append(h,v,b);vg.append(c);});
// Mapa 2D: 54 mesas
const tm=document.getElementById("tableMap");
for(let n=1;n<=54;n++){const s=document.createElement("span");s.textContent=n<=18?"P"+n:n<=36?"1"+String(n-18).padStart(2,"0"):"2"+String(n-36).padStart(2,"0");tm.append(s);}
// Vista 3D esquemática en canvas (sin librerías externas)
const cv=document.getElementById("room3d"),ctx=cv.getContext("2d");
ctx.strokeStyle="#c9a45c";ctx.fillStyle="#f3ead9";ctx.font="16px serif";
ctx.strokeRect(160,60,400,240);ctx.strokeRect(210,20,300,40);ctx.fillText("ESCENARIO",310,45);
ctx.fillText("PISTA",340,190);ctx.fillText("PALCOS P1",60,190);ctx.fillText("PALCOS P2",600,190);
for(let n=0;n<54;n++){const x=180+(n%9)*40,y=90+Math.floor(n/9)*34;ctx.beginPath();ctx.arc(x,y,9,0,7);ctx.stroke();}
// Copiar solicitud VIP / compartir plan
const vipText="Hola, quiero una mesa VIP en Joy Eslava. Noche: __ · Personas: __ · Zona: pista/palco/escenario.";
document.getElementById("copyVip").onclick=async()=>{const f=document.getElementById("copyFeedback");
 try{await navigator.clipboard.writeText(vipText);f.textContent="Copiado.";}catch{f.textContent=vipText;}};
document.getElementById("sharePlan").onclick=async()=>{const text="Plan Joy Eslava: entradas en site.fourvenues.com/es/andresfbgo · Mesas WhatsApp 658 275 490";
 if(navigator.share){try{await navigator.share({title:"Joy Eslava",text});}catch{}}else{await navigator.clipboard.writeText(text);document.getElementById("copyFeedback").textContent="Copiado.";}};
// Mapa externo solo al tocar (sin rastreadores al abrir)
document.getElementById("loadMap").onclick=()=>{const f=document.createElement("iframe");
 f.src="https://www.google.com/maps?q=Calle+del+Arenal+11+Madrid&output=embed";f.loading="lazy";
 f.style.width="100%";f.style.height="320px";f.style.border="0";f.title="Mapa Joy Eslava";
 document.getElementById("mapSlot").replaceChildren(f);};
