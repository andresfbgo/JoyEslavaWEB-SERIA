export async function initAgenda(){
 const events=await(await fetch("data/events.json")).json();
 const box=document.getElementById("events"),filters=document.getElementById("filters");
 const sessions=["all",...new Set(events.map(e=>e.session))];
 function render(f){box.innerHTML="";events.filter(e=>f==="all"||e.session===f).forEach(e=>{
  const c=document.createElement("article");c.className="card";
  const d=document.createElement("p");d.className="date";d.textContent=e.date+" · "+e.time;
  const h=document.createElement("h3");h.textContent=e.name;
  const a=document.createElement("a");a.className="btn gold";a.href=e.url;a.target="_blank";a.rel="noopener noreferrer";a.textContent="Entradas aquí";
  c.append(d,h,a);box.append(c);});
  if(!box.children.length)box.textContent="Sin noches publicadas en esta sesión.";}
 sessions.forEach(s=>{const b=document.createElement("button");b.type="button";b.textContent=s;b.setAttribute("aria-pressed",s==="all");
  b.onclick=()=>{filters.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed","false"));b.setAttribute("aria-pressed","true");render(s);};filters.append(b);});
 render("all");
 const next=events.find(e=>new Date(e.date+"T23:59:59")>new Date());
 const cd=document.getElementById("countdown");
 if(next&&cd)cd.textContent="Próxima noche: "+next.name+" · "+next.date+" · "+next.time;
}
