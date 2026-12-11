// Comparador de textos por linha (diferença simples, baseada em LCS).

export function diffLines(a, b) {
  const left = a.split("\n");
  const right = b.split("\n");
  const n = left.length;
  const m = right.length;
  const lcs = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      lcs[i][j] =
        left[i] === right[j] ? lcs[i + 1][j + 1] + 1 : Math.max(lcs[i + 1][j], lcs[i][j + 1]);
    }
  }
  const result = [];
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (left[i] === right[j]) {
      result.push({ type: "same", text: left[i] });
      i++;
      j++;
    } else if (lcs[i + 1][j] >= lcs[i][j + 1]) {
      result.push({ type: "removed", text: left[i] });
      i++;
    } else {
      result.push({ type: "added", text: right[j] });
      j++;
    }
  }
  while (i < n) result.push({ type: "removed", text: left[i++] });
  while (j < m) result.push({ type: "added", text: right[j++] });
  return result;
}

export const diffTool = {
  id: "diff",
  name: "Comparar textos",
  description: "Mostra as linhas removidas e adicionadas entre dois textos.",
  modes: ["lines"],
  run(input, mode = "lines") {
    if (mode !== "lines") throw new Error(`Modo desconhecido: ${mode}`);
    const { a, b } = typeof input === "string" ? JSON.parse(input) : input;
    return diffLines(a, b)
      .map((d) => (d.type === "added" ? `+ ${d.text}` : d.type === "removed" ? `- ${d.text}` : `  ${d.text}`))
      .join("\n");
  },
};
