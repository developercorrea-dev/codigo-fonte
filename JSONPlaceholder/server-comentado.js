import http from "http";  // Importa o módulo HTTP nativo do Node.js

// Principal função principal do módulo http que constrói o objeto do servidor
const server = http.createServer(async (req, res) => {
  console.log("Rota recebida:", req.url); // ajuda a provar que seu Node recebeu algo

  // Rota /posts
  if (req.url === "/posts") {
    /*
    Faz requisição para um servidor externo (a JSONPlaceholder) para buscar os dados dos posts
    O await faz o nosso código esperar até que essa busca termine.
    */
    const response = await fetch("https://jsonplaceholder.typicode.com/posts"); 

    /*
    A resposta do fetch não vem pronta. 
    Precisamos usar o método .json() para extrair o corpo da resposta e transformá-lo em um objeto/array JavaScript que possamos usar. 
    O await também é necessário aqui.
    */
    const posts = await response.json();

    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("--- Gerado pela API (posts) ---\n\n" + JSON.stringify(posts, null, 2));
    return;
  }

  // Rota /users
  if (req.url === "/users") {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await response.json();

    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("--- Gerado pela API (users) ---\n\n" + JSON.stringify(users, null, 2));
    return;
  }

  // 
  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Rota não encontrada!");
});

// Efetivamente inicia o servidor e o faz "ouvir" por requisições.
server.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});