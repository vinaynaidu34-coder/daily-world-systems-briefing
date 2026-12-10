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
function escapeHtml(value){return String(value??"").replace(/[&<>"\']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","\'":"&#39;"}[ch]))}\nfunction sourceSection(report){const sources=(report.sources||[]).filter(s=>/^https?:\\/\\//i.test(s.url||""));if(!sources.length)return "";return `<section class="archive-panel"><h3>Sources & evidence trail</h3><ul class="source-list">${sources.map(s=>`<li><a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.title)}</a><span>${escapeHtml(s.publisher)} · ${escapeHtml(s.publishedAt||"Publication date not supplied")} · ${escapeHtml(s.evidenceType||"Source")}</span></li>`).join("")}</ul></section>`}\nfunction forecastSection(report){const ids=report.forecastIds||[];const items=state.forecasts.filter(f=>ids.includes(f.id)||f.originReportId===report.id);if(!items.length)return "";return `<section class="archive-panel"><h3>Forecasts to track</h3><div class="forecast-list">${items.map(f=>`<article class="forecast-item"><div class="forecast-top"><strong>${escapeHtml(f.claim)}</strong><span>${escapeHtml(f.status||"OPEN")}</span></div><p>${escapeHtml(f.metric||"Outcome measure not specified")} · Target: ${escapeHtml(f.targetDate||"Date not set")}</p><small>Confidence: ${escapeHtml(f.confidence||"Not rated")} · Recorded: ${escapeHtml(f.createdAt||"Date not recorded")}</small>${f.outcome?`<p class="forecast-outcome"><strong>Outcome:</strong> ${escapeHtml(f.outcome)}</p>`:""}</article>`).join("")}</div></section>`}\nfunction selectReport(id){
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