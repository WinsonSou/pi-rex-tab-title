import assert from "node:assert/strict";
import { test } from "node:test";
import { collectInput, parseAnswer } from "../extensions/rex-tab-title.ts";

test("parses a JSON title", () => {
  assert.equal(parseAnswer('{"title": "Postgres migration read lock"}'), "Postgres migration read lock");
});

test("parses KEEP in JSON and bare form", () => {
  assert.equal(parseAnswer('{"keep": true}'), "KEEP");
  assert.equal(parseAnswer("KEEP"), "KEEP");
});

test("falls back to plain text and strips decoration", () => {
  assert.equal(parseAnswer("```json\n{\"title\": \"  fix   the   \"}\n```"), "Fix the");
  assert.equal(parseAnswer("Session title: Postgres locks."), "Postgres locks");
  assert.equal(parseAnswer("\n\n"), undefined);
});

test("collects user and assistant text only", () => {
  const input = collectInput([
    { type: "message", message: { role: "user", content: [{ type: "text", text: '<skill name="x">body</skill> fix bug' }] } },
    { type: "message", message: { role: "assistant", content: [{ type: "thinking", text: "hmm" }, { type: "text", text: "done" }] } },
  ]);
  assert.deepEqual(input, { first: "[skill: x] fix bug", recent: [], assistant: "done" });
  assert.equal(collectInput([]), undefined);
});
