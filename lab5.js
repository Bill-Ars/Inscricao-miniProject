let cards = document.querySelectorAll(".card");
console.log(cards.length);


/* Alterando o primeiro card */
let primeiroCard = document.querySelector(".card").textContent="Produto 1 - Alterado";


/* DevX Lab 2 — Remoção
Contextual
Objetivo: 
Quando clicar em “Remover”, 
remover apenas aquele card. 
Sem usar ID
*/




document.addEventListener( "click", function(e)
{
    if (e.target.tagName === "BUTTON"){
        e.target.closest(".card").remove();
    }
}
);




/*lab 3 */

let form = document.querySelector("#formulario");
let input = document.querySelector("#nome");
let mensagem = document.querySelector("#mensagem");

form.addEventListener("submit", function(event){

    event.preventDefault();

    mensagem.textContent = "Olá " + input.value + "! Bem-vindo ao nosso site.";

    input.value = "";

});





/*DevX Lab 4 — ToDo com Estado
Criar:
Array de tarefas 
Função render() 
Atualizar lista sempre que adicionar
 */

/*let tasks = [];
let listar = document.querySelector("#listar");
let input = document.querySelector("#inputTask");
let btn = document.querySelector("#btnAdd");

function render(){
   listar.innerHTML = tasks.map(task => `<li>${task}</li>`).join("");
}

btn.addEventListener("click", function(){

    tasks.push(input.value);

    render();

    input.value = "";

});*/








/*
Performance e Arquitetura

Conceito 5: Event Delegation
Profunda
Explicação Clara 
Em vez de adicionar evento em
cada elemento, 
colocamos no elemento pai


Beneficios: Performance 
Código limpo 
Escalabilidade


DevX Lab 5 — ToDo Profissional
Implementar:
Marcar como concluída 
Remover 
Tudo via um único listener

*/





let tasks = [];

const input = document.querySelector("#tarefaN");
const btn = document.querySelector("#addBtn");
const lista = document.querySelector("#lista");

// Função para renderizar tarefas
function render() {
    lista.innerHTML = ""; // limpa o container

    tasks.forEach((task, index) => {
        // criar p
        const p = document.createElement("p");
        p.textContent = task.text;
        p.dataset.index = index; // guardar índice
        if(task.done){
            p.style.textDecoration = "line-through";
            p.style.color = "gray";
        }

        // criar botão remover
        const btnRemover = document.createElement("button");
        btnRemover.textContent = "Remover";
        btnRemover.dataset.index = index;
        btnRemover.dataset.action = "remove";

        // container da tarefa
        const container = document.createElement("div");
        container.appendChild(p);
        container.appendChild(btnRemover);

        lista.appendChild(container);
    });
}

// Adicionar tarefa
btn.addEventListener("click", () => {
    const valor = input.value.trim();
    if(!valor) return; // não adiciona vazio

    tasks.push({text: valor, done: false});
    render();
    input.value = "";
});

// Event Delegation: único listener no container
lista.addEventListener("click", (e) => {
    const index = e.target.dataset.index;

    if(e.target.tagName === "P"){ // marcar como concluída
        tasks[index].done = !tasks[index].done;
        render();
    }

    if(e.target.dataset.action === "remove"){ // remover tarefa
        tasks.splice(index,1);
        render();
    }
});