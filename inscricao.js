function fazerInscricao() {
    let nome = document.getElementById("nome").value.trim();
    let idade = document.getElementById("idade").value.trim();


    if (nome === "" || idade === "") {
        alert("Por favor, preencha todos os campos.");
        return;
    }


    if(idade < 18){
        document.getElementById("mensagemInscricao").innerText = "Desculpe, você deve ser maior de 18 anos para se inscrever.";
        document.getElementById("mensagemInscricao").style.color = "red";
    }else{
        document.getElementById("mensagemInscricao").innerText = "Inscrição feita com sucesso!";
        document.getElementById("mensagemInscricao").style.color = "orange";
    }









    let mensagem = document.getElementById("mensagemInscricao");

}