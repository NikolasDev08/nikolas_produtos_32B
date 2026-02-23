import mysql from 'mysql2';

export const connection = mysql.createConnection({
  host: 'benserverplex.ddns.net',
  user: 'alunos',
  password: 'senhaAlunos',
  database: 'web_03tb'
});

connection.connect((err) => {
  if (err) {
    console.log('Erro ao conectar no banco:', err);
  } else {
    console.log('Conectado ao MySQL!');
  }
});