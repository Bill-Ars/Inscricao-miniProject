function mudarTexto() {
    let  titulo = document.getElementById("texto");
    titulo.innerText = "Texto alterado!";
    titulo.style.color = "red";


    let botao= document.getElementById("botao");
    botao.style.backgroundColor = "blue";
}



function ficarOnline() {
    let mensagem = document.getElementById("mensagem");
    mensagem.innerText = "Estado: Online";
    mensagem.style.color = "green";
}

/*Testando eventos*/
document.getElementById("btn").addEventListener("click", function() {
    alert("Botão clicado!");
});






/* Sistema de Contador */
/* ACHEI INTERESSANTE SEM USAR EVENTOS*/


let count = 0;
function incrementar() {
    count++;
    document.getElementById("contador").innerText = count;
}

function decrementar() {
    count--;
    document.getElementById("contador").innerText = count;

}

    /* FIM*/



    /*Laboratorio 4: Simulador de Login */

    function fazerLogin(){
    let email = document.getElementById("email").value;
    let senha = document.getElementById("senha").value;

    if(email === "admin" && senha === "1234") {
        document.getElementById("mensagemLogin").innerText = "Login bem-sucedido!";
        document.getElementById("mensagemLogin").style.color = "orange";
    } else {
        document.getElementById("mensagemLogin").innerText = "Email ou senha incorretos!";
        document.getElementById("mensagemLogin").style.color = "red";
    }
    }


    /* Elementos dinamicamente*/

  /* document.getElementById("btnA").addEventListener("click", function(){
    let li = document.createElement("li");
    li.innerText = "Novo item";
    document.getElementById("lista").appendChild(li);
});*/




function listar(){
    let li = document.createElement("li");
    li.innerText="Nova tarefa";
    document.getElementById("lista").appendChild(li);
    
}



function adicionarTarefa() {

    let input = document.getElementById("tarefa");
    let tarefa = input.value.trim();

    if (tarefa === "") {
        alert("Digite uma tarefa válida");
        return;
    }

    let li = document.createElement("li");
    li.innerText = tarefa;

    document.getElementById("listaTarefas").appendChild(li);

    input.value = "";
}



function removerTarefa() {
    let lista= document.getElementById("listaTarefas");
    if (lista.lastElementChild) {
        lista.removeChild(lista.lastElementChild);
    }
    
       
}




/* MINI SISTEMA DE INSCRIÇÃO*/



function fazerInscricao() {
    let nome = document.getElementById("nome").value.trim();
    let idade = document.getElementById("idade").value.trim();

    if (nome === "" || idade === "") {
        document.getElementById("mensagemInscricao").innerText = "Preencha todos os campos!";
        document.getElementById("mensagemInscricao").style.color = "red";
        return;
    }

 

    document.getElementById("mensagemInscricao").innerText = "Inscrição realizada com sucesso!";
    document.getElementById("mensagemInscricao").style.color = "green";

    // Limpar campos
    document.getElementById("nome").value = "";
    document.getElementById("idade").value = "";
}