export async function initChat(){
 const intents=await(await fetch("data/chat-intents.json")).json();
 const box=document.getElementById("chat"),log=document.getElementById("chatLog");
 document.getElementById("chatOpen").onclick=()=>{box.hidden=!box.hidden;};
 function say(text,who){const p=document.createElement("p");p.textContent=(who==="me"?"Tú: ":"Joy: ")+text;log.append(p);log.scrollTop=log.scrollHeight;}
 document.getElementById("chatForm").onsubmit=e=>{e.preventDefault();const input=document.getElementById("chatInput");const q=input.value.trim().toLowerCase();if(!q)return;
  say(input.value,"me");input.value="";
  const hit=intents.find(x=>x.keywords.some(k=>q.includes(k)));
  say(hit?hit.answer:"No lo sé seguro: WhatsApp 658 275 490.","joy");};
}
