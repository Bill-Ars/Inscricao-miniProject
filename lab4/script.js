let tasks = [];

const input = document.querySelector("#tarefaN");
const btn = document.querySelector("#addBtn");
const lista = document.querySelector("#lista");

// Renderiza tarefas
function render() {
    lista.innerHTML = "";

    tasks.forEach((task, index) => {
        const p = document.createElement("p");
        p.textContent = task.text;
        p.dataset.index = index;
        if(task.done){
            p.style.textDecoration = "line-through";
            p.style.color = "gray";
        }

        const btnRemover = document.createElement("button");
        btnRemover.textContent = "Remover";
        btnRemover.dataset.index = index;
        btnRemover.dataset.action = "remove";

        const container = document.createElement("div");
        container.appendChild(p);
        container.appendChild(btnRemover);

        lista.appendChild(container);
    });
}

// Adicionar tarefa
btn.addEventListener("click", () => {
    const valor = input.value.trim();
    if(!valor) return;

    tasks.push({text: valor, done: false});
    render();
    input.value = "";
});

// Event delegation: único listener para marcar e remover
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