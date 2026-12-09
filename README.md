# Portfólio

Site gerado a partir do design no Figma. Todo o conteúdo (incluindo todos os cards) vem de `src/data/portfolio.json`.

## Rodar

```bash
npm install
npm run dev      # http://localhost:5173 (recarrega ao salvar o JSON)
npm run build    # gera a pasta dist/ para publicar
```

## Publicar no GitHub Pages

O workflow `.github/workflows/deploy.yml` compila e publica o site automaticamente
quando há um push para `main` (ou ao iniciá-lo manualmente em **Actions**).

1. No GitHub, abra **Settings → Pages** e selecione **GitHub Actions** como fonte
   de publicação.
2. Envie o projeto para a branch `main`. Se a branch padrão tiver outro nome,
   atualize `branches` no workflow.
3. Acompanhe a execução em **Actions**; ao concluir, o link do site aparecerá no
   deployment do ambiente `github-pages`.

## Editando o conteúdo (`src/data/portfolio.json`)

- **stacks.cards**: `{ "simbolo": "< >", "titulo": "Linguagens", "tecnologias": ["TypeScript"] }`. Adicione ou remova quantos quiser.
- **projetos.cards**:
  - `titulo`, `descricao`, `tecnologias` (lista), `link` (opcional: se preenchido, o card inteiro vira um link)
  - `tema`: `"violeta"`, `"azul"` ou `"lavanda"`
  - `ilustracao.rotulo`: texto do canto superior (o número `/01`, `/02` etc. é gerado sozinho)
  - `ilustracao.tipo` + `ilustracao.itens`:
    - `"rotas"`: `[{ "metodo": "GET", "caminho": "/api/x", "status": "200" }]`
    - `"fluxo"`: `["Webhook", "Fila", "Worker"]`
    - `"etapas"`: `[{ "nome": "VALIDAR", "progresso": 86, "cor": "#a894ff" }]` (`cor` é opcional)
- **apresentacao**, **navegacao**, **contato**, **rodape**, **marca**, **meta**: textos e links das outras partes da página.
- Ajuste `contato.botao.href` para o seu e-mail (`mailto:`) ou outro link de contato.
