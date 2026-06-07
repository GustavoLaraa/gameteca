# Minha Gameteca - Microsserviços com Node.js e Express

Projeto feito para a atividade prática de microsserviços. A aplicação representa uma plataforma simples de coleção de jogos, separada em três serviços independentes.

## Arquitetura do projeto

```txt
minha-gameteca/
├── catalogo-service/
│   ├── package.json
│   └── server.js
├── usuarios-service/
│   ├── package.json
│   └── server.js
├── biblioteca-service/
│   ├── package.json
│   └── server.js
├── Gameteca Microsservicos.postman_collection.json
└── README.md
```

## Serviços

| Serviço | Porta | Responsabilidade |
|---|---:|---|
| catalogo-service | 3001 | Gerencia o catálogo de jogos |
| usuarios-service | 3002 | Gerencia os usuários |
| biblioteca-service | 3000 | Relaciona usuários e jogos, consumindo os outros serviços via HTTP |

## Como executar

É necessário ter o Node.js instalado.

### 1. Instalar as dependências

Abra um terminal na pasta raiz do projeto e execute:

```bash
cd catalogo-service
npm install

cd ../usuarios-service
npm install

cd ../biblioteca-service
npm install
```

### 2. Rodar os três serviços

Abra três terminais separados.

Terminal 1:

```bash
cd catalogo-service
npm start
```

Terminal 2:

```bash
cd usuarios-service
npm start
```

Terminal 3:

```bash
cd biblioteca-service
npm start
```

Os serviços devem ficar rodando assim:

- catalogo-service: http://localhost:3001
- usuarios-service: http://localhost:3002
- biblioteca-service: http://localhost:3000

## Rotas do catalogo-service

### Listar jogos

```http
GET http://localhost:3001/jogos
```

### Buscar jogo por ID

```http
GET http://localhost:3001/jogos/10
```

### Cadastrar jogo

```http
POST http://localhost:3001/jogos
Content-Type: application/json

{
  "titulo": "Celeste",
  "plataforma": "PC",
  "genero": "Plataforma"
}
```

### Remover jogo

```http
DELETE http://localhost:3001/jogos/10
```

## Rotas do usuarios-service

### Listar usuários

```http
GET http://localhost:3002/usuarios
```

### Buscar usuário por ID

```http
GET http://localhost:3002/usuarios/1
```

### Cadastrar usuário

```http
POST http://localhost:3002/usuarios
Content-Type: application/json

{
  "nome": "José Victor",
  "email": "jose@email.com"
}
```

## Rotas do biblioteca-service

### Adicionar jogo à biblioteca

```http
POST http://localhost:3000/biblioteca
Content-Type: application/json

{
  "usuarioId": 1,
  "jogoId": 10
}
```

### Buscar biblioteca completa do usuário

```http
GET http://localhost:3000/biblioteca/1
```

Exemplo de resposta:

```json
{
  "id": 1,
  "nome": "Ana",
  "email": "ana@email.com",
  "jogos": [
    {
      "id": 10,
      "titulo": "Hollow Knight",
      "plataforma": "PC",
      "genero": "Metroidvania"
    },
    {
      "id": 12,
      "titulo": "Hades",
      "plataforma": "Switch",
      "genero": "Roguelike"
    }
  ]
}
```

## Testando no Postman

Na raiz do projeto existe o arquivo:

```txt
Gameteca Microsservicos.postman_collection.json
```

No Postman, clique em **Import**, selecione esse arquivo e teste as requisições prontas.

## Reflexão obrigatória

Se o catalogo-service estiver fora do ar, o biblioteca-service não consegue buscar os dados completos dos jogos. Nesse caso, ele retorna erro 503 informando que houve falha na comunicação entre os microsserviços. Se o usuarios-service estiver fora do ar, acontece algo parecido, porque a biblioteca precisa buscar os dados do usuário antes de montar a resposta final.

A principal vantagem dessa separação é que cada parte do sistema fica mais independente. O catálogo pode ser alterado sem mexer diretamente no serviço de usuários, e o serviço de biblioteca apenas consome os dados dos outros serviços. Isso deixa o projeto mais organizado e mostra melhor a ideia de microsserviços, onde cada serviço tem sua própria responsabilidade.

Por outro lado, também aparecem problemas novos. Em um sistema monolítico, tudo está no mesmo servidor, então a comunicação é mais simples. Com microsserviços, é necessário lidar com portas diferentes, serviços que podem ficar fora do ar, erros de rede e chamadas HTTP entre serviços. Por isso, o tratamento de erro é muito importante nesse tipo de arquitetura.
