(function(){
const P=window.PROFILE,$=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ext='target="_blank" rel="noopener noreferrer"';
const lg=(k,n)=>`<img class="lg" src="assets/logos/${k}.svg" alt="${esc(n||k)}">`;
const NAMES={powerbi:"Power BI",ga4:"Google Analytics 4",databricks:"Databricks",tableau:"Tableau",react:"React",typescript:"TypeScript",python:"Python"};
if(new URLSearchParams(location.search).get("sum")==="old")document.documentElement.style.setProperty("--sum","#6E6E73");
$("#hero").innerHTML=`<div><h1>${esc(P.name)}</h1><div class="role">${esc(P.role)}</div><p class="sum">${esc(P.summary)}</p>
<div class="btns">${P.cv?`<a class="btn p" href="${esc(P.cv)}" download>Download CV</a>`:`<span class="btn p off" title="CV file not set">Download CV</span>`}
<a class="btn" href="${P.github}" ${ext}>GitHub</a><a class="btn" href="${P.linkedin}" ${ext}>LinkedIn</a><a class="btn" href="#contact">Contact</a></div>
</div>
<div class="side"><div class="portrait"><img src="${esc(P.portrait)}" alt="Ihor Prudkyi"></div><div class="status"><i></i>${esc(P.status)}</div></div>`;
$("#tech").innerHTML=window.TECH.map(([n,f])=>`<div class="tile"><span class="ic"><img src="assets/logos/${f.includes(".")?f:f+".svg"}" alt=""></span><span class="cap">${esc(n)}</span></div>`).join("");
$("#skills").innerHTML=window.SKILLS.map(([a,b])=>`<p><b>${a}</b>${esc(b)}</p>`).join("");
$("#grid").innerHTML=window.PROJECTS.map((p,i)=>`<article class="card" data-f="${p.filters.join(" ")}"><a class="shot" ${p.bg?`style="background:${p.bg}"`:""} href="${esc(p.url)}" ${ext} tabindex="-1" aria-hidden="true"><img ${p.fit?`class="${p.fit}"`:""} src="${esc(p.img)}" ${p.local?`data-l="${esc(p.local)}" onerror="if(this.dataset.l){this.src=this.dataset.l;this.dataset.l=''}"`:""} alt="${esc(p.title)} preview"></a>
<div class="body"><div class="cat">${p.logos.map(k=>lg(k,NAMES[k])).join("")}<span>${esc(p.cat)}</span></div><h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p>
<div class="links">${p.links.map(([t,u],j)=>`<a class="go ${j?"sec":""}" href="${esc(u)}" ${ext}>${esc(t)} ↗</a>`).join("")}</div></div></article>`).join("");
const cards=[...document.querySelectorAll(".card")];
const present=window.FILTERS.filter(([k])=>cards.some(c=>c.dataset.f.split(" ").includes(k)));
$("#filters").innerHTML=`<button class="chip on" data-k="all" aria-pressed="true" aria-label="All projects">All</button>`+present.map(([k,n])=>`<button class="chip" data-k="${k}" aria-pressed="false" aria-label="${n}" title="${n}">${lg(k,"")}<span class="nm">${n}</span></button>`).join("");
$("#filters").addEventListener("click",e=>{const b=e.target.closest(".chip");if(!b)return;
 document.querySelectorAll(".chip").forEach(c=>{const on=c===b;c.classList.toggle("on",on);c.setAttribute("aria-pressed",on)});
 const k=b.dataset.k;cards.forEach(c=>c.hidden=!(k==="all"||c.dataset.f.split(" ").includes(k)));});
$("#email").href=P.email;$("#gh").href=P.github;$("#li").href=P.linkedin;
})();
