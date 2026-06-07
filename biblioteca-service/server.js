const express = require('express');
const axios = require('axios');

const app = express();
const PORT = 3000;

const USUARIOS_URL = 'http://localhost:3002';
const CATALOGO_URL = 'http://localhost:3001';

app.use(express.json());

let biblioteca = [
  { usuarioId: 1, jogoId: 10 },
  { usuarioId: 1, jogoId: 12 },
  { usuarioId: 2, jogoId: 11 }
];

app.get('/', (req, res) => {
  res.json({ servico: 'biblioteca-service', rotas: ['/biblioteca', '/biblioteca/:usuarioId'] });
});

app.post('/biblioteca', async (req, res) => {
  const { usuarioId, jogoId } = req.body;

  if (!usuarioId || !jogoId) {
    return res.status(400).json({ erro: 'Informe usuarioId e jogoId' });
  }

  try {
    await axios.get(`${USUARIOS_URL}/usuarios/${usuarioId}`);
    await axios.get(`${CATALOGO_URL}/jogos/${jogoId}`);
  } catch (error) {
    if (error.response && error.response.status === 404) {
      return res.status(404).json({ erro: 'Usuário ou jogo não encontrado' });
    }

    return res.status(503).json({
      erro: 'Não foi possível comunicar com usuarios-service ou catalogo-service'
    });
  }

  const jaExiste = biblioteca.some(
    (item) => item.usuarioId === Number(usuarioId) && item.jogoId === Number(jogoId)
  );

  if (jaExiste) {
    return res.status(409).json({ erro: 'Este jogo já está na biblioteca do usuário' });
  }

  const novoRegistro = { usuarioId: Number(usuarioId), jogoId: Number(jogoId) };
  biblioteca.push(novoRegistro);

  res.status(201).json({ mensagem: 'Jogo adicionado à biblioteca', registro: novoRegistro });
});

app.get('/biblioteca/:usuarioId', async (req, res) => {
  const usuarioId = Number(req.params.usuarioId);

  try {
    const respostaUsuario = await axios.get(`${USUARIOS_URL}/usuarios/${usuarioId}`);
    const usuario = respostaUsuario.data;

    const jogosDoUsuario = biblioteca.filter((item) => item.usuarioId === usuarioId);

    const promessasJogos = jogosDoUsuario.map((item) =>
      axios.get(`${CATALOGO_URL}/jogos/${item.jogoId}`)
    );

    const respostasJogos = await Promise.all(promessasJogos);
    const jogos = respostasJogos.map((resposta) => resposta.data);

    res.json({ ...usuario, jogos });
  } catch (error) {
    if (error.response && error.response.status === 404) {
      return res.status(404).json({ erro: 'Usuário ou jogo da biblioteca não encontrado' });
    }

    res.status(503).json({
      erro: 'Erro de comunicação entre microsserviços. Verifique se catalogo-service e usuarios-service estão ligados.'
    });
  }
});

app.listen(PORT, () => {
  console.log(`biblioteca-service rodando em http://localhost:${PORT}`);
});
