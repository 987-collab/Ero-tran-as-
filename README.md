# Erotranças Brilhantes e Makeup — Website (HTML, CSS e JavaScript)

Site estático, sem instalação nem build.

## Estrutura
- `index.html` — página principal
- `assets/css/style.css` — estilos
- `assets/js/main.js` — menu, galeria, lightbox, animações e formulário (WhatsApp)
- `assets/images/portfolio/` — imagens (atualmente **placeholders ilustrativos**)
- `favicon.svg`, `robots.txt`, `sitemap.xml`

## Ver localmente
Abre `index.html` no navegador.

## Editar
- WhatsApp: constante `NUM` no início de `assets/js/main.js` (244922156681).
- Serviços e galeria: arrays `services` e `G` em `assets/js/main.js`.
- Fotografias reais: substitui os ficheiros em `assets/images/portfolio/` mantendo os nomes (ou ajusta os caminhos em `index.html` e `main.js`).

## SEO
Substitui `SEU-DOMINIO.vercel.app` pelo domínio final em `index.html`, `sitemap.xml` e `robots.txt`.

## Publicar
1. Envia a pasta para um repositório GitHub (os ficheiros ficam na raiz do repositório).
2. Vercel → Add New Project → importa o repositório (Framework: Other, sem build command).
3. Domínio próprio: Settings → Domains.
