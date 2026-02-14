let total = 0;

function adicionar() {

    let produtoSelect = document.getElementById("produto");
    let quantidadeInput = document.getElementById("quantidade");
    let produtoTexto = produtoSelect.value;
    let quantidade = parseInt(quantidadeInput.value);

    if (isNaN(quantidade) || quantidade <= 0) {
        alert("Digite uma quantidade válida!");
        return;
    }

    let partes = produtoTexto.split(" - R$");
    let nomeProduto = partes[0];
    let precoUnitario = parseFloat(partes[1]);

    let subtotal = precoUnitario * quantidade;

    total += subtotal;

    let lista = document.getElementById("lista-produtos");

    let item = document.createElement("section");
    item.classList.add("carrinho__produtos__produto");

    item.innerHTML = `
        <span class="texto-azul">${quantidade}x</span> 
        ${nomeProduto} 
        <span class="texto-azul">R$${subtotal}</span>
    `;

    lista.appendChild(item);

    document.getElementById("valor-total").textContent = `R$${total}`;

    quantidadeInput.value = "";
}

function limpar() {
    document.getElementById("lista-produtos").innerHTML = "";
    document.getElementById("valor-total").textContent = "R$0";
    total = 0;
}


