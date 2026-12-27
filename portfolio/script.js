const T={ 
fr:{theme:"Changer de thème",n1:"Présentation",n2:"Compétences",n3:"Cursus",n4:"Certifications",n5:"Contact",role:"Étudiant en Ingénierie des Systèmes d’Information · Aspirant expert en cybersécurité",intro:"Diplômé en Informatique (Télécoms & Réseaux), je poursuis mes études à l’Université de Kocaeli, en Turquie. Passionné par les réseaux et la cybersécurité, je cherche à mettre mes compétences en pratique sur des projets innovants, dans un environnement international.",cvgo:"Télécharger mon CV",talk:"Me contacter",a1t:"Parcours",a1:"Du DUT Télécoms & Réseaux à l’École Supérieure Polytechnique de Dakar à l’ingénierie des systèmes d’information en Turquie : une formation tournée vers l’infrastructure et la sécurité.",a2t:"Objectif",a2:"Devenir expert en cybersécurité : protéger les réseaux et les systèmes d’information, en m’appuyant sur une solide base en administration réseau.",a3t:"Hors écran",h2:"Compétences",hl:"Langues",h3:"Cursus et expérience",he:"Formation",hx:"Expérience",hp:"Projets académiques",cvt:"Mon CV complet",cvd:"Parcours, stage et certifications au format PDF.",cvbtn:"⬇ Télécharger le CV (PDF)",h4:"Certifications",h4d:"Cliquez sur un aperçu pour l’agrandir, ou ouvrez le PDF.",pdf:"Voir le PDF",view:"Agrandir l’aperçu",close:"Fermer",h5:"Contact",ct:"Une opportunité, un stage ou une collaboration ? Écrivez-moi.",ft:"Connexion chiffrée, merci de votre visite."},
en:{theme:"Toggle theme",n1:"About",n2:"Skills",n3:"Education",n4:"Certifications",n5:"Contact",role:"Information Systems Engineering student · Aspiring cybersecurity expert",intro:"I hold a DUT in Computer Science (Telecoms & Networks) and now study at Kocaeli University in Turkey. Passionate about networks and cybersecurity, I want to put my skills to work on innovative projects in an international environment.",cvgo:"Download my CV",talk:"Get in touch",a1t:"Background",a1:"From a DUT in Telecoms & Networks at the École Supérieure Polytechnique in Dakar to Information Systems Engineering in Turkey: a path focused on infrastructure and security.",a2t:"Goal",a2:"Become a cybersecurity expert: protect networks and information systems, building on a solid foundation in network administration.",a3t:"Off screen",h2:"Skills",hl:"Languages",h3:"Education & experience",he:"Education",hx:"Experience",hp:"Academic projects",cvt:"My full CV",cvd:"Background, internship and certifications as a PDF.",cvbtn:"⬇ Download CV (PDF)",h4:"Certifications",h4d:"Click a preview to enlarge it, or open the PDF.",pdf:"View PDF",view:"Enlarge preview",close:"Close",h5:"Contact",ct:"An opportunity, an internship or a collaboration? Write to me.",ft:"Encrypted connection, thanks for visiting."}};
const IC={
shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
terminal:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 10l3 2-3 2M13 15h4"/>',
lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3M12 15v2"/>',
key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3M14 9l2 2"/>',
signal:'<path d="M3 9a14 14 0 0118 0M6.5 12.5a9 9 0 0111 0M10 16a4 4 0 014 0"/><circle cx="12" cy="19.5" r="1"/>'};
const root=document.documentElement,$=id=>document.getElementById(id),
tr=v=>Array.isArray(v)?v[root.lang==="en"?1:0]:v,
fill=(id,h)=>{const e=$(id);if(e)e.innerHTML=h},
tl=a=>a.map(r=>`<div><small>${tr(r[0])}</small><h3>${tr(r[1])}</h3><span>${tr(r[2])}</span></div>`).join("");
document.querySelectorAll("svg[data-ic]").forEach(s=>s.innerHTML=IC[s.dataset.ic]);
function render(){
  const t=T[root.lang];
  fill("skills",DATA.skills.map(g=>`<div class="win"><div class="bar"><i></i><i></i><i></i><span>${g.cmd}</span></div><div class="body"><h3>${tr(g.t)}</h3><ul class="ls">${g.items.map(i=>`<li>${tr(i)}</li>`).join("")}</ul></div></div>`).join(""));
  fill("langs",DATA.langs.map(l=>`<div><div class="sk"><span>${tr(l[0])}</span></div><div class="meter"><div style="width:${l[1]}%"></div></div></div>`).join(""));
  fill("edu",tl(DATA.edu));fill("exp",tl(DATA.exp));
  fill("acad",DATA.acad.map(a=>`<li>${tr(a)}</li>`).join(""));
  fill("hobbies",DATA.hobbies.map(h=>`<span>${tr(h)}</span>`).join(""));
  fill("links",DATA.contact.map(c=>{const x=`<em>${c[0]} ›</em> ${tr(c[1])}`;return c[2]?`<a class="line" href="${c[2]}" rel="noopener">${x}</a>`:`<div class="line">${x}</div>`}).join(""));
  fill("certs",DATA.certs.map((c,i)=>`<article class="win cert"><button class="pv" data-i="${i}" aria-label="${t.view} : ${c.name}"><img src="${c.img}" alt="${c.name}" loading="lazy"></button><div class="body"><h3>${c.name}</h3><small>${c.by} · ${c.year}</small><p>${tr(c.d)}</p><a class="btn o" href="${c.pdf}" target="_blank" rel="noopener">${t.pdf}</a></div></article>`).join(""));
  document.querySelectorAll(".pv").forEach(b=>{
    const c=DATA.certs[b.dataset.i],im=b.querySelector("img");
    im.onerror=()=>{b.innerHTML=`<div class="ph"><svg class="ic" viewBox="0 0 24 24">${IC.key}</svg></div>`};
    b.onclick=()=>{if(b.querySelector("img")){const lb=$("lb"),g=lb.querySelector("img");g.src=c.imgFull||c.img;g.alt=c.name;lb.showModal()}else window.open(c.pdf,"_blank","noopener")};
  });
  const lb=$("lb");if(lb){$("lbx").setAttribute("aria-label",t.close);lb.onclick=e=>{if(e.target===lb)lb.close()};$("lbx").onclick=()=>lb.close()}
}
function setLang(l){
  root.lang=l;
  document.querySelectorAll("[data-i18n]").forEach(e=>{const v=T[l][e.dataset.i18n];if(v)e.textContent=v});
  document.querySelectorAll("[data-i18n-aria]").forEach(e=>e.setAttribute("aria-label",T[l][e.dataset.i18nAria]));
  $("lfr").setAttribute("aria-pressed",l==="fr");$("len").setAttribute("aria-pressed",l==="en");
  render();
  try{localStorage.setItem("lang",l)}catch(e){}
}
$("lfr").onclick=()=>setLang("fr");
$("len").onclick=()=>setLang("en");
$("tg").onclick=()=>{
  const dark=root.dataset.theme?root.dataset.theme==="dark":!matchMedia("(prefers-color-scheme: light)").matches;
  root.dataset.theme=dark?"light":"dark";
  try{localStorage.setItem("theme",root.dataset.theme)}catch(e){}
};
let l0=null;
try{const t=localStorage.getItem("theme");if(t)root.dataset.theme=t;l0=localStorage.getItem("lang")}catch(e){}
setLang(l0||((navigator.language||"fr").startsWith("fr")?"fr":"en"));
