import {test,expect} from '@playwright/test';
import {cents,submit,verifyTransfer} from '../transfer';

test('PB-01 exact cents',()=>{
  expect(cents('10.01')).toBe(1001);
  expect(cents(10.1)).toBe(1010);
  expect(()=>cents('1.005')).toThrow();
});
test('PB-02 matching debit and credit',()=>verifyTransfer([5000,2000],[3999,3001],1001));
test('PB-03 rejects missing credit',()=>{
  expect(()=>verifyTransfer([5000,2000],[3999,2000],1001)).toThrow(/Receiver balance/);
});
test('PB-04 rejects duplicate debit',()=>{
  expect(()=>verifyTransfer([5000,2000],[2998,3001],1001)).toThrow(/Sender balance/);
});
test('PB-05 synthetic form submits once (no server)',async({page})=>{
  const options='<option>101</option><option>102</option>';
  await page.setContent('<select id="fromAccountId">'+options+'</select><select id="toAccountId">'+options+'</select><input id="amount"><button onclick="document.body.insertAdjacentHTML(\'beforeend\',\'&lt;p&gt;Transfer Complete!&lt;/p&gt;\')">Transfer</button>');
  await submit(page,'101','102','10.01');
  await expect(page.locator('#toAccountId')).toHaveValue('102');
  await expect(page.locator('#amount')).toHaveValue('10.01');
  await expect(page.locator('p')).toHaveCount(1);
});
