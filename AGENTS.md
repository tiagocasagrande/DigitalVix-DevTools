# AGENTS.md

Instruções para agentes de IA (Claude Code, Codex, Cursor e similares) que trabalham neste repositório.

## Sobre o projeto

- **Repositório:** DigitalVix DevTools
- **Objetivo:** _descreva em uma ou duas frases o que este projeto faz._
- **Idioma:** respostas, documentação e mensagens de commit em português (Brasil), salvo indicação contrária.

## Estrutura

- `index.html` — interface única do site de ferramentas
- `css/style.css` — estilos da interface
- `js/app.js` — lógica da interface: lista as ferramentas e liga entrada, modo e saída
- `js/tools/` — uma ferramenta por arquivo (JSON, Base64, URL, maiúsculas/minúsculas, hash SHA-256, comparar textos, regex). Cada módulo exporta um objeto com `id`, `name`, `description`, `modes` e `run(input, mode)`
- `tests/` — testes automatizados com `node:test`
- Ferramentas são escritas do zero. Não copie código ou conteúdo de sites de terceiros.

## Adicionar uma ferramenta

1. Crie `js/tools/<nome>.js` seguindo o formato dos existentes.
2. Importe e inclua o objeto no array `tools` de `js/app.js`.
3. Adicione testes em `tests/` e rode `npm test`.
4. Se a ferramenta precisar de duas entradas, use a linha `---` como separador (veja `diff` e `regex` em `js/app.js`).

## Como trabalhar

1. Leia este arquivo e o `README.md` antes de alterar código.
2. Faça mudanças pequenas e focadas; uma tarefa por commit.
3. Não altere arquivos não relacionados à tarefa.
4. Não commite segredos (`.env`, chaves de API, tokens, credenciais). Use `.gitignore`.
5. Antes de dizer que algo está pronto, rode os testes e os comandos de verificação do projeto e mostre o resultado.

## Comandos úteis

_Preencha com os comandos reais do projeto. Exemplo:_

```powershell
# rodar os testes (Node.js 18+; não há dependências externas)
npm test

# abrir a interface: dê dois cliques em index.html
```

## Convenções de código

- Siga o estilo já existente em cada pasta antes de introduzir um novo padrão.
- Nomes de variáveis, funções e arquivos em inglês; textos voltados ao usuário em português.
- Evite comentários que apenas repetem o código; comente o porquê, não o quê.

## Git e GitHub

- Branch principal: `main`. Não faça push direto em `main` para mudanças grandes; prefira uma branch e Pull Request.
- Mensagens de commit: resumo curto na primeira linha (até ~72 caracteres), seguido de corpo explicativo quando necessário.
- Commits feitos por agentes terminam com a linha de atribuição exigida pela ferramenta usada.
- Nunca use `git push --force` em `main` sem autorização explícita.

## Segurança e limites

- Não execute ações destrutivas (apagar dados, reescrever histórico, publicar em produção) sem confirmação.
- Não envie conteúdo privado para serviços externos sem autorização.
- Em caso de dúvida sobre o escopo, pergunte antes de agir.

## Quando atualizar este arquivo

Atualize este `AGENTS.md` sempre que mudar a estrutura do projeto, os comandos de build/teste ou as convenções adotadas.
