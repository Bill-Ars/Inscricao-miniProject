let tasks = [];

const input = document.querySelector("#tarefaN");
const btn = document.querySelector("#addBtn");
const lista = document.querySelector("#lista");
const filtro = document.querySelector("#filtro");

// Função debounce corrigida
function debounce(fn, delay){
    let timeout;
    return function(...args){
        clearTimeout(timeout); // CORRIGIDO
        timeout = setTimeout(() => {
            fn.apply(this, args);
        }, delay);
    }
}

// Função para renderizar tarefas
function render(tasksToRender = tasks) {
    lista.innerHTML = "";

    tasksToRender.forEach((task, index) => {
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

// Event delegation: único listener no container
lista.addEventListener("click", (e) => {
    const index = e.target.dataset.index;

    if(e.target.tagName === "P"){ // marcar concluída
        tasks[index].done = !tasks[index].done;
        render();
    }

    if(e.target.dataset.action === "remove"){ // remover
        tasks.splice(index,1);
        render();
    }
});

// Função de filtro
function filtrarTarefas(){
    const termo = filtro.value.toLowerCase();
    const filtered = tasks.filter(t => t.text.toLowerCase().includes(termo));
    render(filtered);
}

// Debounce no filtro (500ms)
filtro.addEventListener("input", debounce(filtrarTarefas, 500));
