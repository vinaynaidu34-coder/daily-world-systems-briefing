const state={reports:[],forecasts:[],activeId:null,query:"",theme:"all"};
const $=s=>document.querySelector(s);
const themeNames={economics:"Economics & geopolitics",technology:"Science & technology",society:"Society & civilization",earth:"Earth, food & trade",policy:"Government & policy",philosophy:"Philosophy & history",synthesis:"Weekly synthesis"};
const formatDate=value=>new Date(value+"T12:00:00").toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"});
function searchable(report){return [report.title,report.summary,report.themeLabel,...(report.tags||[]),...(report.searchTerms||[]),...(report.sources||[]).map(s=>s.title+" "+s.publisher)].join(" ").toLowerCase()}
function filtered(){return state.reports.filter(r=>(state.theme==="all"||r.theme===state.theme)&&(!state.query||searchable(r).includes(state.query)))}
function renderList(){
 const reports=filtered(),list=$("#report-list");
 if(!reports.length){list.innerHTML='<div class="no-results">No briefings match this search. Try a broader topic or another theme.</div>';return}
 list.innerHTML=reports.map(r=>`<button class="report-card ${r.id===state.activeId?"selected":""}" data-id="${r.id}" type="button"><div class="report-card-top"><span class="report-date">${formatDate(r.date)}</span><span class="theme-chip">${r.themeLabel}</span></div><h3>${r.title}</h3><p>${r.summary}</p><div class="report-meta"><span>◷ ${r.readingTime} MIN READ</span><span>${r.statusLabel||"ARCHIVE EDITION"}</span></div></button>`).join("");
 list.querySelectorAll("[data-id]").forEach(button=>button.addEventListener("click",()=>selectReport(button.dataset.id)));
}
function escapeHtml(value){return String(value??"").replace(/[&<>"\']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","\'":"&#39;"}[ch]))}
function sourceSection(report){const sources=(report.sources||[]).filter(s=>/^https?:\/\//i.test(s.url||""));if(!sources.length)return "";return `<section class="archive-panel"><h3>Sources & evidence trail</h3><ul class="source-list">${sources.map(s=>`<li><a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.title)}</a><span>${escapeHtml(s.publisher)} · ${escapeHtml(s.publishedAt||"Publication date not supplied")} · ${escapeHtml(s.evidenceType||"Source")}</span></li>`).join("")}</ul></section>`}
function forecastSection(report){const ids=report.forecastIds||[];const items=state.forecasts.filter(f=>ids.includes(f.id)||f.originReportId===report.id);if(!items.length)return "";return `<section class="archive-panel"><h3>Forecasts to track</h3><div class="forecast-list">${items.map(f=>`<article class="forecast-item"><div class="forecast-top"><strong>${escapeHtml(f.claim)}</strong><span>${escapeHtml(f.status||"OPEN")}</span></div><p>${escapeHtml(f.metric||"Outcome measure not specified")} · Target: ${escapeHtml(f.targetDate||"Date not set")}</p><small>Confidence: ${escapeHtml(f.confidence||"Not rated")} · Recorded: ${escapeHtml(f.createdAt||"Date not recorded")}</small>${f.outcome?`<p class="forecast-outcome"><strong>Outcome:</strong> ${escapeHtml(f.outcome)}</p>`:""}</article>`).join("")}</div></section>`}
function selectReport(id){
 const report=state.reports.find(r=>r.id===id);if(!report)return;
 state.activeId=id;renderList();
 const reader=$("#reader");
 reader.innerHTML=`<header class="reader-header"><div class="reader-kicker">${report.themeLabel} · ${formatDate(report.date)}</div><h2>${report.title}</h2><p class="reader-deck">${report.summary}</p><div class="reader-details"><span>◷ ${report.readingTime} MIN READ</span><span>12-DOMAIN FRAMEWORK</span><span>${report.statusLabel||"ARCHIVE EDITION"}</span></div></header><div class="reader-body">${report.content}</div>${sourceSection(report)}${forecastSection(report)}`;
 if(window.matchMedia("(max-width:720px)").matches)reader.scrollIntoView({behavior:"smooth",block:"start"});
}
function applyFilters(){state.query=$("#search-input").value.trim().toLowerCase();state.theme=$("#theme-filter").value;const matches=filtered();if(!matches.some(r=>r.id===state.activeId))state.activeId=matches[0]?.id||null;renderList();if(state.activeId)selectReport(state.activeId);else $("#reader").innerHTML='<div class="reader-empty"><span class="reader-icon">⌕</span><h3>No matching editions.</h3><p>Adjust your search or clear the theme filter.</p></div>'}
async function init(){
 $("#today-label").textContent=new Date().toLocaleDateString("en-US",{weekday:"long",month:"short",day:"numeric",year:"numeric"}).toUpperCase();
 try{
  const [response,forecastResponse]=await Promise.all([fetch("data/reports.json"),fetch("data/forecast-ledger.json")]);if(!response.ok)throw new Error("Archive data could not be loaded.");const data=await response.json();const forecastData=forecastResponse.ok?await forecastResponse.json():{forecasts:[]};
  state.forecasts=forecastData.forecasts||[];state.reports=data.reports.sort((a,b)=>b.date.localeCompare(a.date));$("#edition-count").textContent=String(state.reports.length).padStart(2,"0");
  $("#search-input").addEventListener("input",applyFilters);$("#theme-filter").addEventListener("change",applyFilters);
  renderList();if(state.reports[0])selectReport(state.reports[0].id);
 }catch(error){$("#report-list").innerHTML='<div class="no-results">The archive could not be loaded. Check that <code>data/reports.json</code> is published with the site.</div>';console.error(error)}
}
init();

const breakthroughState={items:[],millennium:[],activeId:null,query:"",category:"all"};
function breakthroughSearchable(item){return [item.title,item.summary,item.problem,item.plainEnglish,item.categoryLabel,...(item.tags||[]),...(item.implications||[])].join(" ").toLowerCase()}
function renderBreakthroughList(){
 const matches=breakthroughState.items.filter(item=>(breakthroughState.category==="all"||item.category===breakthroughState.category)&&(!breakthroughState.query||breakthroughSearchable(item).includes(breakthroughState.query)));
 const list=$("#breakthrough-list");
 if(!matches.length){list.innerHTML='<div class="no-results">No discoveries match this search. Try another term or research area.</div>';return}
 list.innerHTML=matches.map(item=>`<button class="breakthrough-card ${item.id===breakthroughState.activeId?"selected":""}" data-breakthrough-id="${escapeHtml(item.id)}" type="button"><div class="breakthrough-card-top"><span>${escapeHtml(item.date.slice(0,4))}</span><span class="breakthrough-category">${escapeHtml(item.categoryLabel)}</span></div><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.summary)}</p><span class="breakthrough-status ${escapeHtml(item.statusLevel)}">${escapeHtml(item.status)}</span></button>`).join("");
 list.querySelectorAll("[data-breakthrough-id]").forEach(button=>button.addEventListener("click",()=>selectBreakthrough(button.dataset.breakthroughId)));
}
function selectBreakthrough(id){
 const item=breakthroughState.items.find(entry=>entry.id===id);if(!item)return;
 breakthroughState.activeId=id;renderBreakthroughList();
 const implications=(item.implications||[]).map(text=>`<li>${escapeHtml(text)}</li>`).join("");
 const sources=(item.sources||[]).map(source=>`<li><a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.title)}</a><span>${escapeHtml(source.publisher)} · ${escapeHtml(source.date)} · ${escapeHtml(source.type)}</span></li>`).join("");
 $("#breakthrough-reader").innerHTML=`<header class="breakthrough-reader-header"><div class="reader-kicker">${escapeHtml(item.categoryLabel)} · ${escapeHtml(item.date)}</div><h2>${escapeHtml(item.title)}</h2><p class="reader-deck">${escapeHtml(item.summary)}</p><span class="breakthrough-status ${escapeHtml(item.statusLevel)}">${escapeHtml(item.status)}</span></header><div class="breakthrough-body"><h3>The problem</h3><p>${escapeHtml(item.problem)}</p><h3>Why it was difficult</h3><p>${escapeHtml(item.difficulty)}</p><h3>What AI contributed</h3><p>${escapeHtml(item.solution)}</p><div class="plain-english"><b>IN PLAIN ENGLISH</b><p>${escapeHtml(item.plainEnglish)}</p></div><h3>Why it matters</h3><ul>${implications}</ul><h3>What remains uncertain</h3><p>${escapeHtml(item.limits)}</p><h3>Verification status</h3><p>${escapeHtml(item.verification)}</p><section class="breakthrough-sources"><h3>Primary sources & further reading</h3><ul>${sources}</ul></section></div>`;
 if(window.matchMedia("(max-width:720px)").matches)$("#breakthrough-reader").scrollIntoView({behavior:"smooth",block:"start"});
}
function renderMillennium(){
 const grid=$("#millennium-grid");
 grid.innerHTML=breakthroughState.millennium.map(problem=>`<article class="millennium-card"><div class="millennium-card-top"><h4>${escapeHtml(problem.name)}</h4><span class="millennium-status ${escapeHtml(problem.statusLevel)}">${escapeHtml(problem.status)}</span></div><p>${escapeHtml(problem.question)}</p><small><strong>Why it matters:</strong> ${escapeHtml(problem.implications)}</small></article>`).join("");
}
async function initBreakthroughArchive(){
 const list=$("#breakthrough-list");if(!list)return;
 try{
  const response=await fetch("data/ai-breakthroughs.json");if(!response.ok)throw new Error("Breakthrough data could not be loaded.");
  const data=await response.json();breakthroughState.items=(data.discoveries||[]).sort((a,b)=>b.date.localeCompare(a.date));breakthroughState.millennium=data.millenniumProblems||[];
  $("#breakthrough-count").textContent=String(breakthroughState.items.length).padStart(2,"0");$("#breakthrough-updated").textContent="Archive data last reviewed: "+(data.updatedAt||"date not supplied")+" · "+(data.editorialNote||"");
  $("#breakthrough-search").addEventListener("input",()=>{breakthroughState.query=$("#breakthrough-search").value.trim().toLowerCase();const matches=breakthroughState.items.filter(item=>(breakthroughState.category==="all"||item.category===breakthroughState.category)&&(!breakthroughState.query||breakthroughSearchable(item).includes(breakthroughState.query)));if(!matches.some(item=>item.id===breakthroughState.activeId))breakthroughState.activeId=matches[0]?.id||null;renderBreakthroughList();if(breakthroughState.activeId)selectBreakthrough(breakthroughState.activeId);else $("#breakthrough-reader").innerHTML='<div class="breakthrough-empty"><h3>No matching discoveries.</h3><p>Adjust your search or research-area filter.</p></div>'});
  $("#breakthrough-filter").addEventListener("change",()=>{breakthroughState.category=$("#breakthrough-filter").value;const matches=breakthroughState.items.filter(item=>(breakthroughState.category==="all"||item.category===breakthroughState.category)&&(!breakthroughState.query||breakthroughSearchable(item).includes(breakthroughState.query)));if(!matches.some(item=>item.id===breakthroughState.activeId))breakthroughState.activeId=matches[0]?.id||null;renderBreakthroughList();if(breakthroughState.activeId)selectBreakthrough(breakthroughState.activeId);else $("#breakthrough-reader").innerHTML='<div class="breakthrough-empty"><h3>No matching discoveries.</h3><p>Adjust your search or research-area filter.</p></div>'});
  renderBreakthroughList();renderMillennium();if(breakthroughState.items[0])selectBreakthrough(breakthroughState.items[0].id);
 }catch(error){list.innerHTML='<div class="no-results">The AI Breakthrough Archive could not be loaded. Check that <code>data/ai-breakthroughs.json</code> is published.</div>';console.error(error)}
}
initBreakthroughArchive();
