import { test, expect } from 'bun:test';
import { issueAdminSession, verifyAdminSession } from './admin-session';
const secret = 'test-only-key';
test('only a signed administrator session can manage store content', async () => {
  const token = await issueAdminSession('admin', 2000, secret);
  expect(await verifyAdminSession(token, secret, 1000)).toBe(true);
  expect(await verifyAdminSession(btoa('admin:2000:forged'), secret, 1000)).toBe(false);
  expect(await verifyAdminSession(token, 'wrong-key', 1000)).toBe(false);
});
test('cashier sessions cannot manage store content', async () => {
  expect(await verifyAdminSession(await issueAdminSession('caixa', 2000, secret), secret, 1000)).toBe(false);
});
test('expired administrator sessions cannot manage store content', async () => {
  expect(await verifyAdminSession(await issueAdminSession('admin', 2000, secret), secret, 2000)).toBe(false);
});
