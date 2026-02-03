import http from "http";

// Função auxiliar para enviar respostas JSON
const sendJSON = (res, statusCode, data) => {
  res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data, null, 2));
};

const server = http.createServer(async (req, res) => {
  console.log("Rota recebida:", req.url);

  try {
    // Rota para buscar um post específico com validação
    if (req.url.startsWith("/posts/")) {
      const urlParts = req.url.split("/");
      const postId = urlParts[2];

      // 1. Validar se o ID é um número
      if (isNaN(postId)) {
        sendJSON(res, 400, { error: "Bad Request", message: "O ID do post deve ser um número." });
        return;
      }

      const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`);
      const data = await response.json();

      // 2. Retornar 404 se o recurso não for encontrado
      // A API de exemplo retorna um objeto vazio {} se não encontrar
      if (Object.keys(data).length === 0) {
        sendJSON(res, 404, { error: "Not Found", message: `Post com ID ${postId} não encontrado.` });
        return;
      }

      sendJSON(res, 200, data);
      return;
    }

    // Rota para buscar todos os posts (sem alterações)
    if (req.url === "/posts") {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");
        const data = await response.json();
        sendJSON(res, 200, data);
        return;
    }

    // Rota padrão não encontrada
    sendJSON(res, 404, { error: "Not Found", message: `A rota '${req.url}' não existe.` });

  } catch (error) {
    // 3. Tratamento de erro global para falhas inesperadas (ex: API externa fora do ar)
    console.error("Erro inesperado no servidor:", error);
    sendJSON(res, 500, { error: "Internal Server Error", message: "Ocorreu um erro inesperado no servidor." });
  }
});

server.listen(3000, () => {
  console.log("Servidor Nível 4 rodando em http://localhost:3000");
});
