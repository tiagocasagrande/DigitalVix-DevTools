import { test } from "node:test";
import assert from "node:assert/strict";
import { jsonTool } from "../js/tools/json.js";
import { base64Tool, encodeBase64, decodeBase64 } from "../js/tools/base64.js";
import { urlTool } from "../js/tools/url.js";
import { caseTool } from "../js/tools/case.js";
import { hashTool } from "../js/tools/hash.js";
import { diffTool, diffLines } from "../js/tools/diff.js";
import { regexTool, testRegex } from "../js/tools/regex.js";

test("JSON: formata, minifica e valida", () => {
  assert.equal(jsonTool.run('{"a":1,"b":[2]}', "format"), '{\n  "a": 1,\n  "b": [\n    2\n  ]\n}');
  assert.equal(jsonTool.run('{ "a" : 1 }', "minify"), '{"a":1}');
  assert.equal(jsonTool.run("[]", "validate"), "JSON válido.");
});

test("JSON: rejeita entrada inválida com mensagem", () => {
  assert.throws(() => jsonTool.run("{a:1}", "format"), /JSON inválido/);
});

test("Base64: codifica e decodifica ASCII", () => {
  assert.equal(base64Tool.run("Hello", "encode"), "SGVsbG8=");
  assert.equal(base64Tool.run("SGVsbG8=", "decode"), "Hello");
});

test("Base64: suporta UTF-8 nos dois sentidos", () => {
  const text = "Olá, mundo — ação ✓";
  assert.equal(decodeBase64(encodeBase64(text)), text);
});

test("Base64: rejeita caracteres fora do alfabeto", () => {
  assert.throws(() => decodeBase64("abc$"), /Base64 válido/);
});

test("URL: codifica e decodifica", () => {
  assert.equal(urlTool.run("a b&c=d/é", "encode"), "a%20b%26c%3Dd%2F%C3%A9");
  assert.equal(urlTool.run("a%20b%26c", "decode"), "a b&c");
});

test("URL: escape inválido gera erro claro", () => {
  assert.throws(() => urlTool.run("%E0%A4%A", "decode"), /Sequência de escape inválida/);
});

test("Maiúsculas e minúsculas: todos os modos", () => {
  assert.equal(caseTool.run("olá mundo", "upper"), "OLÁ MUNDO");
  assert.equal(caseTool.run("OLÁ MUNDO", "lower"), "olá mundo");
  assert.equal(caseTool.run("olá mundo", "title"), "Olá Mundo");
  assert.equal(caseTool.run("OLÁ mundo", "sentence"), "Olá mundo");
  assert.equal(caseTool.run("hello big-world_test", "camel"), "helloBigWorldTest");
  assert.equal(caseTool.run("helloBigWorld", "snake"), "hello_big_world");
  assert.equal(caseTool.run("Hello Big World", "kebab"), "hello-big-world");
});

test("Hash SHA-256: valor conhecido", async () => {
  assert.equal(
    await hashTool.run("abc", "sha256"),
    "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad",
  );
});

test("Comparar textos: linhas removidas e adicionadas", () => {
  const out = diffTool.run({ a: "um\ndois\ntrês", b: "um\ndoys\ntrês\nquatro" });
  assert.equal(out, "  um\n- dois\n+ doys\n  três\n+ quatro");
});

test("Comparar textos: textos iguais não têm diferenças", () => {
  assert.ok(diffLines("x\ny", "x\ny").every((d) => d.type === "same"));
});

test("Regex: lista correspondências com posição e grupos", () => {
  const found = testRegex("(\\d+)", "", "a1 b22");
  assert.deepEqual(found.map((f) => f.match), ["1", "22"]);
  assert.deepEqual(found.map((f) => f.index), [1, 4]);
  assert.deepEqual(found[1].groups, ["22"]);
});

test("Regex: expressão inválida gera erro claro", () => {
  assert.throws(() => regexTool.run({ pattern: "(", text: "x" }), /Expressão inválida/);
});

test("Regex: sem correspondências", () => {
  assert.equal(regexTool.run({ pattern: "z", text: "abc" }), "Nenhuma correspondência.");
});
