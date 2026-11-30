import assert from "node:assert/strict";
import test from "node:test";
import {
  checkMemoryRateLimit,
  clearMemoryRateLimit,
  csvEscape,
  safeEqual,
  sanitizeSingleLine,
  signAdminSession,
  stripControlChars,
  verifyAdminSession,
} from "../src/lib/security-core.ts";

test("signAdminSession & verifyAdminSession validate authentic tokens and reject tampering", async () => {
  const secret = "super-secret-session-key-for-tests-12345";
  const now = 1_700_000_000_000;
  const token = await signAdminSession(secret, 60_000, now);

  assert.equal(await verifyAdminSession(token, secret, now + 1_000), true);
  assert.equal(await verifyAdminSession(token, secret, now + 61_000), false);
  assert.equal(await verifyAdminSession(token, "wrong-secret", now + 1_000), false);
  assert.equal(await verifyAdminSession(`${token}x`, secret, now + 1_000), false);
  assert.equal(await verifyAdminSession("malformed", secret, now + 1_000), false);
});

test("safeEqual compares strings in constant time", () => {
  assert.equal(safeEqual("abc123", "abc123"), true);
  assert.equal(safeEqual("abc123", "abc124"), false);
  assert.equal(safeEqual("abc", "abcd"), false);
});

test("sanitizeSingleLine and stripControlChars neutralize header/log injection", () => {
  assert.equal(sanitizeSingleLine("Akmal\r\nInjected: true\x00"), "Akmal Injected: true");
  assert.equal(stripControlChars("Line1\nLine2\x07", true), "Line1\nLine2");
});

test("csvEscape prevents spreadsheet formula injection", () => {
  assert.equal(csvEscape('=HYPERLINK("http://evil.com")'), `"'=HYPERLINK(""http://evil.com"")"`);
  assert.equal(csvEscape("+cmd|' /C calc'!A0"), `"'${"+cmd|' /C calc'!A0"}"`);
  assert.equal(csvEscape("-2+3"), `"'-2+3"`);
  assert.equal(csvEscape("@SUM(1,2)"), `"'@SUM(1,2)"`);
  assert.equal(csvEscape("Normal Name"), `"Normal Name"`);
});

test("checkMemoryRateLimit enforces limits and resets after window", () => {
  const bucket = "test-bucket";
  const key = "198.51.100.1";
  const t0 = 1_700_000_000_000;

  assert.equal(checkMemoryRateLimit(bucket, key, 2, 10_000, t0).allowed, true);
  assert.equal(checkMemoryRateLimit(bucket, key, 2, 10_000, t0 + 100).allowed, true);

  const blocked = checkMemoryRateLimit(bucket, key, 2, 10_000, t0 + 200);
  assert.equal(blocked.allowed, false);
  assert.ok(blocked.retryAfterSec >= 9);

  assert.equal(checkMemoryRateLimit(bucket, key, 2, 10_000, t0 + 11_000).allowed, true);
  clearMemoryRateLimit(bucket, key);
});
