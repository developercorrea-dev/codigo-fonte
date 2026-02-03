import http from "http";

const server = http.createServer(async (req, res) => {
  console.log("Rota recebida:", req.url);

  // Rota de Posts (com suporte a ID)
  if (req.url.startsWith("/posts")) {
    const urlParts = req.url.split("/"); // Ex: ["", "posts", "1"]
    const postId = urlParts[2];

    // Se tiver um ID, busca o post específico
    if (postId) {
      const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`);
      const data = await response.json();
      res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
      res.end(JSON.stringify(data, null, 2));
      return;
    } 
    // Senão, lista todos os posts
    else {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts");
      const data = await response.json();
      res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
      res.end(JSON.stringify(data, null, 2));
      return;
    }
  }

  // Rota de Users (com suporte a ID)
  if (req.url.startsWith("/users")) {
    const urlParts = req.url.split("/");
    const userId = urlParts[2];

    if (userId) {
      const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
      const data = await response.json();
      res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
      res.end(JSON.stringify(data, null, 2));
      return;
    } else {
      const response = await fetch("https://jsonplaceholder.typicode.com/users");
      const data = await response.json();
      res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
      res.end(JSON.stringify(data, null, 2));
      return;
    }
  }

  // Rota não encontrada
  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Erro 404: Rota não encontrada.");
});

server.listen(3000, () => {
  console.log("Servidor Nível 2 rodando em http://localhost:3000");
});
