// Importa o pacote sqlite3 e habilita mensagens detalhadas
const sqlite3 = require("sqlite3").verbose();

// Cria/abre a conexão com o banco de dados 'teste1.db'
const db = new sqlite3.Database(
  "./infra/teste1.db",
  sqlite3.OPEN_READWRITE | sqlite3.OPEN_CREATE,
  (err) => {
    if (err) {
      return console.error("Erro ao abrir o banco de dados:", err.message);
    }
    console.log("Conectado ao banco de dados SQLite.");
  }
);

// Cria a tabela 'clientes' se não existir
db.run(
  `CREATE TABLE IF NOT EXISTS clientes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      cpf TEXT UNIQUE NOT NULL,
      email TEXT,
      telefone TEXT
    )`,
  (err) => {
    if (err) {
      console.error("Erro ao criar tabela:", err.message);
    } else {
      console.log("Tabela 'clientes' pronta para uso.");
    }
  }
);

// Fecha a conexão
db.close((err) => {
  if (err) {
    console.error("Erro ao fechar o banco:", err.message);
  } else {
    console.log("Conexão com banco encerrada.");
  }
});
