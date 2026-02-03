import http from "http";

const server = http.createServer(async (req, res) => {
  console.log("Rota recebida:", req.url);

  // Rota para buscar um usuário e seus posts
  // Ex: /users/1/posts
  if (req.url.match(/\/users\/(\d+)\/posts/)) {
    const urlParts = req.url.split("/");
    const userId = urlParts[2];

    // 1. Buscar os dados do usuário
    const userResponse = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
    const userData = await userResponse.json();

    // 2. Buscar os posts desse usuário
    const postsResponse = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
    const postsData = await postsResponse.json();

    // 3. Combinar os dados em um único objeto
    const combinedData = {
      user: userData,
      posts: postsData,
    };

    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify(combinedData, null, 2));
    return;
  }

  // Manter as rotas básicas para teste
  if (req.url === "/posts") {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    const data = await response.json();
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify(data, null, 2));
    return;
  }

  if (req.url === "/users") {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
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
  console.log("Servidor Nível 3 rodando em http://localhost:3000");
});
