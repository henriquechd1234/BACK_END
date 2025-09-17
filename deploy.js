const mysql = require('mysql2');
const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static("public"));


const cone = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'teste1',
  password: '',
  port: '3306'
});


cone.connect((err) => {
  if (err) {
    console.error('Erro ao conectar ao MySQL:', err);
    return;
  }
  console.log('Conectado ao MySQL com sucesso!');
});
function verificarEmail(email) {
  return new Promise((resolve, reject) => {
    cone.execute('SELECT * FROM login1 WHERE email = ?', [email], (err, results) => {
      if (err) {
        reject(err);
        return;
      }
      // Se encontrar algum resultado, o email já existe
      resolve(results.length > 0);
    });
  });
}


app.get('/', (req, res ) =>{
  res.sendFile(path.join(__dirname, 'cadastro.html'))
  
});

app.post('/api/register', async(req, res)=>{
  try{
    const {nome, senha, email}= req.body;
    
    const emailExiste = await verificarEmail(email);
    
    if(emailExiste){
      console.log("Email já registrado");
      alert("EMAIL JA EXISTE");
      return;      
      }else{
        cone.execute('INSERT INTO login1 (nome, email, senha) VALUES (?,?,?)',
          [nome, email, senha],(err, resu)=>{
            if(err){
              console.log("ERRO", err)
              return res.status(500).json({ error: "Erro ao cadastrar usuário" });
            }
            console.log('Usuario cadastrado com sucesso')

            
          })}


        }catch(error){
          res.status(500).json({error: "ERRO"})
          }
        
      }
);

app.listen(port, ()=>{
  console.log('Server rodando')
})


