// models/usuarioModel.js
const connectDB = require('../db');
let connection = null;

// Garante que a conexão esteja disponível
const getConnection = async () => {
    if (!connection) {
        connection = await connectDB();
    }
    return connection;
};

// Funções que o Controller irá chamar:
const usuarioModel = {
    // READ
    listarTodos: async () => {
        const conn = await getConnection();
        const [rows] = await conn.query('SELECT * FROM usuarios');
        return rows;
    },

    // CREATE
    criar: async (nome, email) => {
        const conn = await getConnection();
        await conn.query('INSERT INTO usuarios (nome, email) VALUES (?, ?)', [nome, email]);
        return { nome, email };
    },
    
    // UPDATE
    atualizar: async (id, nome, email) => {
        const conn = await getConnection();
        const [result] = await conn.query('UPDATE usuarios SET nome = ?, email = ? WHERE id = ?', [nome, email, id]);
        return result.affectedRows > 0;
    },

    // DELETE
    deletar: async (id) => {
        const conn = await getConnection();
        const [result] = await conn.query('DELETE FROM usuarios WHERE id = ?', [id]);
        return result.affectedRows > 0;
    }
};

module.exports = usuarioModel;