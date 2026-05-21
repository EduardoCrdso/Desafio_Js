let carouselArr = [
    {
        imagem: "img/imagem_1.jpg",
        texto: "Esta é a nova Ranger Ford 2022. Verifique novidades <a href='lancamento.html'>aqui</a>"
    },

    {
        imagem: "img/imagem_2.jpg",
        texto: "O 10-milionésimo Ford Modelo T celebrando a revolução da produção em massa em 1924."
    },

    {
        imagem: "img/imagem_3.jpg",
        texto: "O Ford Bronco Sport moderno unindo tecnologia atual ao legado aventureiro da marca."
    }
];

let ImagemAtual = 0;

function trocarImagem() {

    let imagem = document.getElementById("carousel-image");

    let texto = document.getElementById("carousel-text");

    imagem.style.opacity = 0.8;

    setTimeout(() => {

        imagem.src = carouselArr[ImagemAtual].imagem;

        texto.innerHTML = carouselArr[ImagemAtual].texto;

    }, 100);

    setTimeout(() => {

        imagem.style.opacity = 1;

    }, 200);
}



function proximaImagem() {

    ImagemAtual++;

    if (ImagemAtual >= carouselArr.length) {

        ImagemAtual = 0;
    }

    trocarImagem();
}

trocarImagem();

setInterval(proximaImagem, 4000);



function imagemAnterior() {
    ImagemAtual--;
    if (ImagemAtual < 0) {
        ImagemAtual = carouselArr.length - 1;
    }

    trocarImagem();
}


