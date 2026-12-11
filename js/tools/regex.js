// Testador de expressões regulares: lista as correspondências encontradas no texto.

export function testRegex(pattern, flags, text) {
  let re;
  try {
    re = new RegExp(pattern, flags.includes("g") ? flags : flags + "g");
  } catch (err) {
    throw new Error(`Expressão inválida: ${err.message}`);
  }
  const matches = [];
  for (const m of text.matchAll(re)) {
    matches.push({ index: m.index, match: m[0], groups: m.slice(1) });
    if (m[0] === "") re.lastIndex++;
  }
  return matches;
}

export const regexTool = {
  id: "regex",
  name: "Testar expressão regular",
  description: "Lista as correspondências de uma expressão regular em um texto.",
  modes: ["matches"],
  run(input, mode = "matches") {
    if (mode !== "matches") throw new Error(`Modo desconhecido: ${mode}`);
    const { pattern, flags = "", text } = typeof input === "string" ? JSON.parse(input) : input;
    const found = testRegex(pattern, flags, text);
    if (found.length === 0) return "Nenhuma correspondência.";
    return found
      .map((m, i) => `${i + 1}. posição ${m.index}: "${m.match}"${m.groups.length ? ` grupos: ${JSON.stringify(m.groups)}` : ""}`)
      .join("\n");
  },
};
