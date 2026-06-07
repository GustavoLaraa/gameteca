const express = require('express');

const app = express();
const PORT = 3002;

app.use(express.json());

let usuarios = [
  { id: 1, nome: 'Ana', email: 'ana@email.com' },
  { id: 2, nome: 'Bruno', email: 'bruno@email.com' },
  { id: 3, nome: 'Carla', email: 'carla@email.com' }
];

app.get('/', (req, res) => {
  res.json({ servico: 'usuarios-service', rotas: ['/usuarios', '/usuarios/:id'] });
});

app.get('/usuarios', (req, res) => {
  res.json(usuarios);
});

app.get('/usuarios/:id', (req, res) => {
  const id = Number(req.params.id);
  const usuario = usuarios.find((item) => item.id === id);

  if (!usuario) {
    return res.status(404).json({ erro: 'Usuário não encontrado' });
  }

  res.json(usuario);
});

app.post('/usuarios', (req, res) => {
  const { nome, email } = req.body;

  if (!nome || !email) {
    return res.status(400).json({ erro: 'Informe nome e email' });
  }

  const emailJaExiste = usuarios.some((usuario) => usuario.email === email);
  if (emailJaExiste) {
    return res.status(409).json({ erro: 'E-mail já cadastrado' });
  }

  const novoUsuario = {
    id: usuarios.length ? Math.max(...usuarios.map((usuario) => usuario.id)) + 1 : 1,
    nome,
    email
  };

  usuarios.push(novoUsuario);
  res.status(201).json(novoUsuario);
});

app.listen(PORT, () => {
  console.log(`usuarios-service rodando em http://localhost:${PORT}`);
});
