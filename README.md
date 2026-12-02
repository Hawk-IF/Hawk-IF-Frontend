# Hawk-IF-Frontend

Frontend do projeto **Hawk-IF**. Este repositório contém a aplicação web responsável por disponibilizar a interface de interação com o sistema, permitindo autenticação de usuários, consulta de informações e, futuramente, gerenciamento de salas, agendamentos e recursos disponíveis.

O projeto é desenvolvido com React, TypeScript e Vite, seguindo princípios de **Arquitetura Limpa**, **Arquitetura Hexagonal** e **Domain-Driven Design (DDD)**, buscando manter a separação de responsabilidades, a testabilidade e a facilidade de evolução.

---

## 🧱 Arquitetura

O projeto adota uma arquitetura baseada em camadas, separando as regras de negócio das tecnologias utilizadas para interação com o usuário e com serviços externos.

A estrutura é organizada em quatro áreas principais:

| Camada | Responsabilidade |
|---|---|
| `core` | Configuração e composição das dependências compartilhadas. |
| `domain` | Entidades, objetos de valor, validações e regras de negócio. |
| `application` | Casos de uso e contratos de comunicação entre as camadas. |
| `infrastructure` | Implementações concretas dos adaptadores de entrada e saída. |

### Organização das camadas

```text
src/
├── core/                       # Configuração e injeção de dependências
│   └── di/
│       ├── RepositoryDependencies.ts
│       └── UseCaseDependencies.ts
│
├── domain/                     # Núcleo das regras de negócio
│   ├── entities/               # Entidades de domínio
│   │   ├── access/
│   │   ├── devices/
│   │   ├── events/
│   │   ├── locations/
│   │   └── schedulings/
│   ├── valueObjects/           # Objetos de valor
│   ├── validators/             # Validadores de domínio
│   └── exceptions/             # Exceções de domínio
│
├── application/                # Regras de aplicação
│   ├── exceptions/             # Exceções da aplicação
│   ├── ports/
│   │   ├── input/              # Contratos dos casos de uso
│   │   ├── output/             # Contratos dos repositórios
│   │   └── shared/             # Contratos compartilhados
│   └── usecases/               # Implementações dos casos de uso
│
└── infrastructure/             # Adaptadores e implementações técnicas
    ├── adapters/
    │   ├── input/
    │   │   └── web/            # Aplicação React
    │   └── output/
    │       └── api/            # Integração HTTP com o Backend
    └── config/                 # Configurações de infraestrutura
```

### Core

A camada `core` concentra a composição das dependências utilizadas pela aplicação.

A injeção de dependências é organizada em dois pontos:

- **RepositoryDependencies:** instancia os repositórios concretos e disponibiliza suas implementações.
- **UseCaseDependencies:** instancia os casos de uso, associando-os aos respectivos repositórios.

Dessa forma, os componentes da interface não precisam instanciar diretamente repositórios ou conhecer detalhes da comunicação HTTP.

### Domain

A camada `domain` concentra as regras de negócio independentes de frameworks e tecnologias externas.

As entidades são organizadas por contexto:

- `access`: usuários, grupos e vínculos entre usuários e grupos.
- `devices`: dispositivos.
- `events`: eventos.
- `locations`: instituições, campi, blocos, salas e seções.
- `schedulings`: agendamentos.

Os objetos de valor encapsulam conceitos que possuem validação própria, como `Email` e `UUID`.

As classes base `BaseEntity` e `BaseValueObject` centralizam comportamentos compartilhados pelas respectivas abstrações.

### Application

A camada `application` coordena as operações do sistema por meio dos casos de uso.

Os contratos são separados em:

- **Input ports:** definem as operações disponibilizadas pela aplicação.
- **Output ports:** definem as dependências externas necessárias para executar essas operações.
- **Shared:** reúne contratos compartilhados, como os parâmetros e resultados de paginação.

Entre os casos de uso implementados estão:

- Autenticação por desenvolvimento, SUAP e sistema.
- Cadastro de usuários.
- Verificação e atualização de tokens.
- Encerramento de sessão.
- Recuperação do usuário autenticado.
- Consulta aos grupos do usuário autenticado.
- Consulta de instituições e campi.

### Infrastructure

A camada `infrastructure` contém as implementações concretas dos contratos definidos pela aplicação.

Os adaptadores são separados conforme sua direção de comunicação:

- **Input adapters:** recebem interações externas e as encaminham para os casos de uso. Atualmente, a aplicação web React é o principal adaptador de entrada.
- **Output adapters:** implementam as integrações necessárias com serviços externos. Atualmente, a comunicação com o Backend é realizada por meio de Axios.

---

## 🖥️ Aplicação Web

A aplicação React está localizada em:

```text
src/infrastructure/adapters/input/web/
```

Sua organização segue uma abordagem orientada a funcionalidades, mantendo componentes compartilhados separados dos elementos específicos de cada funcionalidade.

```text
web/
├── assets/                     # Imagens e recursos estáticos
├── contexts/                   # Contextos globais do React
│   └── AuthContext.tsx
├── features/                   # Funcionalidades da aplicação
│   └── auth/
│       ├── components/         # Componentes de autenticação
│       └── schemas/            # Schemas dos formulários
├── layouts/                    # Estruturas visuais das páginas
├── lib/                        # Configurações e utilitários
├── pages/                      # Páginas da aplicação
│   ├── auth/
│   └── dashboard/
├── routes/                     # Configuração das rotas
├── shared/                     # Recursos compartilhados
│   ├── components/
│   │   └── ui/                 # Componentes de interface
│   ├── hooks/                  # Hooks reutilizáveis
│   └── utils/                  # Utilitários compartilhados
├── public/                     # Arquivos públicos
├── App.tsx
├── main.tsx
└── style.css
```

### Autenticação

O gerenciamento da autenticação é centralizado no `AuthContext`, disponibilizado por meio do `AuthProvider`.

Esse contexto utiliza os casos de uso da aplicação para disponibilizar operações como:

- Cadastro de usuários.
- Login por desenvolvimento.
- Login pelo SUAP.
- Login pelo sistema.
- Verificação da autenticação.
- Recuperação dos dados do usuário autenticado.
- Atualização de tokens.
- Logout.

As operações assíncronas são gerenciadas com **TanStack React Query**, utilizando mutations e queries conforme a natureza da operação.

### Rotas e layouts

A navegação utiliza React Router e é organizada em três módulos:

- `AppRoutes`: verifica o estado de autenticação e direciona o usuário para o conjunto de rotas correspondente.
- `AuthRoutes`: disponibiliza as páginas de login e cadastro.
- `DashboardRoutes`: disponibiliza as páginas destinadas aos usuários autenticados.

Os layouts são separados por contexto:

- `AuthLayout`: estrutura visual das páginas de autenticação.
- `DashboardLayout`: estrutura visual da área autenticada.

Também existem páginas específicas para carregamento e rota não encontrada.

### Componentes compartilhados

A pasta `shared/components` contém componentes reutilizáveis, incluindo:

- `ErrorAlert`: apresentação de mensagens de erro.
- `FormField`: integração de campos de formulário com React Hook Form.
- `FormSelect`: campo de seleção integrado ao formulário.
- `FormPaginatedSelect`: seleção com carregamento paginado.

A pasta `shared/components/ui` concentra componentes de interface construídos com Radix UI e shadcn/ui, como botões, campos, inputs, labels, seletores, badges e separadores.

### Hooks compartilhados

Os hooks reutilizáveis incluem:

- `useBreakpoint`: identificação de breakpoints responsivos.
- `useCampusInfinite`: consulta paginada e incremental de campi.
- `useInstitutionsInfinite`: consulta paginada e incremental de instituições.

### Validação de formulários

Os formulários utilizam React Hook Form, Zod e `@hookform/resolvers`.

Os schemas são mantidos próximos das funcionalidades que os utilizam, permitindo centralizar as regras de validação e a inferência dos tipos.

A validação de força de senha utiliza `@zxcvbn-ts/core` e seu pacote de vocabulário comum, por meio do utilitário `PasswordStrongerValidator`.

---

## 🌐 Integração com o Backend

A comunicação HTTP é centralizada no adaptador de saída:

```text
src/infrastructure/adapters/output/api/
├── clients/
│   └── mainApi.ts
├── exceptions/
├── factories/
│   └── ExceptionMapperFactory.ts
├── mappers/
└── repositories/
    ├── BaseRepository.ts
    ├── access/
    ├── auth/
    ├── devices/
    └── locations/
```

### Cliente HTTP

O cliente principal é configurado em `mainApi.ts`, utilizando Axios.

As configurações da integração são centralizadas em `infrastructure/config/Settings.ts`, que disponibiliza informações como:

- Ambiente de execução.
- URL da API.
- Tempo limite das requisições.
- Identificação dos ambientes de desenvolvimento e produção.

### Repositórios

Os repositórios implementam os contratos definidos nos output ports da aplicação.

A classe abstrata `BaseRepository` centraliza comportamentos comuns:

- Execução e tratamento de requisições.
- Conversão de erros por meio da fábrica de mapeadores.
- Tratamento de respostas não encontradas em operações que permitem retorno nulo.
- Tratamento de operações paginadas.
- Limitação do tamanho máximo das consultas paginadas.

Os repositórios são organizados por contexto, como autenticação, acesso, dispositivos e localizações.

### Tratamento de exceções

O tratamento de erros da integração é organizado por meio de exceções e mapeadores específicos.

A `ExceptionMapperFactory` centraliza a criação das exceções apropriadas a partir dos erros recebidos da infraestrutura HTTP.

Essa abordagem permite que os repositórios convertam erros técnicos em exceções compreensíveis pelas camadas superiores, evitando que detalhes do Axios sejam propagados diretamente pela aplicação.

---

## 📚 Bibliotecas utilizadas

As dependências estão organizadas em `dependencies` e `devDependencies` no `package.json`.

### Produção

| Biblioteca | Responsabilidade |
|---|---|
| `react` / `react-dom` | Construção e renderização da interface. |
| `react-router` | Gerenciamento de rotas e navegação. |
| `@tanstack/react-query` | Gerenciamento de estado assíncrono, cache e requisições. |
| `axios` | Cliente HTTP para comunicação com o Backend. |
| `react-hook-form` | Gerenciamento de formulários. |
| `@hookform/resolvers` | Integração entre React Hook Form e bibliotecas de validação. |
| `zod` | Validação de dados e inferência de tipos. |
| `@zxcvbn-ts/core` | Avaliação da força de senhas. |
| `@zxcvbn-ts/language-common` | Vocabulário e estruturas linguísticas para avaliação de senhas. |
| `tailwindcss` | Estilização utilitária. |
| `@tailwindcss/vite` | Integração do Tailwind CSS com Vite. |
| `tw-animate-css` | Classes e animações CSS. |
| `radix-ui` | Primitivos acessíveis para componentes de interface. |
| `shadcn` | Ferramentas e configuração dos componentes shadcn/ui. |
| `class-variance-authority` | Gerenciamento de variantes de componentes. |
| `cmdk` | Construção de interfaces de command menu. |
| `lucide-react` | Biblioteca de ícones. |
| `usehooks-ts` | Hooks utilitários para React e TypeScript. |
| `@fontsource-variable/geist` | Tipografia Geist. |
| `cn` | Utilitário de composição de classes CSS. |

### Desenvolvimento

| Biblioteca | Responsabilidade |
|---|---|
| `vite` | Servidor de desenvolvimento e ferramenta de build. |
| `@vitejs/plugin-react` | Integração do React com Vite. |
| `typescript` | Tipagem estática. |
| `vitest` | Execução de testes automatizados. |
| `jsdom` | Simulação do ambiente DOM durante os testes. |
| `@testing-library/react` | Testes de componentes React. |
| `@testing-library/user-event` | Simulação de interações do usuário. |
| `@testing-library/jest-dom` | Matchers adicionais para testes de DOM. |
| `msw` | Interceptação e simulação de requisições HTTP. |
| `eslint` | Análise estática e identificação de problemas no código. |
| `typescript-eslint` | Regras de ESLint para TypeScript. |
| `@eslint/js` | Configurações recomendadas para JavaScript. |
| `@tanstack/eslint-plugin-query` | Regras de lint para TanStack Query. |
| `@vitest/eslint-plugin` | Regras de lint para Vitest. |
| `eslint-plugin-react-hooks` | Regras relacionadas aos React Hooks. |
| `eslint-plugin-react-refresh` | Regras relacionadas ao React Fast Refresh. |
| `globals` | Definições de variáveis globais para ESLint. |
| `prettier` | Formatação automática de código. |
| `husky` | Gerenciamento de Git Hooks. |
| `lint-staged` | Execução de tarefas em arquivos staged. |
| `@types/node` | Definições de tipos do Node.js. |
| `@types/react` / `@types/react-dom` | Definições de tipos do React. |

---

## ⚙️ Configuração do ambiente

A configuração da integração com o Backend utiliza variáveis de ambiente disponibilizadas pelo Vite.

| Variável | Descrição |
|---|---|
| `VITE_API_URL` | URL base do Backend. |
| `VITE_API_TIMEOUT` | Tempo limite das requisições HTTP, em milissegundos. |

Crie um arquivo `.env` na raiz do projeto:

```env
VITE_API_URL=http://localhost:8000
VITE_API_TIMEOUT=30000
```

Ajuste os valores conforme o ambiente utilizado.

> Variáveis com o prefixo `VITE_` são disponibilizadas ao código executado no navegador. Não armazene segredos, senhas ou credenciais privadas nessas variáveis.

---

## 🚀 Como executar o projeto

### Pré-requisitos

- Node.js compatível com Vite 8.
- npm.
- Acesso ao Backend, quando forem necessárias operações que dependam da API.

### Instalação

Clone o repositório e acesse a pasta do projeto:

```bash
git clone https://github.com/Hawk-IF/Hawk-IF-Frontend.git

cd Hawk-IF-Frontend
```

Instale as dependências:

```bash
npm install
```

O script `prepare` executa o Husky durante a instalação, preparando os Git Hooks configurados no projeto.

### Desenvolvimento

Inicie o servidor de desenvolvimento:

```bash
npm run web
```

Por padrão, o Vite disponibiliza a aplicação em:

```text
http://localhost:5173
```

### Build

Para verificar os tipos e gerar a versão de produção:

```bash
npm run build-web
```

Esse comando executa:

1. `tsc`: realiza a verificação de tipos do TypeScript.
2. `vite build`: gera os arquivos otimizados da aplicação.

Como o projeto utiliza a configuração padrão de diretório raiz do Vite, o build é gerado em:

```text
dist/
```

### Preview do build

Após gerar o build, é possível executá-lo localmente:

```bash
npm run preview-web
```

O servidor de preview utiliza a porta `5173`.

---

## 🐳 Docker

O projeto possui arquivos para execução em contêineres:

```text
docker/
├── Dockerfile.development
└── entrypoint.sh

.dockerignore
```

O `Dockerfile.development` utiliza uma imagem Node.js, instala as dependências e executa a aplicação com um usuário não privilegiado.

O `entrypoint.sh` seleciona o comportamento de inicialização conforme a variável `ENVIRONMENT` ou `NODE_ENV`:

- Em desenvolvimento, inicia o servidor Vite com acesso externo ao contêiner.
- Em staging ou produção, tenta executar o build e iniciar o servidor configurado no script.

---

## 🧪 Testes

Os testes automatizados utilizam Vitest, Testing Library e JSDOM.

A estrutura de testes acompanha a organização das camadas da aplicação:

```text
tests/
├── application/
│   └── usecases/
│       ├── access/
│       ├── auth/
│       └── locations/
│
├── domain/
│   ├── entities/
│   └── valueObjects/
│
├── infrastructure/
│   └── adapters/
│       ├── input/
│       │   └── web/
│       └── output/
│           └── api/
│
└── setup.ts
```

### Configuração

A configuração do Vitest está definida em `vite.config.mts`.

| Configuração | Valor |
|---|---|
| Ambiente | `jsdom` |
| Globals | Habilitado |
| Setup | `tests/setup.ts` |

O arquivo `tests/setup.ts` configura o `@testing-library/jest-dom` e disponibiliza mocks de funcionalidades do DOM utilizadas pelos componentes, como operações de captura de ponteiro e rolagem.

### Cobertura dos testes

Os testes estão organizados para verificar diferentes partes do sistema:

- **Application:** execução dos casos de uso e interação com os contratos de saída.
- **Domain:** comportamento das entidades e objetos de valor.
- **Web:** contexto de autenticação, formulários, rotas, componentes compartilhados e hooks.
- **API:** cliente HTTP, repositórios, exceções e mapeadores.

O MSW está disponível como dependência para interceptação de requisições HTTP em testes.

### Executar testes

Para executar toda a suíte:

```bash
npm run test
```

O comando utiliza:

```bash
vitest run --passWithNoTests
```

---

## 🛠️ Scripts disponíveis

| Script | Comando | Descrição |
|---|---|---|
| `prepare` | `husky` | Prepara os Git Hooks. |
| `web` | `vite` | Inicia o servidor de desenvolvimento. |
| `build-web` | `tsc && vite build` | Verifica os tipos e gera o build. |
| `preview-web` | `vite preview --host --port 5173` | Executa o preview do build. |
| `lint` | `eslint . --max-warnings 0` | Executa o ESLint sem permitir warnings. |
| `type-check` | `tsc --noEmit` | Verifica os tipos sem gerar arquivos. |
| `test` | `vitest run --passWithNoTests` | Executa os testes automatizados. |
| `lint-staged` | `lint-staged` | Executa tarefas nos arquivos staged. |

### Formatação e Git Hooks

O `lint-staged` está configurado para aplicar tarefas específicas aos arquivos modificados:

- Arquivos JavaScript e TypeScript: executa ESLint com correção automática e Prettier.
- Arquivos JSON, Markdown e CSS: executa Prettier.

---

## 📐 Padrões de desenvolvimento

Para manter a consistência da arquitetura e facilitar a manutenção, o projeto adota algumas diretrizes:

- Manter as regras de negócio independentes de frameworks e bibliotecas externas.
- Definir contratos nas portas da aplicação e implementá-los por meio dos adaptadores de infraestrutura.
- Centralizar a instanciação das dependências na camada `core`.
- Utilizar casos de uso para orquestrar operações da aplicação.
- Manter componentes e hooks reutilizáveis na pasta `shared`.
- Organizar componentes específicos dentro de suas respectivas funcionalidades.
- Utilizar schemas Zod para validação de dados de entrada.
- Priorizar tipagem explícita e evitar o uso desnecessário de `any`.
- Escrever testes para validar o comportamento das camadas e dos componentes.
- Utilizar os scripts de lint, type-check e testes antes de integrar alterações.

---

## 🔗 Repositório

- **GitHub:** https://github.com/Hawk-IF/Hawk-IF-Frontend
- **Issues:** https://github.com/Hawk-IF/Hawk-IF-Frontend/issues