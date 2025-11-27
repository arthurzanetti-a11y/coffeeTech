const mysql = require('mysql2/promise');
// BUG 8: O arquivo .env não está sendo lido. Falta uma biblioteca aqui.
require('dotenv').config();

const connectDB = async () => {
  try {
    // BUG 9: Os nomes das variáveis (process.env.XXX) não batem com o arquivo .env
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST, 
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME
    });

    console.log('🔌 MySQL Conectado com Sucesso!');
    return connection;

  } catch (error) {
    console.error('Erro ao conectar ao MySQL:', error.message);
    process.exit(1);
  }
};

// BUG 10: Estamos exportando um objeto {}, mas o server.js espera uma função direta.
module.exports = connectDB;