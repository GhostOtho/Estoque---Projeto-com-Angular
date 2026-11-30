// Importa o Express para criar o servidor e as rotas HTTP.

const express = require('express');
const app = express();

const cors = require('cors');
app.use(cors());

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'segredo_estoque_jwt';

// Permite ler o corpo das requisições em formato JSON (`req.body`).

app.use(express.json());

// Usuário pré-cadastrado em memória para testar o login.

const usuarioValido = {
  usuario: 'admin',
  senhaHash: bcrypt.hashSync('123', 10),
};

// Produtos pré-cadastrados em memória.

let produtos = [
  {
    id: 1,
    nome: 'Teclado Mecânico',
    preco: 250,
    categoria: 'Periféricos',
    fornecedor: 'KeyTech',
    quantidade: 8,
  },
];
let proximoId = 2;

// Confere os dados de um produto. Devolve uma mensagem de erro, ou null se estiver tudo certo.
// Se `parcial` for true (PUT), só confere os campos que foram enviados.

function validarProduto(dados, parcial = false) {
  const { nome, preco, categoria, fornecedor, quantidade } = dados;

  // Texto: precisa ser string, não pode ser vazio e não pode ser só número.
  const textoOk = (v) => typeof v === 'string' && v.trim() !== '' && isNaN(Number(v));

  // Nome: texto com 2 a 50 caracteres.
  const nomeOk = (v) => textoOk(v) && v.trim().length >= 2 && v.length <= 50;

  // Número: precisa ser number válido e maior ou igual a 0.
  const numeroOk = (v) => typeof v === 'number' && !isNaN(v) && v >= 0;

  if ((!parcial || nome !== undefined) && !nomeOk(nome)) {
    return 'Nome obrigatório, com 2 a 50 letras, e não pode ser só número.';
  }
  if ((!parcial || preco !== undefined) && !numeroOk(preco)) {
    return 'Preço deve ser um número maior ou igual a 0.';
  }
  if ((!parcial || categoria !== undefined) && !textoOk(categoria)) {
    return 'Categoria obrigatória, e não pode ser só número.';
  }
  if ((!parcial || fornecedor !== undefined) && !textoOk(fornecedor)) {
    return 'Fornecedor obrigatório, e não pode ser só número.';
  }
  if ((!parcial || quantidade !== undefined) && !numeroOk(quantidade)) {
    return 'Quantidade deve ser um número maior ou igual a 0.';
  }
  return null;
}

// Rota de login: confere usuário e senha e devolve um token.

app.post('/login', (req, res) => {
  const { usuario, senha } = req.body || {};

  const senhaValida = senha ? bcrypt.compareSync(senha, usuarioValido.senhaHash) : false;

  if (usuario !== usuarioValido.usuario || !senhaValida) {
    return res.status(401).json({ erro: 'Usuário ou senha inválidos.' });
  }

  const token = jwt.sign({ usuario: usuarioValido.usuario }, JWT_SECRET, { expiresIn: '1h' });

  return res.json({ token });
});

// Middleware que confere o token antes de deixar entrar nas rotas do CRUD.
function autenticarToken(req, res, next) {
  const authHeader = req.headers['authorization'];

  if (!authHeader) {
    return res.status(401).json({ erro: 'Token obrigatório.' });
  }

  // Espera "Bearer <token>" e separa a segunda parte.
  const token = authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ erro: 'Token obrigatório.' });
  }

  try {
    req.usuario = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ erro: 'Token inválido.' });
  }
}

// CRUD protegido por `autenticarToken`:

app.get('/produtos', autenticarToken, (req, res) => {
  return res.json(produtos);
});

app.post('/produtos', autenticarToken, (req, res) => {
  const dados = req.body || {};

  const erro = validarProduto(dados);
  if (erro) {
    return res.status(400).json({ erro });
  }

  const { nome, preco, categoria, fornecedor, quantidade } = dados;

  const novoProduto = {
    id: proximoId++,
    nome,
    preco,
    categoria,
    fornecedor,
    quantidade,
  };

  produtos.push(novoProduto);
  return res.status(201).json(novoProduto);
});

app.put('/produtos/:id', autenticarToken, (req, res) => {
  const id = Number(req.params.id);

  // Procura na lista o produto com esse `id`.
  const produto = produtos.find((item) => item.id === id);

  if (!produto) {
    return res.status(404).json({ erro: 'Produto não encontrado.' });
  }

  const dados = req.body || {};

  const erro = validarProduto(dados, true);
  if (erro) {
    return res.status(400).json({ erro });
  }

  const { nome, preco, categoria, fornecedor, quantidade } = dados;

  if (nome !== undefined) produto.nome = nome;
  if (preco !== undefined) produto.preco = preco;
  if (categoria !== undefined) produto.categoria = categoria;
  if (fornecedor !== undefined) produto.fornecedor = fornecedor;
  if (quantidade !== undefined) produto.quantidade = quantidade;

  return res.json(produto);
});

app.delete('/produtos/:id', autenticarToken, (req, res) => {
  const id = Number(req.params.id);
  const tamanhoAntes = produtos.length;

  // Filtra e mantém só quem não tem esse `id`.
  produtos = produtos.filter((item) => item.id !== id);

  if (produtos.length === tamanhoAntes) {
    return res.status(404).json({ erro: 'Produto não encontrado.' });
  }

  return res.json({ mensagem: 'Produto removido com sucesso.' });
});

// Exporta o app para os testes poderem usar.
module.exports = app;

// Só inicia o servidor se o arquivo for executado direto (node server.js).
if (require.main === module) {
  app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
  });
}