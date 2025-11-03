let imagem = document.getElementById("oculta")
let botao = document.getElementById("mostrarImagem")
alert("Funcionando")
botao.addEventListener("click", () => {
    imagem.classList.remove("oculta")
})