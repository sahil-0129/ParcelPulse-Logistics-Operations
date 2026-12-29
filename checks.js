const A=require('./dist/analytics'), assert=require('node:assert/strict'),fs=require('node:fs');
const t='2026-12-29',all=A.sample(t),view=A.windowRows(all,t,30);
assert.equal(all.length,29575);assert.equal(view.length,11927);
const m=A.metrics(view,t);
assert.deepEqual([m.del,m.on,m.ret,m.risk,m.cost],[9792,9005,717,401,1003559]);
assert.equal(m.otd,9005/9792*100);assert.equal(m.rto,717/(9792+717)*100);
const test=all.slice(0,2).map(x=>({...x,seller:'A, "B" Store'}));
assert.deepEqual(A.parse(A.csv(test),t),test);
assert.equal(A.parse(A.csv(all),t).length,all.length);
for(let bad of [{freight:-2},{awb:''},{shipped:'2026-02-29'},{promised:'2025-12-01'},{payment:'Other'},{status:'Returned'},{status:'In transit',delivered:t},{status:'Delivered',delivered:''},{delivered:'2027-05-02'}]){
assert.throws(()=>A.parse(A.csv([{...test[0],...bad}]),t))}
assert.throws(()=>A.parse(A.csv([test[0],test[0]]),t));
assert.equal(A.metrics([],t).otd,null);
assert.equal(A.metrics([{...test[0],status:'In transit',delivered:''}],t).rto,null);
assert.equal(A.issue({status:'In transit',promised:t},t),false);
assert.equal(A.issue({status:'In transit',promised:A.shift(t,-1)},t),true);
assert.equal(A.issue({status:'Delivered',promised:A.shift(t,-1)},t),false);
assert.equal(A.issue({status:'Exception',promised:t},t),true);
assert.ok(A.csv([{a:'=1+2'}],['a']).includes("'=1+2"));
assert.equal(A.group(view,'carrier').size,5);
if(process.argv[2])fs.writeFileSync(process.argv[2],A.csv(all));
console.log('Shipment totals, date bounds, rate denominators, pending cases, CSV round trip, invalid imports and export safety passed.');
