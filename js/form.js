function Enviar() {
    let nome =document.querySelector('input[placeholder="Nome"]').value;

    let email =document.querySelector('input[placeholder="Email"]').value;

    let cpf =document.querySelector('input[placeholder="CPF"]').value;

    let telefone =document.querySelector('input[placeholder="Telefone"]').value;

    console.log(nome);
    console.log(email);
    console.log(cpf);
    console.log(telefone);
    

    let mensagemSucesso = document.getElementById("mensagem-sucesso");
    mensagemSucesso.style.display = "block";
    setTimeout(() => {
        mensagemSucesso.style.opacity = "1";
    }, 10);
    
}