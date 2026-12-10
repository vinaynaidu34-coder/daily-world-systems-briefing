import fs from "node:fs";
const reports=JSON.parse(fs.readFileSync("data/reports.json","utf8"));
const ledger=JSON.parse(fs.readFileSync("data/forecast-ledger.json","utf8"));
const breakthroughs=JSON.parse(fs.readFileSync("data/ai-breakthroughs.json","utf8"));
const fail=message=>{console.error("ARCHIVE VALIDATION FAILED:",message);process.exitCode=1};
const ids=new Set();
for(const r of reports.reports||[]){
 if(!r.id||ids.has(r.id))fail("Missing or duplicate report id: "+r.id);ids.add(r.id);
 if(!/^\d{4}-\d{2}-\d{2}$/.test(r.date||""))fail("Invalid report date: "+r.id);
 if(!Array.isArray(r.sources))fail("Report must include sources array: "+r.id);
 for(const s of r.sources||[]){if(!/^https?:\/\//i.test(s.url||""))fail("Source URL must be http(s): "+r.id);if(!s.title||!s.publisher||!s.publishedAt)fail("Source requires title, publisher and publishedAt: "+r.id)}
 if(!Array.isArray(r.forecastIds))fail("Report must include forecastIds array: "+r.id);
}
const forecastIds=new Set();
for(const f of ledger.forecasts||[]){if(!f.id||forecastIds.has(f.id))fail("Missing or duplicate forecast id: "+f.id);forecastIds.add(f.id);if(!f.claim||!f.metric||!f.targetDate)fail("Forecast requires claim, metric and targetDate: "+f.id)}
for(const r of reports.reports||[])for(const id of r.forecastIds||[])if(!forecastIds.has(id))fail("Unknown forecast id "+id+" referenced by "+r.id);
if(!process.exitCode)console.log("Archive valid:",ids.size,"reports;",forecastIds.size,"forecasts.");

const discoveryIds=new Set();
for(const item of breakthroughs.discoveries||[]){
 if(!item.id||discoveryIds.has(item.id))fail("Missing or duplicate breakthrough id: "+item.id);discoveryIds.add(item.id);
 for(const field of ["date","title","category","status","summary","problem","difficulty","solution","plainEnglish","limits","verification"])if(!item[field])fail("Breakthrough missing "+field+": "+item.id);
 if(!Array.isArray(item.implications)||!item.implications.length)fail("Breakthrough requires implications: "+item.id);
 if(!Array.isArray(item.sources)||!item.sources.length)fail("Breakthrough requires sources: "+item.id);
 for(const source of item.sources||[])if(!/^https?:\/\//i.test(source.url||"")||!source.title||!source.publisher||!source.date)fail("Invalid breakthrough source metadata: "+item.id);
}
const millenniumNames=new Set();
for(const p of breakthroughs.millenniumProblems||[]){if(!p.name||millenniumNames.has(p.name))fail("Missing or duplicate Millennium problem: "+p.name);millenniumNames.add(p.name);if(!p.question||!p.status||!p.implications)fail("Incomplete Millennium problem record: "+p.name)}
if(millenniumNames.size!==7)fail("Millennium tracker must contain exactly seven problems.");
