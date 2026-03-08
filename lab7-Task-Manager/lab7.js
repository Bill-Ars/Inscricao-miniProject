// ===== Mini Task Manager LAB 7 =====

let tasks = [];

// Seleção de elementos
const input = document.querySelector("#tarefaN");
const btn = document.querySelector("#addBtn");
const lista = document.querySelector("#lista");
const filtro = document.querySelector("#filtro");
const contador = document.querySelector("#contador");

// ===== Função debounce =====
function debounce(fn, delay){
    let timeout;
    return function(...args){
        clearTimeout(timeout);
        timeout = setTimeout(() => fn.apply(this, args), delay);
    }
}

// ===== Salvar / carregar do localStorage =====
function salvarTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function carregarTasks() {
    const saved = localStorage.getItem("tasks");
    if(saved){
        tasks = JSON.parse(saved);
    }
}

// ===== Atualizar contador =====
function atualizarContador(){
    const total = tasks.length;
    const concluidas = tasks.filter(t => t.done).length;
    const pendentes = total - concluidas;
    contador.textContent = `Total: ${total} | Concluídas: ${concluidas} | Pendentes: ${pendentes}`;
}

// ===== Renderizar tarefas =====
function render(tasksToRender = tasks){
    lista.innerHTML = "";
    tasksToRender.forEach((task, index) => {
        const p = document.createElement("p");
        p.textContent = task.text;
        p.dataset.index = index;
        if(task.done) p.classList.add("done");

        const btnRemover = document.createElement("button");
        btnRemover.textContent = "Remover";
        btnRemover.dataset.index = index;
        btnRemover.dataset.action = "remove";

        const container = document.createElement("div");
        container.classList.add("task");
        container.appendChild(p);
        container.appendChild(btnRemover);

        lista.appendChild(container);
    });
    atualizarContador();
}

// ===== Adicionar tarefa =====
btn.addEventListener("click", () => {
    const valor = input.value.trim();
    if(!valor) return;
    tasks.push({text: valor, done: false});
    salvarTasks();
    render();
    input.value = "";
});

// ===== Event Delegation =====
lista.addEventListener("click", (e) => {
    const index = e.target.dataset.index;
    if(e.target.tagName === "P"){ // marcar concluída
        tasks[index].done = !tasks[index].done;
        salvarTasks();
        render();
    }
    if(e.target.dataset.action === "remove"){ // remover
        tasks.splice(index,1);
        salvarTasks();
        render();
    }
});

// ===== Filtro com debounce =====
function filtrarTarefas(){
    const termo = filtro.value.toLowerCase();
    const filtered = tasks.filter(t => t.text.toLowerCase().includes(termo));
    render(filtered);
}
filtro.addEventListener("input", debounce(filtrarTarefas, 500));

// ===== Inicialização =====
carregarTasks();
render();