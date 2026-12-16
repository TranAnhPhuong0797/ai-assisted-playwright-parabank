import { expect, type Page } from '@playwright/test';

export function cents(value: unknown) {
  const match = /^(\d+)(?:\.(\d{1,2}))?$/.exec(String(value));
  if (!match) throw Error('Expected a nonnegative amount with up to two decimal places');
  const amount = Number(match[1] + (match[2] ?? '').padEnd(2, '0'));
  if (!Number.isSafeInteger(amount)) throw Error('Amount outside safe range');
  return amount;
}

export function verifyTransfer(before: number[], after: number[], amount: number) {
  expect(after[0], 'Sender balance in cents').toBe(before[0] - amount);
  expect(after[1], 'Receiver balance in cents').toBe(before[1] + amount);
}

export async function submit(page: Page, from: string, to: string, amount: string) {
  if (from === to || cents(amount) <= 0) throw Error('Invalid test data');
  await page.locator('#fromAccountId').selectOption(from);
  await page.locator('#toAccountId').selectOption(to);
  await page.locator('#amount').fill(amount);
  await page.getByRole('button',{name:'Transfer', exact:true}).click();
  await expect(page.getByText('Transfer Complete!',{exact:true})).toBeVisible();
}
