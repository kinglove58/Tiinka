import test from "node:test";
import assert from "node:assert/strict";
import { trackBookingStartedConversion, BOOKING_STARTED_CONVERSION_ID } from "./googleAdsTracking.js";

test("booking navigates immediately while recording both conversion events", () => {
  const events = [];
  const navigations = [];
  globalThis.window = { gtag: (...args) => events.push(args), setTimeout: () => assert.fail("Client navigation must not wait for a timer") };
  trackBookingStartedConversion("/booking", url => navigations.push(url));
  assert.deepEqual(navigations, ["/booking"]);
  assert.ok(events.some(([, name]) => name === "booking_started"));
  assert.ok(events.some(([, name, data]) => name === "conversion" && data.send_to === BOOKING_STARTED_CONVERSION_ID));
  delete globalThis.window;
});
test("booking works with missing or blocked analytics", () => {
  for (const gtag of [undefined, () => { throw new Error("Analytics blocked"); }]) {
    const navigations = [];
    globalThis.window = { gtag };
    trackBookingStartedConversion("/booking", url => navigations.push(url));
    assert.deepEqual(navigations, ["/booking"]);
  }
  delete globalThis.window;
});
test("booking remains usable after navigating back and clicking again", () => {
  globalThis.window = {};
  const navigations = [];
  for (let i = 0; i < 2; i++) trackBookingStartedConversion("/booking", url => navigations.push(url));
  assert.deepEqual(navigations, ["/booking", "/booking"]);
  delete globalThis.window;
});