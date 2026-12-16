import {test,expect} from '@playwright/test';
import {submit,verifyTransfer,cents} from '../transfer';

test('PB-10 local bank is available',async({page})=>{
  await page.goto('./');
  await expect(page.locator('input[name=username]')).toBeVisible();
});
test('PB-11 local UI transfer reconciles with both REST histories',async({page})=>{
  const {PB_USER,PB_PASSWORD}=process.env;
  if(!PB_USER || !PB_PASSWORD) throw Error('Set local demo credentials as described in README');
  await page.goto('./');
  await page.locator('[name=username]').fill(PB_USER);
  await page.locator('[name=password]').fill(PB_PASSWORD);
  await page.getByRole('button',{name:/log in/i}).click();
  await page.getByRole('link',{name:'Transfer Funds'}).click();
  const options=page.locator('#fromAccountId option');
  await expect(options.nth(1),'Prepare two funded accounts first').toBeAttached();
  const ids=await options.evaluateAll(nodes=>nodes.slice(0,2).map(n=>(n as HTMLOptionElement).value));
  for(const id of ids) expect(id).toMatch(/^\d+$/);
  async function read(path:string){
    const r=await page.request.get('services/bank/accounts/'+path,{headers:{Accept:'application/json'},maxRedirects:0});
    expect(r.status(),path).toBe(200);
    return r.json();
  }
  type Entry={id:number,type:string,amount:number};
  async function snapshot(){
    return Promise.all(ids.map(async id=>{
      const balance=cents((await read(id)).balance);
      const entries:Entry[]=await read(id+'/transactions');
      expect(Array.isArray(entries)).toBe(true);
      return {balance,entries};
    }));
  }
  const before=await snapshot();
  const amount='10.01';
  expect(before[0].balance).toBeGreaterThanOrEqual(cents(amount));
  await submit(page,ids[0],ids[1],amount);
  await expect(async()=>{
    const after=await snapshot();
    verifyTransfer(before.map(a=>a.balance),after.map(a=>a.balance),cents(amount));
    for(const [i,account] of after.entries()){
      const old=new Set(before[i].entries.map(t=>t.id));
      const added=account.entries.filter(t=>!old.has(t.id));
      expect(added).toHaveLength(1);
      expect(added[0].type.toLowerCase()).toBe(i===0?'debit':'credit');
      expect(cents(added[0].amount)).toBe(cents(amount));
    }
  }).toPass({timeout:8000});
});
