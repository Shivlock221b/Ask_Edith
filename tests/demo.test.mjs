// Run on Node 24 with node --test tests/demo.test.mjs. No Supabase connection is used.
import assert from "node:assert/strict";
import { test } from "node:test";
import { POST } from "../app/api/demo/route.ts";

const fields = { name: " Demo User ", email: "DEMO@example.org", company: " Example Ltd ", industry: "Steel", workforce: "50–249" };
function send(body, headers = {}) {
  return POST(new Request("https://example.org/api/demo", {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body),
  }));
}

test("demo enquiry route", async (t) => {
  const env = { ...process.env, SUPABASE_URL: "https://example.invalid/", SUPABASE_SECRET_KEY: "test-only" };
  t.mock.property(process, "env", env);
  const fetchStub = t.mock.method(globalThis, "fetch", async () => new Response(null, { status: 201 }));
  t.mock.method(console, "error", () => {});

  await t.test("rejects malformed fields and skips the spam trap without calling storage", async () => {
    for (const body of [null, {}, { ...fields, company: " " }, { ...fields, name: "" }, { ...fields, email: "a@@b.co" },
      { ...fields, interest: [] }, { ...fields, message: "x".repeat(1501) }]) {
      assert.equal((await send(body)).status, 400);
    }
    assert.equal((await send(fields, { "Content-Type": "text/plain" })).status, 415);
    assert.equal((await send(fields, { "Content-Length": "17000" })).status, 413);
    assert.deepEqual(await (await send({ ...fields, website: "bot" })).json(), { ok: true });
    assert.equal(fetchStub.mock.callCount(), 0);
  });

  await t.test("persists a real company, normalises contact details and only stores expected fields", async () => {
    const result = await send({ ...fields, website: "", interest: "Service", message: "A demo", id: 123 });
    assert.deepEqual(await result.json(), { ok: true });
    assert.equal(fetchStub.mock.callCount(), 1);
    const [url, options] = fetchStub.mock.calls[0].arguments;
    assert.equal(url, "https://example.invalid/rest/v1/edith_demo_requests");
    assert.equal(options.method, "POST");
    assert.deepEqual(JSON.parse(options.body), {
      name: "Demo User", email: "demo@example.org", company: "Example Ltd", industry: "Steel", workforce: "50–249", interest: "Service", message: "A demo",
    });
  });

  await t.test("missing table, network failure and missing key all allow the email fallback", async () => {
    fetchStub.mock.mockImplementationOnce(async () => new Response(null, { status: 404 }));
    assert.equal((await send(fields)).status, 503);
    fetchStub.mock.mockImplementationOnce(async () => { throw new Error("unreachable"); });
    assert.equal((await send(fields)).status, 503);
    delete env.SUPABASE_SECRET_KEY;
    assert.equal((await send(fields)).status, 503);
    assert.equal(fetchStub.mock.callCount(), 3);
  });
});
