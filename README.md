☕ Projeto CoffeeTech: Painel AdministrativoEste é um projeto CRUD (Create, Read, Update, Delete) desenvolvido com Node.js, Express, e MySQL (usando a biblioteca mysql2/promise), implementando o padrão de arquitetura Model-View-Controller (MVC) para garantir a separação de responsabilidades.🎯 ObjetivoCriar um painel administrativo (admin.html) simples para gerenciar a lista de clientes e interessados (usuarios) em um banco de dados MySQL, simulando o back-end de um e-commerce ou plataforma de lançamentos.⚙️ Arquitetura do Projeto (MVC)O projeto segue o padrão MVC, que organiza o código nas seguintes camadas:View (public/admin.html): A interface do usuário que envia requisições HTTP (fetch) para o servidor.Controller (controllers/usuarioController.js): Recebe as requisições HTTP e as traduz em chamadas para o Model.Model (models/usuarioModel.js): Contém a lógica de negócio e as queries SQL, lidando diretamente com o banco de dados.Router (server.js): Configura o Express e direciona as URLs para o Controller apropriado.🚀 Como Rodar o ProjetoSiga estes passos para ter o projeto rodando na sua máquina.1. Pré-requisitosNode.js e NPM (ou Yarn) instalados.Um servidor MySQL (ou MariaDB) rodando localmente (ex: XAMPP, MySQL Workbench, etc.).2. Instalação das DependênciasAbra o terminal na pasta raiz do projeto e instale as bibliotecas necessárias:Bashnpm install
3. Configuração do Banco de DadosA. Arquivo .envCrie (ou verifique) o arquivo .env na raiz do projeto e preencha com suas credenciais do MySQL:DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha_mysql
DB_NAME=coffeetech
B. Criação da TabelaConecte-se ao seu servidor MySQL e crie o banco de dados coffeetech (se não existir) e a tabela usuarios:SQL-- Crie o banco se for a primeira vez
-- CREATE DATABASE coffeetech; 

-- Use o banco
USE coffeetech;

-- Crie a tabela de usuários
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE
);
4. Inicialização do ServidorExecute o servidor Node.js com o comando:Bashnpm start
# Ou diretamente: node server.js
O terminal deve mostrar: Servidor rodando em http://localhost:3000🌐 Endpoints da APIO servidor Express expõe os seguintes endpoints na porta 3000:MétodoEndpointControllerDescriçãoGET/usuarioslistarLista todos os usuários.POST/usuarioscriarCadastra um novo usuário.PUT/usuarios/:idatualizarEdita um usuário existente pelo ID.DELETE/usuarios/:iddeletarRemove um usuário pelo ID.Acesso ao PainelPara acessar a interface de administração, abra seu navegador em:http://localhost:3000/admin.html🤝 ContribuiçõesSinta-se à vontade para enviar pull requests ou abrir issues caso encontre bugs ou queira sugerir melhorias.Feito com ☕ e ❤️.