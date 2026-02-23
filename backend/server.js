import express from 'express';
import cors from 'cors';
import { connection } from './db.js';

const app = express();
app.use(cors());
app.use(express.json());

/* ROTA 1 - LISTAR PRODUTOS */
app.get('/produtos', (req, res) => {
  const sql = 'SELECT * FROM produtos_seunome';

  connection.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json(err);
    }
    res.json(results);
  });
});

/* ROTA 2 - CADASTRAR PRODUTO */
app.post('/produtos', (req, res) => {
  const { nome, tipo, preco, descricao } = req.body;

  const sql = `
    INSERT INTO produtos_seunome (nome, tipo, preco, descricao)
    VALUES (?, ?, ?, ?)
  `;

  connection.query(sql, [nome, tipo, preco, descricao], (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }
    res.json({ message: 'Produto cadastrado com sucesso!' });
  });
});

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});