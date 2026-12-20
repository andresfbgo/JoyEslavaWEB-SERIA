const KEY="radio-joy-v1";
export function spotifyId(v){const m=String(v).match(/(?:track[/:])([A-Za-z0-9]{22})/);return m?m[1]:null;}
export async function initRadio(){
 const seed=await(await fetch("data/stations.json")).json();
 let saved={};try{saved=JSON.parse(localStorage.getItem(KEY)||"{}");}catch{saved={};}
 const stations=seed.map(s=>({...s,tracks:[...s.tracks,...(saved[s.id]||[]).filter(t=>!s.tracks.some(x=>x.spotify===t.spotify))]}));
 let i=0;const name=document.getElementById("stationName"),list=document.getElementById("trackList"),player=document.getElementById("player");
 function save(){const out={};stations.forEach(s=>{out[s.id]=s.tracks.filter(t=>!seed.find(x=>x.id===s.id).tracks.some(y=>y.spotify===t.spotify));});localStorage.setItem(KEY,JSON.stringify(out));}
 function play(t){player.innerHTML="";const f=document.createElement("iframe");f.src="https://open.spotify.com/embed/track/"+t.spotify;f.allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";f.loading="lazy";f.title=t.title+" — "+t.artist;player.append(f);}
 function render(){const s=stations[i];name.textContent=s.name;list.innerHTML="";
  if(!s.tracks.length){const li=document.createElement("li");li.textContent="Sin canciones todavía. Añade la primera.";list.append(li);}
  s.tracks.forEach((t,idx)=>{const li=document.createElement("li");const b=document.createElement("button");b.type="button";b.textContent="▶ "+t.title+" — "+t.artist;b.onclick=()=>play(t);
   const del=document.createElement("button");del.type="button";del.textContent="✕";del.setAttribute("aria-label","Borrar "+t.title);
   del.onclick=()=>{s.tracks.splice(idx,1);save();render();};li.append(b,del);list.append(li);});}
 document.getElementById("prevStation").onclick=()=>{i=(i-1+stations.length)%stations.length;render();};
 document.getElementById("nextStation").onclick=()=>{i=(i+1)%stations.length;render();};
 document.getElementById("radioOff").onclick=()=>{player.innerHTML="";};
 document.getElementById("addTrack").onsubmit=e=>{e.preventDefault();const fd=new FormData(e.target);const id=spotifyId(fd.get("spotify"));
  if(!id){alert("Pega un enlace de Spotify válido.");return;}
  stations[i].tracks.push({title:String(fd.get("title")).slice(0,120),artist:String(fd.get("artist")).slice(0,120),spotify:id});save();e.target.reset();render();};
 render();
}
