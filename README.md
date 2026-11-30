Gestão de Estoque

Aplicação web de cadastro de produtos (CRUD) com login por token JWT.

Frontend: Angular
Backend: Node.js + Express
Tema: Gestão de estoque
Integrantes: Daniel Otho, Matheus Henrique e Raphael Wilkenn
Requisitos
Node.js 18 ou superior
npm
Como rodar
1. Backend (porta 3000)
bash
cd backend
npm install
npm start

Deve aparecer: Servidor rodando em http://localhost:3000

2. Frontend (porta 4200)

Em outro terminal:

bash
cd frontend
npm install
npm start

Abra http://localhost:4200

Login de teste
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

Como funciona o token
O frontend envia usuário e senha em POST /login.
O servidor confere a senha (guardada como hash com bcrypt) e devolve um token JWT válido por 1 hora.
O frontend guarda o token em um signal e no localStorage.
Em cada pedido, envia o header Authorization: Bearer <token>.
O middleware autenticarToken confere o token. Se faltar ou for inválido, responde 401.
Classe Produto

Propriedades: id, nome, preco, categoria, fornecedor, quantidade. Tem construtor, getters, setters com validação e o método faturamento() (preço x quantidade).

Testes

Backend (integração da API):

bash
cd backend
npm test

Frontend (unitários da classe Produto e do componente):

bash
cd frontend
npm test
Testar o 401 com curl
bash
curl -i http://localhost:3000/produtos

Resposta esperada: 401 com {"erro":"Token obrigatório."}

Observações
Os dados ficam em memória. Ao reiniciar o servidor, voltam ao estado inicial.
Testado nos navegadores: (preencher: Chrome, Firefox, Edge).
O que melhoraríamos
Usar banco de dados.
Criar rotas no Angular (/login e /produtos) com guard.
Guardar o token em cookie HttpOnly.