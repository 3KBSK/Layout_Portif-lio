# Portfólio de Desenvolvedor · Developer Portfolio

[Português](#português) | [English](#english)

![Preview da página inicial / Home page preview](docs/preview.png)

## Português

Portfólio responsivo para apresentar projetos, competências, experiência e contato, com um editor no próprio navegador. Feito sem frameworks e sem etapa de build.

### Funcionalidades
- Projetos com filtro por área, busca e janela de detalhes
- Descrições resumidas nos cards, com o texto completo nos detalhes
- Editor de perfil, projetos, competências e experiência
- Exportação do conteúdo para `dados.js`
- Tema claro e escuro, respeitando a preferência do sistema
- Layout adaptado para celular e computador

### Tecnologias
- HTML5 semântico, incluindo o elemento `<dialog>`
- CSS3 com variáveis, Grid e Flexbox
- JavaScript puro (ES6+), `localStorage`, Canvas e Clipboard API
- Google Fonts

### Como executar
1. Clone ou baixe este repositório.
2. Abra `index.html` no navegador, ou use a extensão Live Server do VS Code.

### Como personalizar
1. Clique em **Editar**, altere o conteúdo e salve. As mudanças ficam apenas no seu navegador.
2. Para publicá-las, clique em **Baixar dados.js** e substitua `js/dados.js`.

O botão Editar aparece localmente ou com `#editar` no fim do endereço. Ele não é protegido por senha, mas as alterações de um visitante não mudam o site publicado.

### Como publicar no GitHub Pages
Em **Settings > Pages**, escolha **Deploy from a branch**, selecione a branch `main`, a pasta `/ (root)` e salve.

## English

A responsive portfolio to showcase projects, skills, experience and contact details, with a built-in browser editor. No frameworks and no build step. The interface text is in Portuguese.

![Seção de projetos / Projects section](docs/projetos.png)

### Features
- Projects with category filters, search and a details window
- Short descriptions on cards, full text in the details view
- Editor for profile, projects, skills and experience
- Content export to `dados.js`
- Light and dark themes that follow the system preference
- Layout for mobile and desktop

### Built with
- Semantic HTML5, including the `<dialog>` element
- CSS3 with custom properties, Grid and Flexbox
- Vanilla JavaScript (ES6+), `localStorage`, Canvas and Clipboard API
- Google Fonts

### Getting started
1. Clone or download this repository.
2. Open `index.html` in your browser, or use the VS Code Live Server extension.

### Customizing
1. Click **Editar** (Edit), change the content and save. Changes stay in your browser only.
2. To publish them, click **Baixar dados.js** (Download) and replace `js/dados.js`.

The edit button shows up locally or when `#editar` is added to the address. It is not password protected, but a visitor’s changes do not affect the published site.

### Deploying to GitHub Pages
Go to **Settings > Pages**, choose **Deploy from a branch**, select the `main` branch and the `/ (root)` folder, then save.

## Contas · Accounts (Supabase)

1. Crie um projeto em supabase.com. / Create a project.
2. Rode `supabase.sql` no SQL Editor. / Run it in the SQL Editor.
3. Em **Authentication > URL Configuration**, adicione o endereço do seu site e o local. / Add your site and local URLs.
4. Cole a URL e a chave **publishable** em `js/config.js`. / Paste the URL and publishable key.

Cada conta edita somente o próprio portfólio. O link `?u=nome` abre em modo de visualização. Os dados salvos, inclusive o e-mail de contato, são públicos.
Each account edits only its own portfolio. The `?u=name` link is view-only. Saved data, including the contact email, is public.

## Estrutura · Project structure

```
├── index.html
├── css/style.css
├── js/
│   ├── dados.js     # conteúdo / content
│   ├── script.js    # página / page logic
│   └── editor.js    # editor
├── assets/img/      # capas / covers
└── docs/            # prints / screenshots
```
