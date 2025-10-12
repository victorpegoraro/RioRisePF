# Polícia Federal - Servidor 11 (Site)

Página informativa da Polícia Federal do Servidor 11. Implementação inicial com HTML/CSS/JS puro. Esta versão é uma landing page com seções informativas e navegação interna.

## 📁 Estrutura do Projeto

```
RioRisePF/
├── index.html              # Página principal
├── equipamento.html        # Página de equipamentos/arsenal
├── codigo-penal.html       # Página de crimes e punições
├── components/
│   └── navbar.html         # Navbar (apenas referência)
├── css/
│   ├── style.css           # Estilos globais
│   ├── equipamento.css     # Estilos da página de equipamentos
│   └── codigo-penal.css    # Estilos da página de código penal
├── js/
│   ├── navbar.js           # Carrega navbar dinamicamente
│   ├── main.js             # Scripts principais (modal, busca)
│   ├── equipamento.js      # Scripts de equipamentos
│   └── codigo-penal.js     # Scripts de busca de crimes
└── README.md
```

## 🚀 Como Abrir

**Opção 1 - Direto no navegador (mais fácil):**
- Basta clicar duas vezes em qualquer arquivo `.html` para abrir no navegador
- A navbar funciona sem servidor local!

**Opção 2 - Com servidor local (recomendado para desenvolvimento):**
```powershell
# Usando Python 3
python -m http.server 8000
```
Depois acesse: `http://localhost:8000`

## 🧩 Navbar Reutilizável

A navbar é carregada automaticamente em todas as páginas via `navbar.js`. O HTML está embutido no JavaScript para funcionar sem servidor local.

**Para adicionar uma nova página:**

1. Crie o arquivo HTML (ex: `nova-pagina.html`)
2. Adicione o atributo `data-page` no body:
   ```html
   <body data-page="nova-pagina">
   ```
3. Inclua o script da navbar antes do `</body>`:
   ```html
   <script src="js/navbar.js"></script>
   ```
4. Edite `js/navbar.js` e adicione o link na variável `navbarHTML`:
   ```html
   <li><a href="nova-pagina.html" data-page="nova-pagina">Nova Página</a></li>
   ```

**Nota:** O arquivo `components/navbar.html` existe apenas como referência visual, mas não é usado pelo sistema.

## 📄 Páginas Disponíveis

- **🏠 Início (index.html)** - Página de boas-vindas com regras da polícia
- **🔫 Equipamento (equipamento.html)** - Regras do arsenal por cargo
- **⚖️ Código Penal (codigo-penal.html)** - Tabela completa de crimes (32 crimes)
- **💻 Comandos (comandos.html)** - Lista completa de comandos do servidor (17 comandos)
- **📖 Bíblia RP (biblia-rp.html)** - Regras gerais de roleplay (documento Scribd)

## ✅ Site Completo!

Todas as páginas principais foram implementadas com design moderno, responsivo e funcional.

## 📝 Próximos Passos Sugeridos

- Integrar com backend (Node/Express ou PHP) para autenticação (Steam/Discord) e CRUD.
- Sistema de login para área administrativa.
- Dashboard para gestão de conteúdo.
