const express = require('express');
const connectDB = require('./db');
// BUG 1: Falta importar a conexão com o banco

// BUG 2: Falta criar a "loja" (instância do app)
// Dica: const app = ...
let connection = null;
const app = express();
const PORT = 3000;

// BUG 3: O Express não sabe ler JSON (falta middleware)
app.use(express.json());

// BUG 4: O site (index.html) não carrega porque não definimos a pasta pública
app.use(express.static('public'));

// BUG 5: Esta rota está "roubando" o lugar do index.html
// Apagado!

// ROTA 1: LISTAR USUÁRIOS (READ)
app.get('/usuarios', async (req, res) => {
    try {
      const [rows] = await connection.query('SELECT * FROM usuarios');
      res.json(rows);
    } catch (error) {
      console.error(error);
      res.status(500).send('Erro ao buscar usuários');
    }
  });

// ROTA 2: CRIAR USUÁRIO (CREATE)
app.post('/usuarios', async (req, res) => {
    const { nome, email } = req.body; // Pega o que o frontend enviou
    try {
      // As '?' são substituídas pelos valores do array (segurança contra hackers)
      await connection.query('INSERT INTO usuarios (nome, email) VALUES (?, ?)', [nome, email]);
      res.status(201).send('Usuário criado com sucesso!');
    } catch (error) {
      console.error(error);
      res.status(500).send('Erro ao criar usuário');
    }
  });

// ROTA 3: DELETAR USUÁRIO (DELETE)
app.delete('/usuarios/:id', async (req, res) => {
    const { id } = req.params; // Pega o ID que veio na URL
    try {
      await connection.query('DELETE FROM usuarios WHERE id = ?', [id]);
      res.send('Usuário apagado!');
    } catch (error) {
      console.error(error);
      res.status(500).send('Erro ao apagar');
    }
  });

const startServer = async () => {
  try {
    // BUG 6: O servidor tenta abrir a porta ANTES de conectar no banco
    connection = await connectDB();

    app.listen(PORT, () => {
        console.log(`🚀 Servidor rodando na porta ${PORT}`);
      });
    
  } catch (error) {
    console.error('Falha ao iniciar:', error);
  }
};

// BUG 7: A função existe, mas ninguém mandou ela rodar.
startServer();