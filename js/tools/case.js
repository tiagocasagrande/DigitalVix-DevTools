// Conversão de capitalização de texto.

function words(text) {
  return text
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .split(/[\s_\-]+/)
    .filter(Boolean);
}

export const caseConverters = {
  upper: (t) => t.toUpperCase(),
  lower: (t) => t.toLowerCase(),
  title: (t) => t.toLowerCase().replace(/(^|\s)(\p{L})/gu, (_, s, c) => s + c.toUpperCase()),
  sentence: (t) => {
    const lower = t.toLowerCase();
    return lower.charAt(0).toUpperCase() + lower.slice(1);
  },
  camel: (t) =>
    words(t)
      .map((w, i) => (i === 0 ? w.toLowerCase() : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()))
      .join(""),
  snake: (t) => words(t).map((w) => w.toLowerCase()).join("_"),
  kebab: (t) => words(t).map((w) => w.toLowerCase()).join("-"),
};

export const caseTool = {
  id: "case",
  name: "Maiúsculas e minúsculas",
  description: "Converte o texto entre maiúsculas, minúsculas, título, frase, camelCase, snake_case e kebab-case.",
  modes: Object.keys(caseConverters),
  run(input, mode = "upper") {
    const convert = caseConverters[mode];
    if (!convert) throw new Error(`Modo desconhecido: ${mode}`);
    return convert(input);
  },
};
