# Portfólio — Bruno Lima

Portfólio pessoal desenvolvido para apresentar meus projetos, experiências e tecnologias, com suporte a português e inglês.

🔗 **Acesse o projeto:** [bruno-lima.vercel.app](https://bruno-lima.vercel.app/)

## ✨ Destaques

- Interface responsiva para diferentes tamanhos de tela;
- Internacionalização com português e inglês;
- Animações e transições para uma experiência mais dinâmica;
- Seções de apresentação, tecnologias, projetos, serviços, diferenciais e perguntas frequentes;
- Download do currículo diretamente pelo site;
- Integração com WhatsApp para contato.

## 🛠️ Tecnologias

- [Next.js](https://nextjs.org/) — framework React para aplicações web;
- [React](https://react.dev/) e [TypeScript](https://www.typescriptlang.org/);
- [Tailwind CSS](https://tailwindcss.com/) — estilização;
- [Motion](https://motion.dev/) — animações;
- [next-intl](https://next-intl.dev/) — internacionalização;
- ESLint e Prettier — qualidade e padronização do código;
- Husky e lint-staged — verificações automatizadas durante os commits.

## 🚀 Como executar localmente

### Pré-requisitos

- Node.js;
- pnpm.

### Instalação

Clone o repositório e instale as dependências:

```bash
git clone <url-do-repositorio>
cd portfolio-nextjs
pnpm install
```

Inicie o servidor de desenvolvimento:

```bash
pnpm dev
```

Depois, acesse [http://localhost:3000](http://localhost:3000).

## 📜 Scripts disponíveis

| Comando      | Descrição                                  |
| ------------ | ------------------------------------------ |
| `pnpm dev`   | Inicia o servidor de desenvolvimento       |
| `pnpm build` | Gera a versão de produção                  |
| `pnpm start` | Inicia a aplicação em produção             |
| `pnpm lint`  | Executa o ESLint com correções automáticas |

## 📁 Estrutura principal

```text
src/
├── app/          # Rotas e layouts da aplicação
├── components/   # Componentes reutilizáveis e seções da interface
├── contexts/     # Contextos globais
├── hooks/        # Hooks personalizados
├── i18n/         # Configuração de internacionalização
├── messages/     # Traduções da aplicação
├── mocks/        # Dados utilizados pelas seções do portfólio
└── utils/        # Funções utilitárias
```

## 🌐 Deploy

O projeto está publicado na [Vercel](https://vercel.com/).

## 📄 Licença

Este projeto é um portfólio pessoal. Para reutilização do conteúdo, imagens ou identidade visual, entre em contato com o autor.

## 📬 Contato

Para saber mais sobre o trabalho ou iniciar uma conversa, acesse o [portfólio](https://bruno-lima.vercel.app/).
