import { jsonTool } from "./tools/json.js";
import { base64Tool } from "./tools/base64.js";
import { urlTool } from "./tools/url.js";
import { caseTool } from "./tools/case.js";
import { hashTool } from "./tools/hash.js";
import { regexTool } from "./tools/regex.js";
import { diffTool } from "./tools/diff.js";

const tools = [jsonTool, base64Tool, urlTool, caseTool, hashTool, diffTool, regexTool];

const el = {
  list: document.getElementById("tool-list"),
  title: document.getElementById("tool-title"),
  description: document.getElementById("tool-description"),
  mode: document.getElementById("mode"),
  input: document.getElementById("input"),
  output: document.getElementById("output"),
  run: document.getElementById("run"),
  copy: document.getElementById("copy"),
  clear: document.getElementById("clear"),
  message: document.getElementById("message"),
};

let current = null;

function setMessage(text, isError = false) {
  el.message.textContent = text;
  el.message.classList.toggle("error", isError);
}

function selectTool(tool) {
  current = tool;
  el.title.textContent = tool.name;
  el.description.textContent = tool.description;
  el.mode.replaceChildren(
    ...tool.modes.map((m) => {
      const opt = document.createElement("option");
      opt.value = m;
      opt.textContent = modeLabel(m);
      return opt;
    }),
  );
  for (const btn of el.list.querySelectorAll("button")) {
    btn.setAttribute("aria-current", String(btn.dataset.id === tool.id));
  }
  el.output.value = "";
  setMessage("");
}

const labels = {
  format: "Formatar", minify: "Minificar", validate: "Validar",
  encode: "Codificar", decode: "Decodificar",
  upper: "MAIÚSCULAS", lower: "minúsculas", title: "Título", sentence: "Frase",
  camel: "camelCase", snake: "snake_case", kebab: "kebab-case",
  sha256: "SHA-256", matches: "Correspondências",
};
const modeLabel = (m) => labels[m] ?? m;

for (const tool of tools) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.dataset.id = tool.id;
  btn.textContent = tool.name;
  btn.addEventListener("click", () => selectTool(tool));
  el.list.append(btn);
}

el.run.addEventListener("click", async () => {
  if (!current) return setMessage("Escolha uma ferramenta primeiro.", true);
  try {
    let input = el.input.value;
    // Ferramentas com duas partes usam "---" numa linha sozinha como separador.
    if (current.id === "diff") {
      const [a = "", ...rest] = input.split("\n---\n");
      input = { a, b: rest.join("\n---\n") };
    } else if (current.id === "regex") {
      // Primeira linha: padrão. Segunda linha: flags (opcional). Depois de "---": texto.
      const [head = "", ...rest] = input.split("\n---\n");
      const [pattern = "", flags = ""] = head.split("\n");
      input = { pattern: pattern.trim(), flags: flags.trim(), text: rest.join("\n---\n") };
    }
    el.output.value = await current.run(input, el.mode.value);
    setMessage("Pronto.");
  } catch (err) {
    el.output.value = "";
    setMessage(err.message, true);
  }
});

el.copy.addEventListener("click", async () => {
  if (!el.output.value) return setMessage("Nada para copiar.", true);
  try {
    await navigator.clipboard.writeText(el.output.value);
    setMessage("Copiado.");
  } catch {
    setMessage("Não foi possível copiar automaticamente. Selecione e copie a saída.", true);
  }
});

el.clear.addEventListener("click", () => {
  el.input.value = "";
  el.output.value = "";
  setMessage("");
});

selectTool(tools[0]);
