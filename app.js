const express = require("express");
const app = express();
const PORT = 8080;

const fs = require("fs"); //fs:Escrever dados em arquivos, Excluir arquivos e diretórios, Verificar a existência de arquivos, Criar novos diretórios. 

app.get("/produtos", (req, res) => {

  try {
    //lendo o arquivo json 
    const data = fs.readFileSync("./produtos.json", "utf-8")

    console.log(data);

    //transformando o json em objeto JS
    let produtos = JSON.parse(data);

    const { nomeProduto, precoMin, precoMax } = req.query;

    //filtro de produto
    if (nomeProduto) {

      produtos = produtos.filter(produto =>
        produto.nome.toLowerCase()
          .includes(nomeProduto.toLowerCase())
      );
    }

    if (precoMin) {  // filtro de preço minimo

      produtos = produtos.filter(
        (produto) => produto.preco >= parseFloat(precoMin)
      );
    }

    if (precoMax) {  //filtro de preço máximo

      produtos = produtos.filter(
        (produto) => produto.preco <= parseFloat(precoMax)
      );
    }

    console.log(produtos);
    res.status(200).json(produtos);

  }

  catch (error) {
    console.error("Erro ao ler arquivo JSON:", error);
    res.status(500).json({ message: "Erro interno no servidor" });

  }
});
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta http://localhost:${PORT}`);
});

