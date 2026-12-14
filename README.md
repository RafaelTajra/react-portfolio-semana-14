# Portfólio pessoal - Semana 14

Entrega parcial do projeto final da disciplina de Desenvolvimento de Interfaces Dinâmicas e Reativas.

## Objetivo e escopo

Criar um portfólio pessoal simples para apresentar minha formação, interesses e projetos públicos do GitHub. Nesta etapa, o foco é organizar o código, configurar a navegação, integrar uma API pública e compartilhar o tema entre as páginas. Não há backend, login ou banco de dados.

## Tecnologias

- React e Vite
- React Router DOM 6
- Tailwind CSS 3.4
- Context API e localStorage
- Fetch API e API pública do GitHub

## Parte 1 - Estrutura de pastas

```text
src/
├── components/       # Button, Card, Header, Footer e Layout
├── pages/            # Home, Sobre e Projetos
├── services/         # api.js: requisições externas
├── contexts/         # ThemeContext.jsx: estado compartilhado
├── hooks/            # useTheme.js: acesso ao contexto
├── App.jsx           # definição das rotas
├── main.jsx          # inicialização do React
└── index.css        # diretivas do Tailwind
tests/
└── api.test.js
```

## Parte 2 - Esqueleto do app

| Rota | Página |
| --- | --- |
| `/` | Apresentação pessoal |
| `/sobre` | Formação e tecnologias |
| `/projetos` | Repositórios públicos consultados pela API |

O BrowserRouter está no `main.jsx`. As rotas são definidas no `App.jsx`. O Layout reúne o Header, Footer e Outlet, que renderiza a página correspondente à rota. O Header usa NavLink para destacar o item ativo. Button e Card são componentes reutilizáveis estilizados com Tailwind.

A página Projetos chama `buscarRepositorios()` dentro de um `useEffect`. O serviço `src/services/api.js` usa `async/await`, `fetch` e `response.ok` para consultar:

```text
https://api.github.com/users/RafaelTajra/repos?sort=updated&per_page=12
```

São exibidos até seis repositórios próprios recentes, com estados de carregamento, erro e lista vazia. A consulta não exige token e está sujeita aos limites da API pública. O cleanup cancela a consulta quando a página é desmontada. A página inicial utiliza uma foto local em `public/foto.webp`. A página Sobre resume minha formação, experiência profissional e acadêmica e reconhecimentos com base no meu perfil do LinkedIn.

## Parte 3 - Context API e tema

O `ThemeContext` compartilha o estado `tema` e a função `alternarTema` com os componentes que estiverem dentro de `ThemeProvider`.

O hook `useTheme()` usa `useContext` para acessar esses valores. O Header chama a função para alternar o tema. Um `useEffect` atualiza a classe `dark` no elemento HTML e grava a preferência no `localStorage`. Ao recarregar a página, o estado inicial recupera a preferência salva. As classes `dark:` do Tailwind aplicam as cores em toda a interface.

## Parte 4 - Reflexão

### Qual a importância de separar pages, components e services em um projeto React que está crescendo?

Separar as responsabilidades facilita a organização, a manutenção e a reutilização do código. A pasta `pages` concentra as telas associadas às rotas. A pasta `components` reúne partes reutilizáveis da interface, como botões e cards, evitando repetir código. A pasta `services` concentra a comunicação com APIs externas, deixando a lógica de requisição separada da apresentação visual.

Com essa estrutura, é possível modificar uma página sem precisar alterar todos os componentes, ou trocar uma API sem espalhar mudanças por várias telas. Os contextos armazenam informações compartilhadas e os hooks facilitam o acesso a essa lógica. Isso torna o projeto mais fácil de entender, testar e ampliar.

## Como executar

Com Node.js 22 e npm instalados:

```bash
npm install
npm run dev
```

Abra o endereço exibido pelo Vite, normalmente `http://localhost:5173`. A página Projetos precisa de internet. A foto é local.

```bash
npm test
npm run build
```

O primeiro comando testa a função de API com respostas simuladas. O segundo gera a versão de produção. Para hospedagem com BrowserRouter, o servidor deve encaminhar rotas da aplicação para `index.html`.

## Roteiro de demonstração

1. Abra Início, Sobre e Projetos pelo menu.
2. Mostre os repositórios carregados da API do GitHub.
3. Ative o tema escuro e navegue entre as páginas.
4. Recarregue a página e confira se o tema foi preservado.
5. Mostre `App.jsx`, `Layout.jsx`, `api.js` e `ThemeContext.jsx` no editor.

## Deploy no Vercel

Importe este repositório no Vercel, selecione o preset Vite e utilize `npm run build` com saída em `dist`. Não são necessárias variáveis de ambiente. O arquivo `vercel.json` encaminha as rotas do React Router ao index.html, permitindo acessar e recarregar /sobre e /projetos diretamente.

## Próxima etapa

Conferir o funcionamento da interface e da API no navegador após o deploy.

## Autor

Rafael Tajra
