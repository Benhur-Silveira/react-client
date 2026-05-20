// mock/server.cjs
// Servidor json-server customizado com suporte a paginação e busca.
// Execute com: node mock/server.cjs
// Porta padrão: 3001

const jsonServer = require("json-server");
const path = require("path");

const server = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, "db.json"));
const middlewares = jsonServer.defaults();

server.use(middlewares);
server.use(jsonServer.bodyParser);

// Rota customizada: GET /contratos?page=1&pageSize=5&search=termo
server.get("/contratos", (req, res) => {
  const db = router.db; // lowdb instance
  const { page = "1", pageSize = "5", search = "" } = req.query;

  const pageNum = Math.max(1, parseInt(page, 10));
  const pageSizeNum = Math.max(1, parseInt(pageSize, 10));
  const termo = search.trim().toLowerCase();

  let contratos = db.get("contratos").value();

  // Filtro de busca
  if (termo) {
    contratos = contratos.filter(
      (c) =>
        c.nomeContrato.toLowerCase().includes(termo) ||
        c.grupoContrato.toLowerCase().includes(termo) ||
        String(c.numeroContrato).includes(termo)
    );
  }

  // Paginação
  const totalItems = contratos.length;
  const totalPages = Math.ceil(totalItems / pageSizeNum) || 1;
  const safePage = Math.min(pageNum, totalPages);
  const startIndex = (safePage - 1) * pageSizeNum;
  const contracts = contratos.slice(startIndex, startIndex + pageSizeNum);

  // Resposta no mesmo formato que o Axios retornaria (response.data)
  res.json({
    contracts,
    totalItems,
    totalPages,
    page: safePage,
    pageSize: pageSizeNum,
  });
});

// Demais rotas padrão do json-server (CRUD completo nos recursos do db.json)
server.use(router);

const PORT = 3001;
server.listen(PORT, () => {
  console.log(`\n🟢  Mock JSON Server rodando em http://localhost:${PORT}`);
  console.log(`   GET /contratos?page=1&pageSize=5&search=`);
  console.log(`   GET /contratos/:id\n`);
});
