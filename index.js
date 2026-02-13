const express = require("express");
const data = require("./form.json");
const cors = require("cors");
const fs = require("fs");
const app = express();

app.use(cors());
app.use(express.json());
app.get("/", (req, res) => {
  res.send(
    `API funcionando correctamente com dados do formulário: ${data.campos[0].label}`,
  );
});

app.put("/addform/:id", (req, res) => {
  const { id } = req.params;
  const { nome, email, avatar } = req.body;

  //aqui lê o qrquivo
  const userData = fs.readFileSync("./form.json");
  const data = JSON.parse(userData);

  // aqui rocura o dado que eu quero mudar
  const userIndex = data.campos.findIndex((user) => user.id == Number(id));

  if (userIndex === -1) {
    return res.status(404).json({ message: "Usuário não encontrado" });
  }

  //aqui atualiza o dado
  data.campos[userIndex] = {
    ...data.campos[userIndex],
    id,
    nome,
    email,
    avatar,
  };

  //aqui salva o arquivo atualizado
  fs.writeFileSync("./form.json", JSON.stringify(data));

  res.json({ message: "Usuário atualizado com sucesso" });
});

app.get("/form", (req, res) => {
  res.json(data);
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`servido rodando na porta: ${PORT}`);
});
