
import createTable from './controller/Filmes.js'
import { getAll, save } from './controller/Filmes.js';

import express from 'express'; //importando o express
const app = express(); //Criando o servidor usando o express

app.use(express.json())// middleware

async function startServer() {
const PORT = 3000;// porta que esta rodando

await createTable(); // criando tabela

  app.listen(PORT, () => {
  console.log(`Servidor rodando na porta http://localhost:${PORT}`);

});

}

startServer();


app.get("/filmes", getAll);

app.post("/adicionarfilme", save);


