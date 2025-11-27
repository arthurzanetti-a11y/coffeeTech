const express = require('express');
const connectDB = require('./db');
const cors = require('cors'); // Se tiver erro de CORS, instale: npm install cors

const app = express();
const PORT = 3000;

// Configurações
app.use(express.json());
app.use(express.static('public')); // Se seus arquivos html estiverem na pasta public
// app.use(cors()); // Descomente se usar front e back em portas diferentes

let connection = null;

// ROTA 1: LISTAR (READ)
app.get('/usuarios', async (req, res) => {
    try {
        const [rows] = await connection.query('SELECT * FROM usuarios');
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).send('Erro ao buscar');
    }
});

// ROTA 2: CRIAR (CREATE)
app.post('/usuarios', async (req, res) => {
    const { nome, email } = req.body;
    try {
        await connection.query('INSERT INTO usuarios (nome, email) VALUES (?, ?)', [nome, email]);
        res.status(201).send('Criado com sucesso');
    } catch (error) {
        console.error(error);
        res.status(500).send('Erro ao criar');
    }
});

// ROTA 3: DELETAR (DELETE)
app.delete('/usuarios/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await connection.query('DELETE FROM usuarios WHERE id = ?', [id]);
        res.send('Deletado');
    } catch (error) {
        console.error(error);
        res.status(500).send('Erro ao deletar');
    }
});

// ROTA 4: ATUALIZAR (PUT)
app.put('/usuarios/:id', async (req, res) => {
    const { id } = req.params;
    const { nome, email } = req.body;
    try {
        await connection.query('UPDATE usuarios SET nome = ?, email = ? WHERE id = ?', [nome, email, id]);
        res.send('Atualizado com sucesso');
    } catch (error) {
        console.error(error);
        res.status(500).send('Erro ao atualizar');
    }
});

// Inicialização
const startServer = async () => {
    connection = await connectDB();
    if (connection) {
        app.listen(PORT, () => {
            console.log(`Servidor rodando em http://localhost:${PORT}`);
        });
    } else {
        console.error("Falha ao conectar no Banco. Servidor não subiu.");
    }
};

startServer();