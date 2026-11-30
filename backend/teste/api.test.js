// Testes de integração da API (usa o test runner nativo do Node 18+).
// Rodar com: npm test

const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const app = require('../server');

let servidor;
let base;
let token;

before(async () => {
  await new Promise((resolve) => {
    servidor = app.listen(0, resolve); // porta livre aleatória
  });
  base = `http://localhost:${servidor.address().port}`;
});

after(() => {
  servidor.close();
});

const json = { 'Content-Type': 'application/json' };

const produtoValido = {
  nome: 'Mouse Gamer',
  preco: 120,
  categoria: 'Periféricos',
  fornecedor: 'KeyTech',
  quantidade: 5,
};

test('login com senha errada devolve 401', async () => {
  const r = await fetch(`${base}/login`, {
    method: 'POST',
    headers: json,
    body: JSON.stringify({ usuario: 'admin', senha: 'errada' }),
  });
  assert.equal(r.status, 401);
});

test('login válido devolve token', async () => {
  const r = await fetch(`${base}/login`, {
    method: 'POST',
    headers: json,
    body: JSON.stringify({ usuario: 'admin', senha: '123' }),
  });
  assert.equal(r.status, 200);
  const dados = await r.json();
  assert.ok(dados.token);
  token = dados.token;
});

test('GET /produtos sem token devolve 401', async () => {
  const r = await fetch(`${base}/produtos`);
  assert.equal(r.status, 401);
});

test('GET /produtos com token inválido devolve 401', async () => {
  const r = await fetch(`${base}/produtos`, {
    headers: { Authorization: 'Bearer token_falso' },
  });
  assert.equal(r.status, 401);
});

test('GET /produtos com token devolve a lista', async () => {
  const r = await fetch(`${base}/produtos`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  assert.equal(r.status, 200);
  const lista = await r.json();
  assert.ok(Array.isArray(lista));
  assert.ok(lista.length >= 1);
});

test('POST /produtos sem token devolve 401', async () => {
  const r = await fetch(`${base}/produtos`, {
    method: 'POST',
    headers: json,
    body: JSON.stringify(produtoValido),
  });
  assert.equal(r.status, 401);
});

test('POST /produtos inválido devolve 400', async () => {
  const r = await fetch(`${base}/produtos`, {
    method: 'POST',
    headers: { ...json, Authorization: `Bearer ${token}` },
    body: JSON.stringify({ nome: 'Sem os outros campos' }),
  });
  assert.equal(r.status, 400);
});

test('CRUD completo: criar, editar e excluir', async () => {
  const auth = { ...json, Authorization: `Bearer ${token}` };

  // criar
  const criar = await fetch(`${base}/produtos`, {
    method: 'POST',
    headers: auth,
    body: JSON.stringify(produtoValido),
  });
  assert.equal(criar.status, 201);
  const criado = await criar.json();
  assert.ok(criado.id);

  // editar
  const editar = await fetch(`${base}/produtos/${criado.id}`, {
    method: 'PUT',
    headers: auth,
    body: JSON.stringify({ ...produtoValido, preco: 150 }),
  });
  assert.equal(editar.status, 200);
  const editado = await editar.json();
  assert.equal(editado.preco, 150);

  // excluir
  const excluir = await fetch(`${base}/produtos/${criado.id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  assert.equal(excluir.status, 200);
});

test('PUT e DELETE de id inexistente devolvem 404', async () => {
  const auth = { ...json, Authorization: `Bearer ${token}` };

  const put = await fetch(`${base}/produtos/9999`, {
    method: 'PUT',
    headers: auth,
    body: JSON.stringify(produtoValido),
  });
  assert.equal(put.status, 404);

  const del = await fetch(`${base}/produtos/9999`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  assert.equal(del.status, 404);
});