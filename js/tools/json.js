// Formatador e validador de JSON.

export const jsonTool = {
  id: "json",
  name: "Formatador de JSON",
  description: "Valida, formata (identado) ou minifica um texto JSON.",
  modes: ["format", "minify", "validate"],
  run(input, mode = "format") {
    let parsed;
    try {
      parsed = JSON.parse(input);
    } catch (err) {
      throw new Error(`JSON inválido: ${err.message}`);
    }
    switch (mode) {
      case "format":
        return JSON.stringify(parsed, null, 2);
      case "minify":
        return JSON.stringify(parsed);
      case "validate":
        return "JSON válido.";
      default:
        throw new Error(`Modo desconhecido: ${mode}`);
    }
  },
};
