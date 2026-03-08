// ===== Objeto aluno =====

let aluno = {
    nome: "João",
    idade: 20,
    curso: "Engenharia de Software",
    semestre: 4,
    materias: ["Matemática", "Programação", "Algoritmos"],
    ativo: true,
    cidade: "Maputo"
};


// ===== Selecionar elementos =====

const mostrarBtn = document.querySelector("#mostrarBtn");
const alterarCidadeBtn = document.querySelector("#alterarCidadeBtn");
const addExpBtn = document.querySelector("#addExpBtn");

const cidadeInput = document.querySelector("#cidadeInput");
const expInput = document.querySelector("#expInput");

const info = document.querySelector("#info");


// ===== Mostrar nome no console =====

mostrarBtn.addEventListener("click", () => {
    console.log(aluno.nome);
});


// ===== Alterar cidade =====

alterarCidadeBtn.addEventListener("click", () => {

    let novaCidade = cidadeInput.value;

    aluno.cidade = novaCidade;

    info.textContent = "Cidade atual: " + aluno.cidade;

    cidadeInput.value = "";
});


// ===== Adicionar campo experiência =====

addExpBtn.addEventListener("click", () => {

    let experiencia = expInput.value;

    aluno.experiencia = experiencia;

    info.textContent = "Experiência: " + aluno.experiencia;

    expInput.value = "";
});



const lista = document.querySelector("#lista");


// ===== Mostrar produtos =====

function mostrarProdutos(){

    lista.innerHTML = "";

    produtos.forEach(produto => {

        const p = document.createElement("p");

        p.textContent =
        produto.nome +
        " | Preço: " + produto.preco +
        " | Estoque: " + produto.estoque;

        lista.appendChild(p);

    });

}


// ===== Adicionar produto =====

document.querySelector("#addProduto").addEventListener("click", () => {

    let nome = document.querySelector("#nomeProduto").value;
    let preco = document.querySelector("#precoProduto").value;
    let estoque = document.querySelector("#estoqueProduto").value;

    produtos.push({
        nome: nome,
        preco: Number(preco),
        estoque: Number(estoque)
    });

    mostrarProdutos();

});


// ===== Inicializar lista =====

mostrarProdutos();