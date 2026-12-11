// Codificação e decodificação Base64 com suporte a UTF-8.

export function encodeBase64(text) {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary);
}

export function decodeBase64(encoded) {
  const clean = encoded.replace(/\s+/g, "");
  if (!/^[A-Za-z0-9+/]*={0,2}$/.test(clean) || clean.length % 4 === 1) {
    throw new Error("Texto não é Base64 válido.");
  }
  const binary = atob(clean);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}

export const base64Tool = {
  id: "base64",
  name: "Base64",
  description: "Codifica texto em Base64 ou decodifica Base64 para texto.",
  modes: ["encode", "decode"],
  run(input, mode = "encode") {
    if (mode === "encode") return encodeBase64(input);
    if (mode === "decode") return decodeBase64(input);
    throw new Error(`Modo desconhecido: ${mode}`);
  },
};
