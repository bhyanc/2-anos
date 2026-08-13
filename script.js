const inicio = document.getElementById("inicio");
const carta = document.getElementById("carta");
const galeria = document.getElementById("galeria");
const contador = document.getElementById("contador");
const finalTela = document.getElementById("finalTela");

const start = document.getElementById("start");
const typing = document.getElementById("typing");
const continuar = document.getElementById("continuar");

const foto = document.getElementById("foto");
const legenda = document.getElementById("legenda");

const tempo = document.getElementById("tempo");

const finalTexto = document.getElementById("finalTexto");
const reiniciar = document.getElementById("reiniciar");

const hearts = document.getElementById("hearts");


/* =========================
   CARTA
========================= */

const cartaTexto = `Oi, meu amor.

Hoje nós fazemos 2 anos de namoro, dois anos que mudaram minha vida por completo.

Hoje é um dia muito especial e eu quero que seja muito especial e muito divertido para você também.

Você é a garota da minha vida. Quero que você seja a mãe dos meus filhos, ou melhor, dos nossos filhos.

Um menino e uma menina. Vão ser lindos: um cacheado e o outro liso, os dois com os olhinhos puxados e a pupila cor de mel. A coisa mais bonita.

Um cachorrinho e nós dois, tão apaixonados quanto no começo.

Não importa as brigas. Não importa o que esteja no caminho. Nós sempre estivemos juntos e vamos continuar.

Com você do meu lado, vamos muito longe, e essa é uma das coisas que eu mais quero.

Você é o amor da minha vida.

Você é a pessoa mais maravilhosa que apareceu na minha vida. Não só da minha vida, mas a mais maravilhosa do mundo.

E te garanto: vou te amar como ninguém nunca amou alguém.

Você é perfeita.

Você é uma deusa.

Muitas vezes eu agradeço por ter você do meu lado e não acredito até hoje que tenho você.

No final, nós nos amamos como a Bela e a Fera, a Rapunzel e o José, a Anna e o Kristoff, a Cinderela e o Príncipe Encantado...

E, por fim:

Ana e Bryan.

Meu amor, saiba que:

EU TE AMO.

Em voz alta.

Feliz 2 anos, meu amor.

Com amor,

Seu Príncipe.`;


/* =========================
   FOTOS
========================= */

const frases = [
    "Cada momento ao seu lado virou uma lembrança que quero guardar para sempre. ❤️",
    "Seu sorriso continua sendo o meu lugar favorito.",
    "Se eu pudesse voltar para um dia, talvez fosse esse.",
    "Você faz qualquer lugar parecer especial.",
    "Esse dia ficou guardado no meu coração.",
    "Cada foto tem uma história que eu nunca quero esquecer.",
    "Obrigado por viver tudo isso comigo.",
    "Você é a melhor parte de todas as minhas lembranças.",
    "Eu escolheria você de novo, todos os dias.",
    "Seu abraço sempre foi o meu lar.",
    "Do seu lado, tudo faz sentido.",
    "Esses momentos valem mais do que qualquer presente.",
    "Você transformou minha vida em algo muito mais bonito.",
    "E essa é só uma pequena parte da nossa história. ❤️"
];

let atual = 1;
const totalFotos = 14;


/* =========================
   COMEÇAR
========================= */

start.addEventListener("click", () => {

    inicio.classList.add("escondido");

    carta.classList.remove("escondido");

    escreverCarta();

});


/* =========================
   DIGITAÇÃO
========================= */

function escreverCarta() {

    let indice = 0;

    typing.textContent = "";

    continuar.classList.add("escondido");

    const intervalo = setInterval(() => {

        typing.textContent += cartaTexto.charAt(indice);

        indice++;

        if (indice >= cartaTexto.length) {

            clearInterval(intervalo);

            continuar.classList.remove("escondido");

        }

    }, 18);

}


/* =========================
   CARTA → GALERIA
========================= */

continuar.addEventListener("click", () => {

    carta.classList.add("escondido");

    galeria.classList.remove("escondido");

    atualizarFoto();

});


/* =========================
   TROCAR FOTO
========================= */

function atualizarFoto() {

    foto.classList.add("fade-out");

    setTimeout(() => {

        foto.src = `fotos/foto${atual}.jpeg`;

        legenda.textContent = frases[atual - 1];

        foto.classList.remove("fade-out");
        foto.classList.add("fade-in");

        setTimeout(() => {
            foto.classList.remove("fade-in");
        }, 400);

    }, 300);

}


document.getElementById("proxima").addEventListener("click", () => {

    atual++;

    if (atual > totalFotos) {
        atual = 1;
    }

    atualizarFoto();

});


document.getElementById("anterior").addEventListener("click", () => {

    atual--;

    if (atual < 1) {
        atual = totalFotos;
    }

    atualizarFoto();

});


/* =========================
   GALERIA → CONTADOR
========================= */

document.getElementById("final").addEventListener("click", () => {

    galeria.classList.add("escondido");

    contador.classList.remove("escondido");

    atualizarTempo();

});


/* =========================
   CONTADOR
========================= */

function atualizarTempo() {

    const inicioNamoro = new Date("2024-08-17T00:00:00");
    const agora = new Date();

    let anos = agora.getFullYear() - inicioNamoro.getFullYear();

    let aniversario = new Date(
        inicioNamoro.getFullYear() + anos,
        inicioNamoro.getMonth(),
        inicioNamoro.getDate()
    );

    if (agora < aniversario) {
        anos--;
        aniversario = new Date(
            inicioNamoro.getFullYear() + anos,
            inicioNamoro.getMonth(),
            inicioNamoro.getDate()
        );
    }

    const diferenca = agora - inicioNamoro;

    const dias = Math.floor(
        diferenca / (1000 * 60 * 60 * 24)
    );

    const horas = Math.floor(
        diferenca / (1000 * 60 * 60)
    );

    const minutos = Math.floor(
        diferenca / (1000 * 60)
    );

    const segundos = Math.floor(
        diferenca / 1000
    );

    tempo.innerHTML = `
        ❤️ Nós já vivemos juntos há:<br><br>

        <strong>${anos} ${anos === 1 ? "ano" : "anos"}</strong><br>

        📅 ${dias.toLocaleString("pt-BR")} dias<br>

        ⏰ ${horas.toLocaleString("pt-BR")} horas<br>

        🕒 ${minutos.toLocaleString("pt-BR")} minutos<br>

        💖 ${segundos.toLocaleString("pt-BR")} segundos
    `;

}


document.getElementById("irFinal").addEventListener("click", () => {

    contador.classList.add("escondido");

    finalTela.classList.remove("escondido");

    iniciarFinal();

});


/* =========================
   TELA FINAL
========================= */

function iniciarFinal() {

    const frasesFinais = [
        "E se eu pudesse escolher de novo...",
        "Eu escolheria você.",
        "Em todas as vidas.",
        "Em todos os momentos.",
        "Feliz 2 anos, Mor. ❤️"
    ];

    let indice = 0;

    finalTexto.innerHTML = "";

    reiniciar.classList.add("escondido");

    function mostrarFrase() {

        if (indice >= frasesFinais.length) {

            finalTexto.innerHTML = `
                <div>
                    <div class="coracao-final">❤️</div>
                    <div>Eu te amo, Mor.</div>
                </div>
            `;

            reiniciar.classList.remove("escondido");

            criarMuitosCoracoes();

            return;
        }

        finalTexto.style.opacity = "0";

        finalTexto.textContent = frasesFinais[indice];

        setTimeout(() => {

            finalTexto.style.transition = "opacity 1s";
            finalTexto.style.opacity = "1";

        }, 100);

        indice++;

        setTimeout(mostrarFrase, 2500);

    }

    mostrarFrase();

}


/* =========================
   REINICIAR
========================= */

reiniciar.addEventListener("click", () => {

    finalTela.classList.add("escondido");

    inicio.classList.remove("escondido");

    typing.textContent = "";

    atual = 1;

});


/* =========================
   CORAÇÕES
========================= */

function criarCoracao() {

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.textContent = "❤";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize =
        (15 + Math.random() * 25) + "px";

    heart.style.animationDuration =
        (5 + Math.random() * 5) + "s";

    hearts.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 10000);

}


setInterval(criarCoracao, 700);


/* =========================
   MUITOS CORAÇÕES NO FINAL
========================= */

function criarMuitosCoracoes() {

    for (let i = 0; i < 30; i++) {

        setTimeout(() => {

            criarCoracao();

        }, i * 100);

    }

}