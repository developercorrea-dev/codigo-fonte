import http from "http";

const server = http.createServer(async (req, res) => {
  console.log("Rota recebida:", req.url);

  // Rota Principal (Home)
  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(`
      <html>
        <head>
          <title>Meu Servidor Node.js</title>
          <style>
            body { font-family: sans-serif; background-color: #f0f0f0; padding: 20px; }
            h1 { color: #333; }
            ul { list-style: none; padding: 0; }
            li { margin-bottom: 10px; }
            a { text-decoration: none; color: #007BFF; font-size: 1.2em; }
            a:hover { text-decoration: underline; }
          </style>
        </head>
        <body>
          <h1>Página Inicial do Servidor</h1>
          <p>Use os links abaixo para acessar os dados da API:</p>
          <ul>
            <li><a href="/posts">/posts</a> - Lista de Posts</li>
            <li><a href="/users">/users</a> - Lista de Usuários</li>
            <li><a href="/comments">/comments</a> - Lista de Comentários</li>
            <li><a href="/todos">/todos</a> - Lista de Tarefas</li>
          </ul>
        </body>
      </html>
    `);
    return;
  }

  // Rota de Posts
  if (req.url === "/posts") {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    const data = await response.json();
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify(data, null, 2));
    return;
  }

  // Rota de Users
  if (req.url === "/users") {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await response.json();
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify(data, null, 2));
    return;
  }

  // Rota de Comments (NOVO)
  if (req.url === "/comments") {
    const response = await fetch("https://jsonplaceholder.typicode.com/comments");
    const data = await response.json();
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify(data, null, 2));
    return;
  }

  // Rota de Todos (NOVO)
  if (req.url === "/todos") {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos");
    const data = await response.json();
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify(data, null, 2));
    return;
  }

  // Rota não encontrada
  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Erro 404: Rota não encontrada.");
});

server.listen(3000, () => {
  console.log("Servidor Nível 1 rodando em http://localhost:3000");
});
