import test from "node:test";
import assert from "node:assert/strict";
import { buildQuestions, topics, pruneAnswers, answerLabels, toggleAnswer } from "./questions.js";

test("every concern has a unique path capped at 20 questions", () => {
  for (const topic of topics) {
    for (const history of [undefined, "0", "1", "2", "3", "skipped"]) {
      const questions = buildQuestions({ concern: topic.id, history });
      assert.ok(questions.length <= 20);
      assert.equal(new Set(questions.map(q => q.id)).size, questions.length);
      assert.equal(questions.filter(q => q.id.startsWith(topic.id + "-")).length, 3);
      assert.equal(questions[0].id, "safety");
      assert.ok(questions[0].required);
    }
  }
});
test("changing a concern or care history discards irrelevant answers", () => {
  const answers = pruneAnswers({ concern: "sleep", "focus-0": ["0"], "sleep-0": ["1"], history: "0", helped: ["1"], review: "0" });
  assert.ok(!("focus-0" in answers));
  assert.ok(!("helped" in answers));
  assert.ok(!("review" in answers));
  assert.deepEqual(answers["sleep-0"], ["1"]);
});
test("previous care adds only the two relevant follow-ups", () => {
  assert.equal(buildQuestions({ history: "0" }).length, 18);
  assert.equal(buildQuestions({ history: "1" }).length, 20);
  assert.equal(buildQuestions({ history: "2" }).length, 20);
});
test("multiple selections toggle and exclusive answers cannot conflict", () => {
  const question = buildQuestions().find(q => q.id === "barriers");
  let answer = toggleAnswer(question, undefined, "0");
  answer = toggleAnswer(question, answer, "1");
  assert.deepEqual(answer, ["0", "1"]);
  answer = toggleAnswer(question, answer, "4");
  assert.deepEqual(answer, ["4"]);
  answer = toggleAnswer(question, answer, "0");
  assert.deepEqual(answer, ["0"]);
  assert.deepEqual(toggleAnswer(question, answer, "0"), []);
});
test("summaries use answer labels and omit skipped responses", () => {
  const question = buildQuestions().find(q => q.id === "format");
  assert.equal(answerLabels(question, "skipped"), "");
  assert.equal(answerLabels(question, "0"), "Online, if available");
});