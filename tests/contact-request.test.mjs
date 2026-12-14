import assert from "node:assert/strict";
import test from "node:test";
import { createContactRequestHandler } from "../api/src/contact-request.js";

const valid = {
  name: "Preview Tester",
  email: "test@example.com",
  message: "I’d like to ask about an introductory call.",
};

const request = (data, headers = { "Content-Type": "application/json" }) =>
  new Request("http://localhost/api/contact-request", {
    method: "POST",
    headers,
    body: JSON.stringify(data),
  });

test("a contact message needs only a name, an email, and a message", async () => {
  const sent = [];
  const handler = createContactRequestHandler(async (message) => sent.push(message));
  const result = await handler(request({ ...valid, name: " Preview Tester ", company: "Ignored" }));
  assert.equal(result.status, 202);
  assert.deepEqual(result.jsonBody, { ok: true });
  assert.deepEqual(sent, [valid]);
});

test("invalid requests and the honeypot never reach the email sender", async () => {
  let sends = 0;
  const handler = createContactRequestHandler(async () => { sends++; });
  for (const data of [null, [], { ...valid, name: " " }, { ...valid, email: "invalid" }, { ...valid, message: " " }, { ...valid, message: "x".repeat(2001) }]) {
    assert.equal((await handler(request(data))).status, 400);
  }
  assert.equal((await handler(request({ ...valid, message: "x".repeat(20000) }))).status, 413);
  assert.equal((await handler(request(valid, { "Content-Type": "text/plain" }))).status, 415);
  assert.equal((await handler(request({ ...valid, website: "filled-by-a-bot" }))).status, 202);
  assert.equal(sends, 0);
});

test("failed delivery does not return a success or expose the provider error", async () => {
  const handler = createContactRequestHandler(async () => { throw new Error("private failure detail"); });
  const result = await handler(request(valid));
  assert.equal(result.status, 503);
  assert.doesNotMatch(JSON.stringify(result.jsonBody), /private failure detail/);
});
