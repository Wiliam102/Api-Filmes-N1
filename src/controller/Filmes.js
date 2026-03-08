import { openDb } from "../configDB.js";

export default async function createTable() {

  const db = await openDb();

  await db.exec(`
    CREATE TABLE IF NOT EXISTS movies (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      genre TEXT
    )
  `);

  console.log("Tabela movies criada ou já existente");

}

// listar filmes
export async function getAll(req, res){
    const db = await openDb();
    const movies = await db.all("SELECT * FROM movies")
    res.json(movies);
}
// adicionar filmes
export async function save(req, res) {
    const movie = req.body;
    const db = await openDb();
    await db.run(
        "INSERT INTO movies (title, genre) VALUES(?, ?)", [movie.title, movie.genre]
    );
    res.json({message:"filme adicionado com sucesso"})
}