// Node 24. Read-only PB-TRF 1.0.0 BR-TRF-002,006. One cent, isolated demo.
import fs from 'node:fs';
import assert from 'node:assert/strict';
const [mode,c,f,t]=process.argv.slice(2);
const cents=x=>{
  assert(Number.isFinite(x),'Missing monetary value');
  const m=/^(-?)(\d+)(?:\.(\d{1,2}))?$/.exec(String(x));
  assert(m,'Invalid monetary precision');
  const n=Number(m[1]+m[2]+(m[3]??'').padEnd(2,'0'));
  assert(Number.isSafeInteger(n)); return n;
};
function verify(before,after,from,to){
  assert.deepEqual(Object.keys(after),Object.keys(before),'Account list changed');
  for(const [id,a] of Object.entries(before)){
    const b=after[id], delta=id===from?-1:id===to?1:0;
    assert.equal(b.type,a.type);
    assert.equal(b.balance,a.balance+delta,'Balance mismatch '+id);
    for(const k of Object.keys(a.entries)) assert.deepEqual(b.entries[k],a.entries[k],'Old entry changed');
    const fresh=Object.keys(b.entries).filter(k=>!(k in a.entries));
    assert.equal(fresh.length,Math.abs(delta),'Unexpected entry count '+id);
    if(delta) assert.deepEqual(b.entries[fresh[0]],[delta<0?'Debit':'Credit',1]);
  }
  assert.equal(total(before),total(after));
}
const total=a=>Object.values(a).reduce((sum,x)=>sum+BigInt(x.balance),0n);
async function get(path){
  const r=await fetch('http://127.0.0.1:8080/parabank/services/bank/'+path,{headers:{Accept:'application/json'},redirect:'error',signal:AbortSignal.timeout(10000)});
  assert(r.ok,'HTTP '+r.status); const data=await r.json(); assert(Array.isArray(data)); return data;
}
async function run(){
  if(mode==='test'){
    const a={1:{balance:10000,entries:{}},2:{balance:10000,entries:{}}};
    const b={1:{balance:9999,entries:{3:['Debit',1]}},2:{balance:10001,entries:{4:['Credit',1]}}};
    verify(a,b,'1','2'); assert.throws(()=>verify(a,a,'1','2'));
    b[1].entries[5]=['Debit',1];assert.throws(()=>verify(a,b,'1','2'));
    assert.equal(cents(515.50),51550);assert.throws(()=>cents(1.001));
    return console.log('Offline checks passed');
  }
  assert(['before','after'].includes(mode)&&[c,f,t].every(x=>/^[1-9]\d*$/.test(x))&&f!==t,'Use before|after customerId fromId toId');
  const file='.snapshots/'+[c,f,t].join('-');
  const before=mode==='after'?JSON.parse(fs.readFileSync(file+'.before.json','utf8')):null;
  const rows={};
  for(const a of await get('customers/'+c+'/accounts')){
    assert(String(a.customerId)===c&&Number.isSafeInteger(a.id)&&!rows[a.id]);
    const entries={};
    for(const x of await get('accounts/'+a.id+'/transactions')){
      assert(x.accountId===a.id&&Number.isSafeInteger(x.id)&&!entries[x.id]);
      entries[x.id]=[x.type,cents(x.amount)];
    }
    rows[a.id]={type:a.type,balance:cents(a.balance),entries};
  }
  assert(rows[f]&&rows[t],'Missing account');
  console.table(Object.entries(rows).map(([id,a])=>({id,type:a.type,cents:a.balance,transactions:Object.keys(a.entries).length})));
  console.log('Total cents',String(total(rows)));
  fs.mkdirSync('.snapshots',{recursive:true});
  const out=file+(before?'.after-'+Date.now():'.before')+'.json';
  fs.writeFileSync(out,JSON.stringify(rows,null,2),{flag:'wx'});
  if(before){verify(before,rows,f,t);console.log('MATCH: one-cent balance and history changes');}
  else console.log('Baseline saved. Check available funds separately in UI.');
}
run().catch(e=>{console.error('STOP. Do not submit or repeat a transfer.',e.message);process.exitCode=1});
