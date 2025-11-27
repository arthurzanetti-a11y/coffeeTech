// controllers/usuarioController.js
const usuarioModel = require('../models/usuarioModel');

const usuarioController = {
    // Lógica para ROTA GET /usuarios
    listar: async (req, res) => {
        try {
            const usuarios = await usuarioModel.listarTodos();
            res.json(usuarios); // Devolve o JSON para o Front-end
        } catch (error) {
            console.error(error);
            res.status(500).send('Erro ao buscar usuários');
        }
    },

    // Lógica para ROTA POST /usuarios
    criar: async (req, res) => {
        const { nome, email } = req.body;
        try {
            await usuarioModel.criar(nome, email);
            res.status(201).send('Usuário criado com sucesso!');
        } catch (error) {
            console.error(error);
            res.status(500).send('Erro ao criar usuário');
        }
    },

    // Lógica para ROTA PUT /usuarios/:id
    atualizar: async (req, res) => {
        const { id } = req.params;
        const { nome, email } = req.body;
        try {
            const sucesso = await usuarioModel.atualizar(id, nome, email);
            if (sucesso) {
                res.send('Usuário atualizado com sucesso!');
            } else {
                res.status(404).send('Usuário não encontrado.');
            }
        } catch (error) {
            console.error(error);
            res.status(500).send('Erro ao atualizar usuário');
        }
    },

    // Lógica para ROTA DELETE /usuarios/:id
    deletar: async (req, res) => {
        const { id } = req.params;
        try {
            const sucesso = await usuarioModel.deletar(id);
            if (sucesso) {
                res.send('Usuário apagado!');
            } else {
                res.status(404).send('Usuário não encontrado para deletar.');
            }
        } catch (error) {
            console.error(error);
            res.status(500).send('Erro ao apagar');
        }
    }
};

module.exports = usuarioController;