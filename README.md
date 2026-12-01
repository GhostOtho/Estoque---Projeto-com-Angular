Gestão de Estoque

Aplicação web de cadastro de produtos (CRUD) com login por token JWT.

Frontend: Angular
Backend: Node.js + Express
Tema: Gestão de estoque
Integrantes: Daniel Otho, Matheus Henrique e Raphael Wilkenn
Requisitos
Node.js 18 ou superior
npm
git instalado
(linux: sudo apt install git ou Windows: winget install Git.Git)
git clone https://github.com/GhostOtho/Estoque---Projeto-com-Angular.git 

Como rodar:




1. Backend (porta 3000)
Abra um gterminal:

cd ~gestao-estoque/backend ou Estoque---Projeto-com-Angular/backend (Se clonar do repositório)
npm install
npm ng serve

2. Frontend (porta 4200)

Em outro terminal:

cd gestao-estoque ou Estoque---Projeto-com-Angular (Se clonar do repositório)
npm install
npm start

Abra no navegador: http://localhost:4200

(Login de teste)
Usuário	Senha
admin	123
Rotas da API
Método	Rota	O que faz	Token?
POST	/login	Devolve o token	Não
GET	/produtos	Lista produtos	Sim
POST	/produtos	Cadastra produto	Sim
PUT	/produtos/:id	Atualiza produto	Sim
DELETE	/produtos/:id	Remove produto	Sim

Sem token (ou com token inválido), as rotas de /produtos respondem 401.

Export Classe Produto
Propriedades: id, nome, preco, categoria, fornecedor, quantidade. Tem construtor, getters, setters com validação e o método faturamento() (preço x quantidade).

Testes:

Backend:

Abra um terminal:
cd ~gestao-estoque/backend/teste
npm test

Frontend:

Abra um outro terminal ou encerre o anterior:

cd gestao-estoque
npm test
Testar o 401 com curl
bash
curl -i http://localhost:3000/produtos

Resposta: 401 com {"erro":"Token obrigatório."}

Os dados ficam em memória (signal) e em localhost, no site.
Testado nos navegadores: Chrome, Firefox, Edge.
O que melhoraríamos
Usar banco de dados.
Colocar gráficos.
verificações de delete.
estilizariamos mais nossa página.