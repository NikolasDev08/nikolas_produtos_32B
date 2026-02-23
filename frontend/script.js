const api = "http://localhost:3000/produtos";

/* LISTAR PRODUTOS */
if (document.getElementById("lista")) {
  fetch(api)
    .then(res => res.json())
    .then(data => {
      const lista = document.getElementById("lista");

      data.forEach(produto => {
        lista.innerHTML += `
          <div class="card">
            <h3>${produto.nome}</h3>
            <p><strong>Tipo:</strong> ${produto.tipo}</p>
            <p><strong>Preço:</strong> R$ ${produto.preco}</p>
            <p>${produto.descricao}</p>
          </div>
        `;
      });
    });
}

/* CADASTRAR PRODUTO */
if (document.getElementById("formProduto")) {
  document.getElementById("formProduto")
    .addEventListener("submit", function(e) {
      e.preventDefault();

      const produto = {
        nome: document.getElementById("nome").value,
        tipo: document.getElementById("tipo").value,
        preco: document.getElementById("preco").value,
        descricao: document.getElementById("descricao").value
      };

      fetch(api, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(produto)
      })
      .then(res => res.json())
      .then(data => {
        alert(data.message);
        window.location.href = "index.html";
      });
    });
}