const P=require('../protege/followup.js');
const story="Hi, my name is Tom and I went to the bank. The bank was Bank of America in Huntington Beach. Tom said the branch closed his account with no warning and nobody would explain why.";
const entities=[{name:'Tom',type:'Person'},{name:'bank',type:'Company (generic, unresolved)'},{name:'Bank of America',type:'Company'},{name:'Huntington Beach',type:'Place'}];
const gaps=P.run(story,entities);
console.log('GAPS AUTO-FILED:',gaps.length);gaps.forEach(g=>console.log(' -',g.kind,g.name));
console.log('\nTARGETS',P.state.TARGETS.length);P.state.TARGETS.forEach(t=>console.log(' ',t.Name,'|',t.Status,'|',t['Next Step'].slice(0,60)));
console.log('\nCAMPAIGNS',P.state.CAMPAIGNS.length,P.state.CAMPAIGNS[0].Cadence);
console.log('LOG',P.state.LOG.length,'rows');
console.log('\nUSER SEES ONLY:',P.filteredView());
