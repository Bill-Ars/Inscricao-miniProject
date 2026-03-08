let produtos = [
{nome: "Laptop", preco: 4232},
{nome: "Mouse", preco: 6453},
{nome: "Tablet", preco: 4232},
]

/* Desafios:
Mostrar preço do Laptop 
Mostrar nome do segundo produto 
Adicionar produto novo 
Alterar preço de um produto
*/

// Mostrar preço do Laptop
console.log(produtos[0].preco);

// Mostrar nome do segundo produto
console.log(produtos[1].nome);

// Adicionar produto novo
produtos.push({nome: "Teclado", preco: 1500});

// Alterar preço de um produto
produtos[2].preco = 5000;

console.log(produtos);