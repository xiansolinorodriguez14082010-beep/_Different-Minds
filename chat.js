const rooms={
 audhd:{en:["AuDHD","Explore experiences that can overlap between autism and ADHD."],es:["AuDHD","Explora experiencias que pueden coincidir entre autismo y TDAH."]},
 adhd:{en:["ADHD / TDAH","Exchange experiences around attention, energy and organisation."],es:["TDAH / ADHD","Comparte experiencias sobre atención, energía y organización."]},
 autism:{en:["Autism","Talk about sensory experiences, communication, routines and interests."],es:["Autismo","Habla sobre experiencias sensoriales, comunicación, rutinas e intereses."]},
 gifted:{en:["Giftedness","Share learning experiences, interests and educational challenges."],es:["Altas capacidades","Comparte experiencias de aprendizaje, intereses y retos educativos."]},
 general:{en:["General","Meet the community and talk about everyday life."],es:["General","Conoce a la comunidad y habla sobre el día a día."]}
};
const copy={
 en:{
  back:"All rooms",community:"COMMUNITY",planned:"A community in preparation",rooms:"ROOMS",autism:"Autism",gifted:"Giftedness",general:"General",privateGroups:"Private groups",privateNote:"Moderated invitation-only groups are planned for a later stage.",plannedStatus:"Planned",backToHub:"← Back to chat home",roomLabel:"COMMUNITY ROOM",notOpen:"Not open yet",languageChannels:"LANGUAGE CHANNELS",chooseLanguage:"Choose a language space",fiveLanguages:"5 planned",roomBeingPrepared:"THIS ROOM IS BEING PREPARED",nothingHere:"A space for future conversations.",emptyDescription:"There are no messages here yet. We are designing the rooms first; real conversations will only begin when accounts, privacy, safety tools and active moderation are ready.",previewOnly:"Room preview · not live",safetyTitle:"Your safety comes first.",safetyText:"This is a visual prototype. There are no accounts, messages, uploads or private conversations. Please don't share personal information here.",footer:"Educational information only. Community chat is not open yet.",selected:"Selected",channelPending:"This language space is planned and is not open yet."
 },
 es:{
  back:"Todas las salas",community:"COMUNIDAD",planned:"Una comunidad en preparación",rooms:"SALAS",autism:"Autismo",gifted:"Altas capacidades",general:"General",privateGroups:"Grupos privados",privateNote:"Más adelante se prevén grupos moderados con invitación.",plannedStatus:"Prevista",backToHub:"← Volver al inicio del chat",roomLabel:"SALA DE LA COMUNIDAD",notOpen:"Aún no abierta",languageChannels:"CANALES POR IDIOMA",chooseLanguage:"Elige un espacio por idioma",fiveLanguages:"5 previstos",roomBeingPrepared:"ESTA SALA ESTÁ EN PREPARACIÓN",nothingHere:"Un espacio para futuras conversaciones.",emptyDescription:"Todavía no hay mensajes. Primero estamos diseñando las salas; las conversaciones reales solo empezarán cuando estén preparados las cuentas, la privacidad, las herramientas de seguridad y la moderación activa.",previewOnly:"Vista previa · no está activa",safetyTitle:"Tu seguridad es lo primero.",safetyText:"Esto es un prototipo visual. No hay cuentas, mensajes, archivos ni conversaciones privadas. No compartas aquí información personal.",footer:"Información educativa. El chat comunitario aún no está abierto.",selected:"Seleccionado",channelPending:"Este espacio por idioma está previsto, pero todavía no está abierto."
 }
};
let language=localStorage.getItem("dm-chat-language")||"en";
if(!["en","es"].includes(language)) language="en";
const params=new URLSearchParams(window.location.search);
const roomId=params.get("room")||"general";
const room=rooms[roomId]||rooms.general;
function applyLanguage(){
 document.documentElement.lang=language;
 document.querySelectorAll("[data-copy]").forEach(el=>{
  const key=el.dataset.copy;
  if(copy[language][key]) el.textContent=copy[language][key];
 });
 const channelNotice=document.getElementById("channelNotice");
 if(channelNotice) channelNotice.textContent=(document.querySelector("[data-language].active")?.textContent.trim()||"English")+" · "+copy[language].channelPending;
 const details=room[language]||room.en;
 document.getElementById("roomTitle").textContent=details[0];
 document.getElementById("roomDescription").textContent=details[1];
 document.getElementById("chatLangBtn").textContent=language==="en"?"EN / ES":"ES / EN";
}
document.querySelectorAll("[data-room-link]").forEach(link=>{
 link.classList.toggle("active",link.dataset.roomLink===roomId);
 if(link.dataset.roomLink===roomId) link.setAttribute("aria-current","page");
});
document.getElementById("chatLangBtn").addEventListener("click",()=>{
 language=language==="en"?"es":"en";
 localStorage.setItem("dm-chat-language",language);
 applyLanguage();
});
document.querySelectorAll("[data-language]").forEach(button=>{
 button.addEventListener("click",()=>{
  document.querySelectorAll("[data-language]").forEach(item=>item.classList.toggle("active",item===button));
  const pending=document.getElementById("channelNotice");
  if(pending) pending.textContent=button.textContent.trim()+" · "+copy[language].channelPending;
 });
});
applyLanguage();
