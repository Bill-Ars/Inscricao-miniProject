/* ===== Array de estudantes ===== */
let estudantes = ["Ana", "Carlos", "Maria", "João", "Fernanda"];

/* ===== Seleção de elementos ===== */
const arrayEstudantesEl = document.querySelector("#arrayEstudantes");
const primeiroEl = document.querySelector("#primeiro");
const ultimoEl = document.querySelector("#ultimo");
const nomeAntigoInput = document.querySelector("#nomeAntigo");
const novoNomeInput = document.querySelector("#novoNome");
const alterarBtn = document.querySelector("#alterarBtn");
const novoEstudanteInput = document.querySelector("#novoEstudante");
const adicionarBtn = document.querySelector("#adicionarBtn");

/* ===== Função para atualizar a exibição ===== */
function atualizarExibicao(){
    arrayEstudantesEl.textContent = "Estudantes: " + estudantes.join(", ");
    primeiroEl.textContent = "Primeiro estudante: " + estudantes[0];
    ultimoEl.textContent = "Último estudante: " + estudantes[estudantes.length - 1];
}

/* Inicializa a exibição */
atualizarExibicao();

/* ===== Alterar um nome ===== */
alterarBtn.addEventListener("click", () => {
    const nomeAntigo = nomeAntigoInput.value.trim();
    const novoNome = novoNomeInput.value.trim();
    const index = estudantes.indexOf(nomeAntigo);

    /*Se o antigo nome nao existe, retorna -1, caso contrario, então será 
     possível alterar*/

    if(index !== -1 && novoNome){
        estudantes[index] = novoNome;
        atualizarExibicao();
        nomeAntigoInput.value = "";
        novoNomeInput.value = "";
    } else {
        alert("Nome antigo não encontrado ou novo nome vazio!");
    }
});

/* ===== Adicionar novo estudante ===== */
adicionarBtn.addEventListener("click", () => {
    const novoEstudante = novoEstudanteInput.value.trim();
    if(novoEstudante){
        estudantes.push(novoEstudante);
        atualizarExibicao();
        novoEstudanteInput.value = "";
    } else {
        alert("Digite o nome do novo estudante!");
    }
});



