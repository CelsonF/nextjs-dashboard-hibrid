# Next.js Dashboard Híbrido

Este é um projeto de dashboard híbrido desenvolvido com Next.js, utilizando Server-Sent Events (SSE) para atualizações em tempo real.

## 🚀 Funcionalidades

- **Atualizações em tempo real**: A tabela é atualizada automaticamente sempre que há alterações no servidor.
- **Edição de dados**: Permite editar os dados diretamente no front-end e refletir as alterações no back-end.

## 🛠️ Pré-requisitos

Antes de começar, certifique-se de ter as seguintes ferramentas instaladas em sua máquina:

- **Node.js** (versão 14 ou superior)
- **npm** (gerenciador de pacotes do Node.js)

## 📦 Instalação

1. Clone o repositório:

   ```bash
   git clone https://github.com/CelsonF/nextjs-dashboard-hibrid.git
   ```

2. Navegue até o diretório do projeto:

   ```bash
   cd nextjs-dashboard-hibrid
   ```

3. Instale as dependências:

   ```bash
   npm install
   ```

## 🖥️ Executando o Projeto Localmente

1. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

2. Abra o navegador e acesse:

   ```bash
   http://localhost:3000/dashboard
   ```

## 🌐 Rotas da API

- **`GET /api/metrics-stream`**: Envia atualizações em tempo real dos dados da tabela usando SSE.
- **`PUT /api/metrics`**: Atualiza os dados da tabela no back-end.

## 🛠️ Tecnologias Utilizadas

- **Next.js**: Framework React para renderização híbrida.
- **Server-Sent Events (SSE)**: Para atualizações em tempo real.
- **TypeScript**: Superset do JavaScript para tipagem estática.

## 📝 Licença

Este projeto está sob a licença MIT. Sinta-se à vontade para usá-lo e modificá-lo como desejar.

---

Feito com ❤️ por [CelsonF](https://github.com/CelsonF).
