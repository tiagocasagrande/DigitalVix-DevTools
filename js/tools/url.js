// Codificação e decodificação de URL (percent-encoding).

export const urlTool = {
  id: "url",
  name: "URL",
  description: "Codifica ou decodifica texto para uso em URLs.",
  modes: ["encode", "decode"],
  run(input, mode = "encode") {
    if (mode === "encode") return encodeURIComponent(input);
    if (mode === "decode") {
      try {
        return decodeURIComponent(input);
      } catch {
        throw new Error("Sequência de escape inválida (ex.: % sem dois dígitos hexadecimais).");
      }
    }
    throw new Error(`Modo desconhecido: ${mode}`);
  },
};
