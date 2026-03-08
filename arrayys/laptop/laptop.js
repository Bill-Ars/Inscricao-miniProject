let produtos = [

    {nome: "Laptop", preco: 1500, estoque: 10},
    {nome: "Smartphone", preco: 800, estoque: 20},
    {nome: "Tablet", preco: 600, estoque: 15}



]


/*

Desafios:
Mostrar preço do Laptop 
Mostrar nome do segundo
produto 
Adicionar produto novo 
Alterar preço de um produto
*/


// ===== Array de produtos =====



const resultado = document.querySelector("#resultado");


// ===== Mostrar preço do Laptop =====

document.querySelector("#precoLaptop").addEventListener("click", () => {

    resultado.textContent = "Preço do Laptop: " + produtos[0].preco;

});


// ===== Mostrar nome do segundo produto =====

document.querySelector("#segundoProduto").addEventListener("click", () => {

    resultado.textContent = "Segundo produto: " + produtos[1].nome;

});


// ===== Adicionar novo produto =====

document.querySelector("#addProduto").addEventListener("click", () => {

    let nome = document.querySelector("#nomeProduto").value;
    let preco = document.querySelector("#precoProduto").value;
    let estoque = document.querySelector("#estoqueProduto").value;

    produtos.push({
        nome: nome,
        preco: Number(preco),
        estoque: Number(estoque)
    });

    resultado.textContent = "Produto adicionado!";
});


// ===== Alterar preço =====

document.querySelector("#alterarPreco").addEventListener("click", () => {

    let nome = document.querySelector("#nomeAlterar").value;
    let novoPreco = document.querySelector("#novoPreco").value;

    let produto = produtos.find(p => p.nome === nome);

    if(produto){
        produto.preco = Number(novoPreco);
        resultado.textContent = "Preço atualizado!";
    }else{
        resultado.textContent = "Produto não encontrado!";
    }

});
