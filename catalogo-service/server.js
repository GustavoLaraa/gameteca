const express = require('express');

const app = express();
const PORT = 3001;

app.use(express.json());

let jogos = [
  { id: 10, titulo: 'Hollow Knight', plataforma: 'PC', genero: 'Metroidvania' },
  { id: 11, titulo: 'Stardew Valley', plataforma: 'PC', genero: 'Simulação' },
  { id: 12, titulo: 'Hades', plataforma: 'Switch', genero: 'Roguelike' },
  { id: 13, titulo: 'God of War', plataforma: 'PlayStation', genero: 'Ação' }
];

app.get('/', (req, res) => {
  res.json({ servico: 'catalogo-service', rotas: ['/jogos', '/jogos/:id'] });
});

app.get('/jogos', (req, res) => {
  res.json(jogos);
});

app.get('/jogos/:id', (req, res) => {
  const id = Number(req.params.id);
  const jogo = jogos.find((item) => item.id === id);

  if (!jogo) {
    return res.status(404).json({ erro: 'Jogo não encontrado' });
  }

  res.json(jogo);
});

app.post('/jogos', (req, res) => {
  const { titulo, plataforma, genero } = req.body;

  if (!titulo || !plataforma || !genero) {
    return res.status(400).json({ erro: 'Informe titulo, plataforma e genero' });
  }

  const novoJogo = {
    id: jogos.length ? Math.max(...jogos.map((jogo) => jogo.id)) + 1 : 1,
    titulo,
    plataforma,
    genero
  };

  jogos.push(novoJogo);
  res.status(201).json(novoJogo);
});

app.delete('/jogos/:id', (req, res) => {
  const id = Number(req.params.id);
  const jogoExiste = jogos.some((jogo) => jogo.id === id);

  if (!jogoExiste) {
    return res.status(404).json({ erro: 'Jogo não encontrado' });
  }

  jogos = jogos.filter((jogo) => jogo.id !== id);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`catalogo-service rodando em http://localhost:${PORT}`);
});
