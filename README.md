# Teste técnico desenvolvedor full-stack

## Objetivo

> Construir uma aplicação fullstack simples e funcional utilizando NextJS com typescript no frontend, NestJS com typescript no backend, banco de dados PostgreSQL e Prisma, focado em boas práticas, integração com APIs REST e arquitetura organizada.

## NextJS

### Pacotes utilizados

#### frontend
- NextJS
- TailwindCSS (framework css)
- Shadcn UI (biblioteca de componentes)
- React Hook Form (gerencia o estado do formulário)
- React Transitions ( gerenciar o estado de envio de dados para o servidor)
- Zod (para criar validações e integrar com React Hook Form)

#### backend
- NestJS
- Prisma
- jwt
- passaport

### Arvore de diretorios
```text
└── app
    ├── backend   Nest
    └── frontend  Next

```
### Rodando localmente

#### Configurando variáveis de ambiente

1. Acessar o diretorio que baixou o clone deste repositório, copiar o "env.example" do raiz para ".env"
2. Acessar o diretorio backend, copiar o "env.example" do raiz para ".env"
3. Acessar o diretorio frontend, copiar o "env.example" do raiz para ".env"

#### Executar o docker compose para levantar o sistema 
###### Vai instalar os pacotes e executar média de 10 a 30 segundos para o ambiente estar de pé no meu computador
```bash
docker compose up -d
#ou
docker-compose up -d
```
> Dependendo do sistema operacional ou a versão do docker tem que usar um comando ou o outro acima.

#### Caso queira acompanhar os logs

```bash
docker compose up
#ou
docker-compose up
```
> Obs.: nos containers está rodando em modo de desenvolvimento para poder fazer alterações e acompanhar o resultado.


### Sobre o sistema

- A parte de armazenamento e controle do token é feita no backend
- A comunicação utilizada  entre o backend e o frontend é o REST
- O frontend tem componentes que rodam em cliente e outros em servidor para poder cachear e melhorar a experiência do cliente.
- Após logar o frontend armazena um cookie com o token para poder validar as partes públicas e privadas.
- O banco de dados escolhido foi o postgresql porque os dados tem uma estrutura bem definida.
---

- ✅ dashboard de produtos
- ✅ formulario produto
- ✅ lista produto com ações para CRUD
- ✅ formulario users (listar, incluir e apagar, não tem o alterar porque tem apenas o campo de senha e password)
- ✅ lista users (listar, incluir e apagar, não tem o alterar porque tem apenas o campo de senha e password)
- ✅ middleware.ts para definir rotas (private e public no NextJS)
- ✅ Meta Dados estático
- ✅ Docker


