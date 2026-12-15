
const quizForm = document.getElementById("quizForm");

const animais = [
    { imagem: "063.png", animal: "cao", idade: "adulto", personalidade: ["calmo"], precisaAtencao: false },
    { imagem: "080.png", animal: "cao", idade: "adulto", personalidade: ["calmo"], precisaAtencao: false },
    { imagem: "095.png", animal: "cao", idade: "jovem", personalidade: ["energetico"], precisaAtencao: true },
    { imagem: "165.png", animal: "cao", idade: "adulto", personalidade: ["energetico"], precisaAtencao: false },
    { imagem: "339.png", animal: "gato", idade: "jovem", personalidade: ["energetico"], precisaAtencao: true },
    { imagem: "348.png", animal: "gato", idade: "adulto", personalidade: ["calmo"], precisaAtencao: false },
    { imagem: "353.png", animal: "gato", idade: "jovem", personalidade: ["independente"], precisaAtencao: false },
    { imagem: "363.png", animal: "gato", idade: "senior", personalidade: ["calmo"], precisaAtencao: true },
    { imagem: "368.png", animal: "gato", idade: "adulto", personalidade: ["independente"], precisaAtencao: false },
    { imagem: "391.png", animal: "gato", idade: "jovem", personalidade: ["calmo"], precisaAtencao: false }
];

function calcularCompatibilidade(animal, respostas) {

    let pontos = 0;

    if (
        respostas.animal === "indiferente" ||
        animal.animal === respostas.animal
    ) {
        pontos += 5;
    }

    if (
        respostas.personalidade === "indiferente" ||
        animal.personalidade.includes(respostas.personalidade)
    ) {
        pontos += 3;
    }

    let idade = respostas.idade;

    if (idade === "bebe" || idade === "bebé") {
        idade = "jovem";
    }

    if (
        idade === "indiferente" ||
        animal.idade === idade
    ) {
        pontos += 3;
    }

    if (respostas.tempo === "pouco") {
        pontos += animal.precisaAtencao ? 0 : 2;
    }

    if (respostas.tempo === "muito") {
        pontos += animal.precisaAtencao ? 2 : 0;
    }

    if (
        respostas.tempo === "moderado" ||
        respostas.tempo === "indiferente"
    ) {
        pontos += 1;
    }

    return pontos;
}

if (quizForm) {

    quizForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const dados = new FormData(quizForm);

        const respostas = {
            animal: dados.get("animal"),
            personalidade: dados.get("personalidade"),
            tempo: dados.get("tempo"),
            idade: dados.get("idade")
        };

        // Calcular pontuação
        const ranking = animais.map((animal, index) => ({
            ...animal,
            pontos: calcularCompatibilidade(animal, respostas),
            ordemOriginal: index
        }));

        // Ordenar do mais compatível para o menos compatível
        ranking.sort((a, b) =>
            b.pontos - a.pontos ||
            a.ordemOriginal - b.ordemOriginal
        );

        // Guardar respostas
        localStorage.setItem(
            "preferenciasPatudo",
            JSON.stringify(respostas)
        );

        // Guardar ordem dos animais
        localStorage.setItem(
            "ordemAnimaisPatudo",
            JSON.stringify(ranking.map(a => a.imagem))
        );

        // Mensagem
        let mensagem = "Já encontrámos os animais que podem combinar contigo! ";

        if (respostas.animal === "cao") {
            mensagem += "Vamos começar pelos cães. ";
        } else if (respostas.animal === "gato") {
            mensagem += "Vamos começar pelos gatos. ";
        } else {
            mensagem += "Vamos explorar cães e gatos. ";
        }

        mensagem += "Organizámos a revista de acordo com as tuas respostas.";

        document.getElementById("mensagemResultado").textContent = mensagem;

        quizForm.hidden = true;

        document.getElementById("resultado").hidden = false;

        document.getElementById("resultado").scrollIntoView({
            behavior: "smooth"
        });

    });

}
