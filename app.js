const domains=[
{id:"seguridad",name:"Blue Team",subtitle:"Security operations & incident response",kind:"Experiencia profesional",symbol:"DEFENSE",color:"blue",body:"Prevención, detección, investigación y respuesta en entornos empresariales.",points:[["Detección y monitoreo","Análisis de logs, correlación de alertas, threat hunting y revisión de exposición."],["Protección de endpoint y correo","Seguridad de servidores y estaciones; análisis de amenazas, phishing y suplantación."],["Respuesta y hardening","Investigación de incidentes, contención, endurecimiento y seguimiento de vulnerabilidades."]],tools:["Wazuh","SIEM","Sophos","SentinelOne","Fortinet","EDR","Incident Response"]},
{id:"infraestructura",name:"Infraestructura",subtitle:"Enterprise systems & resilience",kind:"Experiencia profesional",symbol:"SYSTEMS",color:"green",body:"Arquitectura y operación de servidores, virtualización, redes y continuidad de servicios.",points:[["Virtualización y servidores","Administración de VMware, vSAN y servicios Linux y Windows."],["Respaldo y recuperación","Operación de Veeam y almacenamiento de objetos S3; retención y recuperación."],["Redes y acceso seguro","Segmentación, VPN, firewalls y diagnóstico de conectividad."]],tools:["VMware","vSAN","Veeam","Repositorios S3","Linux","Windows Server","Docker"]},
{id:"software",name:"Ingeniería de software",subtitle:"Full Stack & automation",kind:"Experiencia profesional",symbol:"CODE",color:"violet",body:"Desarrollo de aplicaciones, APIs, validaciones y automatización de procesos técnicos.",points:[["Backend","Servicios, lógica de negocio e integración con bases de datos."],["Frontend y QA","Aplicaciones web, flujos de usuario, validaciones y pruebas."],["Automatización","Scripts, consumo de APIs, procesamiento de información y reportes."]],tools:["Python","Java","Spring Boot","TypeScript","Angular","MySQL","REST APIs","Git"]},
{id:"red-team",name:"Red Team",subtitle:"Offensive security & research",kind:"Práctica y especialización",symbol:"RESEARCH",color:"red",body:"Laboratorios controlados, seguridad web, análisis de código y validación de exposición.",points:[["Pentesting web","Práctica de OWASP Top 10 y revisión de vulnerabilidades."],["Reconocimiento y revisión de código","Investigación en sistemas propios o entornos autorizados."],["Laboratorio personal","Simulación de redes, virtualización y pruebas de controles defensivos."]],tools:["OWASP Top 10","Burp Suite","Nmap","Linux","Qubes OS","Whonix"]}
];
const tabs=["inicio","especialidades","proyectos","caso","trayectoria","sobre-mi"];
const filterLabels={todos:"Todos",seguridad:"Blue Team",infraestructura:"Infraestructura",software:"Software","red-team":"Red Team",laboratorio:"Laboratorio"};
const filterKeys=Object.keys(filterLabels);
const categoryColors={seguridad:"blue",infraestructura:"green",software:"violet","red-team":"red",laboratorio:"neutral"};
const routeNames={inicio:"Inicio",especialidades:"Especialidades",proyectos:"Casos de estudio",trayectoria:"Trayectoria","sobre-mi":"Sobre mí"};
const byId=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[ch]);
const tags=t=>t.map(x=>'<span class="tag">'+esc(x)+'</span>').join("");
const getDomain=id=>domains.find(d=>d.id===id);
const categoryName=p=>filterLabels[p.category]||p.label;
const match=(q,s)=>s.toLocaleLowerCase("es").normalize("NFD").replace(/[\u0300-\u036f]/g,"").includes(q.toLocaleLowerCase("es").normalize("NFD").replace(/[\u0300-\u036f]/g,""));
const projectText=p=>[p.title,p.label,p.summary,p.category,categoryName(p),...p.tags,...p.work,...(publicEvidence[p.id]||[])].join(" ");
const categoryArt=(p)=>'<div class="case-art" data-project-art="' + esc(p.id) + '" data-color="'+categoryColors[p.category]+'" aria-hidden="true"><div class="art-grid"></div><span class="art-line"></span><span class="art-core">'+esc(p.symbol)+'</span><span class="art-line"></span></div>';
const labExamples={"soc":["Correlación de intentos de autenticación","python triage.py examples/events.jsonl --threshold 5 --window 300 --output report.json"],"respaldo":["Validación de archivos recuperados","python assurance.py examples/inventory.json --manifest examples/manifest.json --restore-dir examples/restore"],"fullstack":["Consola de casos con API y SQLite","python server.py"],"network":["Verificación de una política de segmentación","python assurance.py examples/inventory.json"],"endpoint":["Reporte mensual de alertas","python report.py examples/alerts.csv --month 2026-06"],"ir":["Triage de registros de seguridad","python triage.py examples/events.jsonl"],"virtual":["Evaluación de capacidad virtual","python assurance.py examples/inventory.json"],"automation":["Automatización de reportes SOC","python report.py examples/alerts.csv --month 2026-06"],"lab":["Auditoría de cabeceras HTTP","python posture.py --headers examples/headers.json"],"linux":["Revisión de baseline del kernel","python baseline.py --fixture examples/sysctl.json"]};
function evidenceCard(p){const e=publicEvidence[p.id],x=labExamples[p.id];if(!e||!x)return "";return '<div class="case-evidence"><span class="case-evidence-label">Ejemplo práctico</span><strong>'+esc(x[0])+'</strong><p>'+esc(e[1])+'</p><a class="case-repo-link" href="https://github.com/crisgtz09/'+esc(e[0])+'" target="_blank" rel="noopener"><span>'+esc(e[0])+'</span><span aria-hidden="true">↗</span></a></div>'}
function projectCard(p,featured=false){return '<article class="case-card '+(featured?"featured-card":"")+'" data-color="'+categoryColors[p.category]+'">'+categoryArt(p)+'<div class="case-body"><div class="case-meta"><span class="category-marker">'+esc(categoryName(p))+'</span><span>'+esc(p.label)+'</span></div><h3><a href="#caso/'+p.id+'">'+esc(p.title)+'</a></h3><p>'+esc(p.summary)+'</p><div class="tags">'+tags(p.tags)+'</div>'+evidenceCard(p)+'<a class="case-bottom" href="#caso/'+p.id+'"><span>Leer caso de estudio</span><span aria-hidden="true">↗</span></a></div></article>'}
function domainCard(d){return '<a class="domain-card" data-color="'+d.color+'" href="#especialidades/'+d.id+'"><div class="domain-top"><span class="domain-number">'+esc(d.symbol)+'</span><span aria-hidden="true">↗</span></div><h3>'+esc(d.name)+'</h3><p>'+esc(d.body)+'</p><span class="domain-kind">'+esc(d.kind)+'</span></a>'}
byId("home-domains").innerHTML=domains.map(domainCard).join("");
byId("featured").innerHTML=["soc","respaldo","fullstack"].map(id=>projectCard(projects.find(p=>p.id===id),true)).join("");
byId("specialties").innerHTML=domains.map(d=>'<article class="specialty" id="domain-'+d.id+'" data-color="'+d.color+'"><div class="specialty-intro"><p class="eyebrow">'+esc(d.kind)+'</p><h2>'+esc(d.name)+'</h2><p class="specialty-sub">'+esc(d.subtitle)+'</p><p>'+esc(d.body)+'</p><a class="text-link" href="#proyectos/'+d.id+'">Ver casos técnicos ↗</a></div><div class="specialty-content"><div class="specialty-points">'+d.points.map(([name,body])=>'<div><h3>'+esc(name)+'</h3><p>'+esc(body)+'</p></div>').join("")+'</div><div class="tags">'+tags(d.tools)+'</div></div></article>').join("");
byId("journey").innerHTML=roles.map((r,i)=>'<article class="job"><div class="job-time"><span class="timeline-dot"></span><span>'+esc(r.period)+'</span></div><div class="job-body"><p class="company">'+esc(r.company)+'</p><h2>'+esc(r.title)+'</h2><ul>'+r.details.map(d=>'<li>'+esc(d)+'</li>').join("")+'</ul>'+(i===0?'<a class="text-link" href="#proyectos/seguridad">Ver trabajo de Blue Team ↗</a>':"")+'</div></article>').join("");
byId("stack").innerHTML=stack.map(([name,items])=>'<article class="stack-group"><h3>'+esc(name)+'</h3><div class="tags">'+tags(items)+'</div></article>').join("");
byId("filters").innerHTML=filterKeys.map(k=>'<button type="button" data-filter="'+k+'" aria-pressed="'+(k==="todos")+'">'+filterLabels[k]+'</button>').join("");
let activePage="inicio",selectedFilter="todos";
function renderProjects(filter=selectedFilter){selectedFilter=filter;const q=byId("project-query").value.trim();const items=projects.filter(p=>(filter==="todos"||p.category===filter)&&(!q||match(q,projectText(p))));byId("projects").innerHTML=items.length?items.map(p=>projectCard(p)).join(""):'<div class="empty"><h3>No hay resultados.</h3><p>Prueba con otro término o modifica la categoría.</p><button type="button" id="clear-filters" class="secondary">Limpiar filtros</button></div>';byId("result-count").textContent=items.length+" "+(items.length===1?"caso":"casos");document.querySelectorAll("[data-filter]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.filter===filter)))}
function renderCase(id){const p=projects.find(x=>x.id===id);if(!p){byId("case-detail").innerHTML='<div class="page-heading"><h1>Caso no encontrado<span>.</span></h1><a class="text-link" href="#proyectos">Volver a proyectos ↗</a></div>';return}const domain=getDomain(p.category);const same=projects.filter(x=>x.category===p.category&&x.id!==p.id);const related=(same.length?same:projects.filter(x=>x.id!==p.id)).slice(0,2);byId("case-detail").innerHTML='<div class="case-detail-header" data-color="'+categoryColors[p.category]+'"><a class="back-link" href="#proyectos/'+p.category+'">← Volver a '+esc(categoryName(p))+'</a><div class="case-detail-grid"><div><p class="eyebrow">'+esc(p.label)+'</p><h1>'+esc(p.title)+'<span>.</span></h1><p class="case-lead">'+esc(p.summary)+'</p><div class="tags">'+tags(p.tags)+'</div></div>'+categoryArt(p)+'</div></div><div class="case-study-layout"><article class="case-study"><section><p class="eyebrow">Contexto</p><h2>El problema técnico.</h2><p>'+esc(p.context)+'</p></section><section><p class="eyebrow">Implementación y operación</p><h2>Trabajo realizado.</h2><ul class="work-steps">'+p.work.map((x,i)=>'<li><span class="step-index">'+(i+1)+'</span><p>'+esc(x)+'</p></li>').join("")+'</ul></section><section><p class="eyebrow">Criterio profesional</p><h2>Enfoque.</h2><p>'+esc(p.focus)+'</p></section>'+(publicEvidence[p.id]?'<section><p class="eyebrow">Laboratorio reproducible</p><h2>Código y pruebas.</h2><p>'+esc(publicEvidence[p.id][1])+'</p><h3>'+esc(labExamples[p.id][0])+'</h3><p>Ejecuta este ejemplo desde el repositorio:</p><pre class="evidence-command"><code>'+esc(labExamples[p.id][1])+'</code></pre><p>Implementación independiente con datos sintéticos, no documentación ni código de producción.</p><a class="secondary" href="https://github.com/crisgtz09/'+esc(publicEvidence[p.id][0])+'" target="_blank" rel="noopener">'+esc(publicEvidence[p.id][0])+' ↗</a></section>':'')+'</article><aside class="case-aside"><h2>Ficha técnica</h2><dl><dt>Área</dt><dd>'+esc(categoryName(p))+'</dd><dt>Tipo</dt><dd>'+esc(domain?.kind||"Práctica personal")+'</dd><dt>Tecnologías</dt><dd><div class="tags">'+tags(p.tags)+'</div></dd></dl>'+(domain?'<a class="text-link" href="#especialidades/'+p.category+'">Ver especialidad ↗</a>':"")+'</aside></div><section class="block"><div class="section-heading"><div><h2>Otros casos.</h2></div></div><div class="case-grid">'+related.map(p=>projectCard(p)).join("")+'</div></section>';document.title=p.title+" | Cristopher Cárdenas"}
const motionPreference=window.matchMedia("(prefers-reduced-motion: reduce)");
let renderedHash=null, currentTransition=null, routing=false, clickedArt=null;

function readRoute(hash){const [raw,part]=hash.replace(/^#/,"").split("/");return {page:tabs.includes(raw)?raw:"inicio",part}}

function renderRoute(page,part,animate=false){
  const previous=activePage;
  activePage=page;
  document.querySelectorAll("[data-page]").forEach(el=>el.hidden=el.dataset.page!==page);
  document.querySelectorAll("[data-nav]").forEach(el=>{
    const active=el.dataset.nav===(page==="caso"?"proyectos":page);
    active?el.setAttribute("aria-current","page"):el.removeAttribute("aria-current");
  });
  document.title=(routeNames[page]||"Caso de estudio")+" | Cristopher Cárdenas";
  if(page==="inicio")document.title="Cristopher Cárdenas | 0xA471";
  if(page==="proyectos"){
    if(previous!=="proyectos")byId("project-query").value="";
    renderProjects(filterKeys.includes(part)?part:"todos");
  }
  if(page==="caso")renderCase(part);
  if(previous!==page||page==="caso"){
    window.scrollTo({top:0,left:0,behavior:"instant"});
    byId("content").focus({preventScroll:true});
  }
  if(page==="especialidades"&&getDomain(part)){
    byId("domain-"+part).scrollIntoView({behavior:animate||motionPreference.matches?"instant":"smooth",block:"start"});
  }
}

function artIsVisible(el){
  if(!el?.isConnected||el.closest("[hidden]"))return false;
  const {top,bottom,left,right}=el.getBoundingClientRect();
  return bottom>0&&right>0&&top<window.innerHeight&&left<window.innerWidth;
}

function visibleArt(id,selector){
  if(!id)return null;
  return Array.from(document.querySelectorAll(selector)).find(el=>el.dataset.projectArt===id&&artIsVisible(el))||null;
}

document.addEventListener("click",e=>{
  const link=e.target.closest?.('a[href^="#caso/"]');
  if(!link||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  const art=link.closest(".case-card")?.querySelector(".case-art");
  if(art)clickedArt={hash:link.hash,art};
},true);

function route(){
  const hash=location.hash;
  if(routing){
    if(hash!==renderedHash)currentTransition?.skipTransition();
    return;
  }
  if(hash===renderedHash){clickedArt=null;return}
  const {page,part}=readRoute(hash);
  const previous=renderedHash===null?null:readRoute(renderedHash);
  const preferred=clickedArt?.hash===hash?clickedArt.art:null;
  clickedArt=null;
  const apply=animate=>{renderedHash=hash;renderRoute(page,part,animate)};
  currentTransition?.skipTransition();
  if(!previous||(previous.page===page&&page!=="caso")||motionPreference.matches||!document.startViewTransition){
    apply(false);
    return;
  }

  const caseId=page==="caso"?part:previous.page==="caso"?previous.part:null;
  const enteringCase=page==="caso";
  const oldArt=(artIsVisible(preferred)?preferred:null)||visibleArt(caseId,enteringCase?".case-card .case-art":".case-detail-header .case-art");
  let newArt=null;
  if(oldArt)oldArt.dataset.sharedArt="";
  document.documentElement.classList.add("portfolio-transition");
  routing=true;

  const transition=document.startViewTransition(()=>{
    if(oldArt)delete oldArt.dataset.sharedArt;
    apply(true);
    if(oldArt){
      newArt=visibleArt(caseId,enteringCase?".case-detail-header .case-art":".case-card .case-art");
      if(newArt)newArt.dataset.sharedArt="";
    }
  });
  currentTransition=transition;
  const clearArt=()=>{if(newArt)delete newArt.dataset.sharedArt};
  transition.ready.then(clearArt,clearArt);
  transition.updateCallbackDone.then(()=>{
    routing=false;
    if(location.hash!==renderedHash)route();
  },()=>{
    routing=false;
    if(location.hash!==renderedHash)route();
  });
  const finish=()=>{
    if(currentTransition!==transition)return;
    currentTransition=null;
    document.documentElement.classList.remove("portfolio-transition");
  };
  transition.finished.then(finish,finish);
}
byId("filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;location.hash=b.dataset.filter==="todos"?"#proyectos":"#proyectos/"+b.dataset.filter;renderProjects(b.dataset.filter)});
byId("project-query").addEventListener("input",()=>renderProjects());
byId("projects").addEventListener("click",e=>{if(e.target.closest("#clear-filters")){byId("project-query").value="";location.hash="#proyectos";renderProjects("todos")}});
const searchDialog=byId("search-dialog");let searchIndex=0,searchItems=[],returnFocus=null;
const destinations=[["Inicio","#inicio","Página"],["Especialidades","#especialidades","Página"],["Proyectos","#proyectos","Página"],["Trayectoria","#trayectoria","Página"],["Sobre mí","#sobre-mi","Página"],...domains.map(d=>[d.name,"#especialidades/"+d.id,d.kind,d.body+" "+d.tools.join(" ")]),...projects.map(p=>[p.title,"#caso/"+p.id,categoryName(p),projectText(p)])];
function renderSearch(){const q=byId("global-query").value.trim();searchItems=destinations.filter(x=>!q||match(q,x.join(" "))).slice(0,12);searchIndex=0;byId("search-results").innerHTML=searchItems.length?searchItems.map((x,i)=>'<a href="'+x[1]+'" class="command-item" data-result="'+i+'" '+(i===0?'data-active="true"':'')+'><span>'+esc(x[0])+'</span><small>'+esc(x[2])+' ↗</small></a>').join(""):'<p class="search-empty">No se encontraron resultados.</p>'}
function openSearch(){if(searchDialog.open)return;returnFocus=document.activeElement;searchDialog.showModal();byId("global-query").value="";renderSearch();byId("global-query").focus()}
function selectResult(index){if(!searchItems.length)return;searchIndex=(index+searchItems.length)%searchItems.length;document.querySelectorAll("[data-result]").forEach((a,i)=>{if(i===searchIndex){a.dataset.active="true";a.scrollIntoView({block:"nearest"})}else delete a.dataset.active})}
byId("open-search").addEventListener("click",openSearch);byId("close-search").addEventListener("click",()=>searchDialog.close());byId("global-query").addEventListener("input",renderSearch);searchDialog.addEventListener("click",e=>{if(e.target===searchDialog||e.target.closest("[data-result]"))searchDialog.close()});searchDialog.addEventListener("close",()=>{if(returnFocus?.isConnected)returnFocus.focus()});
document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();openSearch()}if(!searchDialog.open)return;if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();selectResult(searchIndex+(e.key==="ArrowDown"?1:-1))}if(e.key==="Enter"&&document.activeElement===byId("global-query")&&searchItems[searchIndex]){e.preventDefault();location.hash=searchItems[searchIndex][1];searchDialog.close()}});
function setTheme(theme){document.documentElement.dataset.theme=theme;byId("theme-icon").textContent=theme==="dark"?"☼":"☾";byId("theme").setAttribute("aria-label",theme==="dark"?"Cambiar a tema claro":"Cambiar a tema oscuro");try{localStorage.setItem("portfolio-theme",theme)}catch{}}
let theme="dark";try{if(localStorage.getItem("portfolio-theme")==="light")theme="light"}catch{}setTheme(theme);byId("theme").addEventListener("click",()=>setTheme(document.documentElement.dataset.theme==="dark"?"light":"dark"));
window.addEventListener("hashchange",route);route();
