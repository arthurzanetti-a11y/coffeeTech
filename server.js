// server.js

const express = require('express');
const connectDB = require('./db'); // Importa a função de conexão
const usuarioController = require('./controllers/usuarioController'); // Importa o Controller

const app = express();
const PORT = 3000;

// --- Middlewares ---
// Permite que o Express leia JSON do corpo das requisições (POST/PUT)
app.use(express.json()); 

// Serve arquivos estáticos da pasta 'public' (admin.html, index.html, style.css)
app.use(express.static('public')); 

// --- Rotas da Aplicação ---
// As rotas agora apontam para os métodos dentro do Controller, seguindo o padrão MVC.
// Ex: app.get('/usuarios') chama a função listar no usuarioController.
app.get('/usuarios', usuarioController.listar);
app.post('/usuarios', usuarioController.criar);
app.put('/usuarios/:id', usuarioController.atualizar);
app.delete('/usuarios/:id', usuarioController.deletar);


// --- Inicialização do Servidor com verificação de conexão ---
// É uma boa prática verificar se o banco de dados está acessível antes de subir o servidor.
const startServer = async () => {
    try {
        // 1. Apenas verifica se a conexão é possível
        const tempConnection = await connectDB(); 
        await tempConnection.end(); // Fecha a conexão de teste

        // 2. Inicia o servidor Node.js (Express)
        app.listen(PORT, () => {
            console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
            console.log(`🔗 Acesse o painel admin em http://localhost:${PORT}/admin.html`);
        });
    } catch (error) {
        // Se a conexão falhar (problema de senha, banco desligado, etc.)
        console.error('❌ FATAL: Erro ao conectar ao banco de dados. Servidor não iniciado.', error.message);
        // Encerra o processo para evitar que o servidor rode sem acesso a dados.
        process.exit(1); 
    }
};

startServer();