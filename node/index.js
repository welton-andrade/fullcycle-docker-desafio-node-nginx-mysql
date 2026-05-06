const express = require('express');
const mysql = require('mysql2/promise');

const app = express();
const PORT = 3000;

const dbConfig = {
  host: process.env.DB_HOST || 'db',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'root',
  database: process.env.DB_NAME || 'fullcycle',
};

const NAMES = [
  'Wesley', 'Luiz', 'Ana', 'Carlos', 'Beatriz',
  'Diego', 'Fernanda', 'Gabriel', 'Helena', 'Igor'
];

async function getConnection(retries = 10, delay = 3000) {
  for (let i = 0; i < retries; i++) {
    try {
      const conn = await mysql.createConnection(dbConfig);
      return conn;
    } catch (err) {
      console.log(`DB not ready, retrying (${i + 1}/${retries})...`);
      await new Promise(res => setTimeout(res, delay));
    }
  }
  throw new Error('Could not connect to the database after multiple retries.');
}

async function initDB() {
  const conn = await getConnection();
  await conn.execute(`
    CREATE TABLE IF NOT EXISTS people (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
  await conn.end();
  console.log('Database initialized.');
}

app.get('/', async (req, res) => {
  let conn;
  try {
    conn = await mysql.createConnection(dbConfig);

    const randomName = NAMES[Math.floor(Math.random() * NAMES.length)];
    await conn.execute('INSERT INTO people (name) VALUES (?)', [randomName]);

    const [rows] = await conn.execute('SELECT name FROM people ORDER BY created_at DESC');

    const listItems = rows.map(r => `<li>${r.name}</li>`).join('\n');

    res.send(`<!DOCTYPE html>
      <html lang="pt-BR">
      <head>
        <meta charset="UTF-8">
        <title>Full Cycle Rocks!</title>
        <style>
          body { font-family: Arial, sans-serif; max-width: 600px; margin: 40px auto; padding: 0 20px; }
          h1 { color: #333; }
          ul { line-height: 2; }
        </style>
      </head>
      <body>
        <h1>Full Cycle Rocks!</h1>
        <ul>
          ${listItems}
        </ul>
      </body>
      </html>`);
  } catch (err) {
    console.error(err);
    res.status(500).send('Erro ao conectar ao banco de dados.');
  } finally {
    if (conn) await conn.end();
  }
});

initDB().then(() => {
  app.listen(PORT, () => console.log(`Node.js rodando na porta ${PORT}`));
}).catch(err => {
  console.error('Falha ao inicializar:', err);
  process.exit(1);
});
