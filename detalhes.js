let produtos = [
    {
        id: "time-is-money",
        nome: "Camiseta Time is money",
        preco: "MZN799,00",
        imagemFrente: "img/time-is-money.jpg",
        imagemVerso: "img/TIME-IS-MONEY2.jpg",
        historia: "",
        entrega: "2-3 dias uteis",
        pagamento: "M-pesa, e-mola, e-wallet, deposito bancario"
    },
  
    {
        id: "camiseta-no-links",
        nome: "SEM NETWORKING",
        preco: "MZN899,00",
        imagemFrente: "img/Nao-ha-links.jpg",
        imagemVerso: "img/Nao-ha-links2.jpg",
        historia: "",
        entrega: "2-4 dias uteis",
        pagamento: "M-pesa, e-mola, e-wallet, deposito bancario"
    },

    {
        id: "im-MOZ",
        nome: "mz",
        preco: "MZN899,00",
        imagemFrente: "img/from-moz2.jpg",
        imagemVerso: "img/from-moz1.jpg",
        historia: "",
        entrega: "2-5 dias uteis",
        pagamento: "M-pesa, e-mola, e-wallet, deposito bancario"
    },
];

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const produto = produtos.find(p => p.id === id);
if (produto) {
    document.getElementById("detalhes").innerHTML = `
    <div class="imagens-produto">
        <img src="${produto.imagemFrente}" alt="Frente - ${produto.nome}" class="img-detalhe">
        <img src="${produto.imagemVerso}" alt="Verso - ${produto.nome}" class="img-detalhe">
    </div>
    <h2>"${produto.nome}"</h2>
    <p><strong>Preço:</strong> ${produto.preco}</p>
    <p><strong>História:</strong> ${produto.historia}</p>
    <p><strong>Tempo de entrega:</strong> ${produto.entrega}</p>
    <p><strong>Formas de pagamento:</strong> ${produto.pagamento}</p>

    <form action="https://formsubmit.co/pintochivambo@icloud.com" method="POST">
        <input type="hidden" name="produto" value="${produto.nome}">
        <input type="hidden" name="preco" value="${produto.preco}">
        <input type="hidden" name="entrega" value="${produto.entrega}">
        
        <input type="text" name="nome_cliente" placeholder="seu nome" required>
        <input type="email" name="email_cliente" placeholder="seu email" required>
        <input type="text" name="telefone" placeholder="whatsapp ou contacto" required>

        <textarea name="mensagem" placeholder="Observações (tamanho, cor, etc)"></textarea>
        
        <input type="hidden" name="_next" value="https://ntbm-mc.great-site.net/obrigado.html">
        <input type="hidden" name="_captcha" value="false">

        <button type="submit">Encomendar</button>
    </form>
  `;
} else {
    document.getElementById("detalhes").innerHTML = `<p>Produto nao encontrado</p>`;
}