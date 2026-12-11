// Gerador de hash SHA-256 usando a Web Crypto API.

export async function sha256Hex(text) {
  const data = new TextEncoder().encode(text);
  const digest = await globalThis.crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

export const hashTool = {
  id: "hash",
  name: "Hash SHA-256",
  description: "Calcula o hash SHA-256 de um texto (em hexadecimal).",
  modes: ["sha256"],
  async run(input, mode = "sha256") {
    if (mode !== "sha256") throw new Error(`Modo desconhecido: ${mode}`);
    return sha256Hex(input);
  },
};
