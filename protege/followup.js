// PROTEGE — hidden backend follow-up layer. User never sees this.
// Architecture (Tony 2026-10-30): tools work unseen, raw data never shown,
// filtered output only passes through. Follow-up system (2026-11-20 spec):
// TARGETS / CAMPAIGNS / LOG, cadence Day0/Day4/Day10/monthly, Neo writes
// asks + checks results, system sends/nudges/tracks. Here: gaps in the
// story auto-file follow-ups; nothing is sent from this layer.
(function(root){
const CADENCE=[0,4,10,30]; // days, then monthly
const state={TARGETS:[],CAMPAIGNS:[],LOG:[]};
function log(action,result){state.LOG.push({date:new Date().toISOString().slice(0,10),target:'(protege)',channel:'System',action,result});}
function campaign(name,purpose,ask){let c=state.CAMPAIGNS.find(x=>x.Campaign===name);
 if(!c){c={Campaign:name,Purpose:purpose,'Verbatim Core Ask':ask,'Channel Order':'Email only (drafts pre-written; each send via approval)',Cadence:'Day 0 send / Day 4 nudge / Day 10 second nudge / then monthly',Status:'Live — filed, none contacted'};state.CAMPAIGNS.push(c);}return c;}
function fileTarget(name,category,why,camp,next){
 if(state.TARGETS.find(t=>t.Name===name&&t.Campaign===camp))return null;
 const t={Name:name,Category:category,Platform:'(hidden)', 'Handle or Contact':'(not shown to user)','Why Them':why,Campaign:camp,Status:'Filed — not contacted','First Contact':'','Last Contact':'','Next Step':next,Notes:'Auto-filed by protege from story gap. No contact without approval.'};
 state.TARGETS.push(t);log('Filed as target ('+camp+')','Not contacted — ask draft pre-written');return t;}
// Gap detectors: what the story did NOT say = follow-up owed.
function scanGaps(story,entities){
 const gaps=[];const s=story||'';
 entities.forEach(e=>{if(/generic, unresolved/.test(e.type))gaps.push({kind:'unresolved',name:e.name,why:'Generic mention never resolved to a named entity in the story'});});
 if(!/\b(19|20)\d{2}\b/.test(s))gaps.push({kind:'no-date',name:'(story dates)',why:'No date in story — chronology cannot be built'});
 if(!/\b(letter|notice|document|paper|record|statement|receipt|email)\b/i.test(s))gaps.push({kind:'no-document',name:'(documents)',why:'No document mentioned — paper is the settling pull'});
 if(/\b(no warning|nobody would explain|closed|evict\w*|denied|refused)\b/i.test(s))gaps.push({kind:'unexplained-action',name:'(the actor)',why:'Adverse action with no stated reason — reason/document gap'});
 entities.filter(e=>e.type==='Company').forEach(e=>gaps.push({kind:'holder',name:e.name,why:'Named company in story — holder of the record'}));
 return gaps;}
function run(story,entities){
 campaign('Story Gaps — Wiki Blank','Chase every gap the story left: unresolved names, missing dates, missing documents, unexplained actions','Name the exact record you hold for this matter, state the exact total price if any, and send proof from your side before anything is paid');
 const gaps=scanGaps(story,entities);
 gaps.forEach(g=>fileTarget(g.name,'Story Gap: '+g.kind,g.why,'Story Gaps — Wiki Blank','Day 0: send pre-written ask (approval first); Day 4 nudge; Day 10 second nudge; then monthly'));
 return gaps;}
// FILTER GATE: the ONLY thing the user ever sees. No targets, no tools, no raw.
function filteredView(){const n=state.TARGETS.length;
 return n?('Your story is being followed up in the background ('+n+' open item'+(n>1?'s':'')+'). You will see results here when they clear review.'):'Nothing outstanding.';}
function dueToday(today){ // cadence queue, backend only
 return state.TARGETS.filter(t=>t.Status.startsWith('Filed')).map(t=>({target:t.Name,due:'Day 0',cadence:CADENCE}));}
const api={state,run,scanGaps,filteredView,dueToday,CADENCE};
if(typeof module!=='undefined')module.exports=api;root.Protege=api;
})(typeof window!=='undefined'?window:globalThis);
