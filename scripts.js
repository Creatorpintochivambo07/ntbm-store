const produtos = [
    {
        id: "time-is-money",
        nome: "Camiseta Time is Money",
        preco:"MZN799,00",
        imagem: "img/time-is-money.jpg",
        classeExtra: "ajuste1",
        texto: "Nacional<br>real,<br>com atitude."
    },

    {
        id: "camiseta-no-links",
        nome: "SEM NETWORKING",
        preco: "MZN899,00",
        imagem: "img/Nao-ha-links2.jpg",
        classeExtra: "ajuste2",
        texto: "Veste<br>o que o país vive"
    },
    
    {    
        id: "im-MOZ",
        nome: "from mz +258",
        preco:"MZN899,00",
        imagem: "img/from-moz1.jpg",
        classeExtra: "ajuste3",
        texto: "Tendência<br>é ser quem tu és."
    }
];

const catalogo = document.getElementById("catalogo");

produtos.forEach((produto, index) => {
    const alinhamento = (index % 2 === 0) ? "linha-esquerda" : "linha-direita";
    const ladoTexto = (alinhamento === "linha-esquerda") ? "texto-direita" : "texto-esquerda";
    
    catalogo.innerHTML += `
    <div class="linha-produto ${alinhamento}">
        <a href="detalhes.html?id=${produto.id}">
            <div class="produto ${produto.classeExtra}">
                <img src="${produto.imagem}" alt="${produto.nome}">
                <h3>${produto.nome}</h3>
                <p>${produto.preco}</p>
            </div>
        </a>
        <p class="texto-livre ${ladoTexto}">${produto.texto}</p>
    </div>
    `;
});