# Desafio de Docker com Node.js para a Full Cycle

Aplicação com Nginx como proxy reverso, Node.js e MySQL, orquestrada com Docker Compose.

## 🚀 Como executar

```bash
docker-compose up
```

Aguarde todos os serviços subirem. O MySQL demora alguns segundos — quando aparecer `Node.js rodando na porta 3000` nos logs, a aplicação está pronta.

## 🌐 Acessando a aplicação

> ⚠️ **Importante:** acesse exatamente a URL abaixo, sem nenhum caminho adicional.
> Alguns browsers (como o Chrome) podem redirecionar para `/index.html` por cache — nesse caso use uma **aba anônima** ou o `curl`.

**Via browser (aba anônima recomendada):**
```
http://localhost:8080
```

**Via terminal:**
```bash
curl http://localhost:8080
```

A resposta esperada é uma página HTML com:
```html
<h1>Full Cycle Rocks!</h1>
- Wesley
- Luiz
- ...
```

> A cada acesso, um novo nome é inserido no banco e exibido na lista.

## 🏗️ Arquitetura

```
Usuário → Nginx :8080 → Node.js :3000 → MySQL
```

- **Nginx** recebe as requisições na porta 8080 e faz proxy reverso para o Node.js
- **Node.js** insere um nome aleatório na tabela `people` e retorna a lista completa
- **MySQL** persiste os dados com volume Docker