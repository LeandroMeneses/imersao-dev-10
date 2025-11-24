let cardContainer = document.querySelector(".card-container");
let dados = [];
const botaoBusca = document.getElementById("botao-busca");
const inputBusca = document.querySelector("header div input");

async function carregarDados() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    renderizarCards(dados);
}

function iniciarBusca() {
    const termoBusca = inputBusca.value.toLowerCase();

    if (!termoBusca) {
        renderizarCards(dados);
        return;
    }

    const resultados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBusca) || 
        dado.descricao.toLowerCase().includes(termoBusca) ||
        dado.data_criacao.toString().includes(termoBusca) ||
        dado.tags.some(tag => tag.toLowerCase().includes(termoBusca))
    );

    renderizarCards(resultados);
}

function renderizarCards(dados) {
    cardContainer.innerHTML = ""; // Limpa os cards existentes antes de renderizar novos
    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
                <h2>${dado.nome}</h2>
                <p>${dado.data_criacao}</p>
                <p>${dado.descricao}</p>
                <a href="${dado.link}" target="_blank">Saiba mais</a>
       `
       cardContainer.appendChild(article);
    }
}

// Adiciona o evento de clique ao botão de busca
botaoBusca.addEventListener("click", iniciarBusca);

// Adiciona o evento de pressionar "Enter" no campo de busca
inputBusca.addEventListener("keyup", (event) => {
    if (event.key === "Enter") iniciarBusca();
});

carregarDados(); // Carrega os dados assim que o script é executado