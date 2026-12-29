const fs=require('node:fs'),assert=require('node:assert/strict'),A=require('./dist/analytics');
const end='2026-12-29',rows=A.sample(end);
const read=name=>fs.readFileSync('analysis/reports/'+name+'.csv','utf8').replace(/^\uFEFF/,'').trim().split(/\r?\n/).slice(1).map(x=>x.split(','));
const fixed=x=>Number(x.toFixed(2));
for(const [name,...values] of read('scorecard')){
 const m=A.metrics(A.windowRows(rows,name==='current'?end:A.shift(end,-30),30),end);
 assert.deepEqual(values.map(Number),[m.n,m.del,m.on,m.ret,m.risk,m.cost,fixed(m.avg),fixed(m.otd),fixed(m.rto)]);
}
const current=A.windowRows(rows,end,30);
for(const [key,report] of [['carrier','carrier_review'],['seller','seller_review'],['payment','payment_review']]){
 const groups=A.group(current,key);
 const records=read(report);assert.equal(records.length,groups.size);
 for(const [name,...v] of records){
  let m=A.metrics(groups.get(name),end);
  let vals=key==='carrier'?[m.n,m.del,m.del-m.on,m.risk,fixed(m.avg),fixed(m.otd),fixed(m.rto)]:key==='seller'?[m.n,m.risk,m.value,fixed(100*m.risk/m.n)]:[m.n,m.del+m.ret,m.ret,fixed(m.rto)];
  assert.deepEqual(v.slice(0,vals.length).map(Number),vals);
 }
}
for(const [carrier,city,...v] of read('lane_review')){
 let m=A.metrics(current.filter(r=>r.carrier===carrier&&r.city===city),end);
 assert.deepEqual(v.map(Number),[m.del,m.del-m.on,fixed(m.otd)]);
}
console.log('SQL and browser metric functions agree across both cohorts, carriers, seller accounts, payment types and destination lanes.');
