function alternarMenu() {
    let menu = document.getElementById("menu-lista");
    
    menu.classList.toggle("ativo");
}

function enviarMensagem(event) {
    event.preventDefault(); 
    
    let divMensagem = document.getElementById("mensagem-sucesso");
    
    divMensagem.innerHTML = "Obrigado pelo contato! Sua mensagem foi enviada com sucesso.";
    
    document.getElementById("form-contato").reset();
}