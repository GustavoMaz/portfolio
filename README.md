# Portfólio | Gustavo Mazurkiewitz

Meu portfólio pessoal, com projetos, experiência e as tecnologias com que trabalho.

**Acesse: [gustavomaz.dev.br](https://gustavomaz.dev.br)**

[![Página inicial do portfólio, com o nome Gustavo Mazurkiewitz e um nó 3D verde](public/og-image.jpg)](https://gustavomaz.dev.br)

## Tecnologias

- [Astro](https://astro.build) para gerar o site estático
- TypeScript nos scripts de interação
- [Three.js](https://threejs.org) no nó 3D da página inicial
- [Lenis](https://github.com/darkroomengineering/lenis) no scroll suave
- CSS puro, sem framework

## Detalhes da implementação

- O nó 3D gira continuamente e acompanha o mouse. O material é desenhado em um canvas, sem carregar texturas externas.
- As seções aparecem conforme o scroll, usando `IntersectionObserver`. Sem JavaScript, o conteúdo continua visível.
- Os cards têm um brilho que segue o cursor, calculado apenas para os que estão na tela.
- As animações respeitam a preferência `prefers-reduced-motion` do sistema.

## Rodando localmente

Requer Node.js 22.23.4 ou superior.

```bash
git clone https://github.com/GustavoMaz/portfolio.git
cd portfolio
npm install
npm run dev
```

O site fica disponível em `http://localhost:4321`.

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera a versão de produção em `dist/` |
| `npm run preview` | Serve localmente a versão gerada |

## Estrutura

```text
src/
├── assets/       imagens otimizadas pelo Astro
├── components/   seções da página e elementos de interface
├── layouts/      HTML base, metadados e SEO
├── pages/        página inicial
├── scripts/      nó 3D, scroll e efeitos de interação
└── styles/       estilos globais
```

## Deploy

Cada push na `main` publica o site no GitHub Pages por meio do [GitHub Actions](.github/workflows/deploy.yml).

## Contato

[LinkedIn](https://www.linkedin.com/in/gustavo-mazurkiewitz-665058301/) · [GitHub](https://github.com/GustavoMaz)
