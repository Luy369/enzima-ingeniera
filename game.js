import { Molecula }
from "./systems/moleculas.js";

import { fotosintesis }
from "./phases/carbono/fotosintesis.js";

const canvas =
document.getElementById("gameCanvas");

const ctx =
canvas.getContext("2d");

const menu =
document.getElementById("menu");

const btnCarbono =
document.getElementById(
    "btnCarbono"
);

let juegoIniciado = false;

btnCarbono.addEventListener(
    "click",
    iniciarJuego
);

function iniciarJuego() {

    menu.style.display = "none";

    juegoIniciado = true;
}

let faseActual = fotosintesis;

const imagenes = {};

const teclas = {};

const jugador = {

    x: 100,
    y: 100,

    width: 60,
    height: 60,

    speed: 4
};

window.addEventListener(
    "keydown",
    (e) => {

        teclas[e.key] = true;
    }
);

window.addEventListener(
    "keyup",
    (e) => {

        teclas[e.key] = false;
    }
);

function moverJugador() {

    if (
        teclas["w"] ||
        teclas["ArrowUp"]
    ) {
        jugador.y -= jugador.speed;
    }

    if (
        teclas["s"] ||
        teclas["ArrowDown"]
    ) {
        jugador.y += jugador.speed;
    }

    if (
        teclas["a"] ||
        teclas["ArrowLeft"]
    ) {
        jugador.x -= jugador.speed;
    }

    if (
        teclas["d"] ||
        teclas["ArrowRight"]
    ) {
        jugador.x += jugador.speed;
    }
}

function actualizarMoleculas() {

    for (
        const molecula
        of faseActual.moleculas
    ) {

        const dx =
            jugador.x - molecula.x;

        const dy =
            jugador.y - molecula.y;

        const distancia =
            Math.sqrt(
                dx * dx +
                dy * dy
            );

        if (
            distancia < 120 &&
            distancia > 50
        ) {

            molecula.x += dx * 0.03;

            molecula.y += dy * 0.03;
        }
    }

    evitarEncimamiento();
}

function evitarEncimamiento() {

    for (
        let i = 0;
        i < faseActual.moleculas.length;
        i++
    ) {

        for (
            let j = i + 1;
            j < faseActual.moleculas.length;
            j++
        ) {

            const a =
                faseActual.moleculas[i];

            const b =
                faseActual.moleculas[j];

            const dx =
                b.x - a.x;

            const dy =
                b.y - a.y;

            const distancia =
                Math.sqrt(
                    dx * dx +
                    dy * dy
                );

            const minima = 45;

            if (
                distancia < minima &&
                distancia > 0
            ) {

                const fuerza =
                    (minima - distancia)
                    * 0.05;

                const nx =
                    dx / distancia;

                const ny =
                    dy / distancia;

                a.x -= nx * fuerza;
                a.y -= ny * fuerza;

                b.x += nx * fuerza;
                b.y += ny * fuerza;
            }
        }
    }
}

function dibujarJugador() {

    ctx.fillStyle = "cyan";

    ctx.fillRect(
        jugador.x,
        jugador.y,
        jugador.width,
        jugador.height
    );
}

function dibujarReactores() {

    for (
        const reactor
        of faseActual.reactores
    ) {

        ctx.fillStyle = "orange";

        ctx.fillRect(
            reactor.x,
            reactor.y,
            reactor.width,
            reactor.height
        );

        ctx.fillStyle = "white";

        ctx.fillText(
            reactor.nombre,
            reactor.x,
            reactor.y - 10
        );
    }
}

function dibujarMoleculas() {

    for (
        const molecula
        of faseActual.moleculas
    ) {

        ctx.fillStyle = "lime";

        ctx.beginPath();

        ctx.arc(
            molecula.x,
            molecula.y,
            20,
            0,
            Math.PI * 2
        );

        ctx.fill();

        ctx.fillStyle = "white";

        ctx.fillText(
            molecula.nombre,
            molecula.x - 20,
            molecula.y - 30
        );
    }
}

function detectarReacciones() {

    for (
        const reactor
        of faseActual.reactores
    ) {

        const moleculasDentro =
            faseActual.moleculas.filter(
                m =>

                    m.x >
                    reactor.x &&

                    m.x <
                    reactor.x +
                    reactor.width &&

                    m.y >
                    reactor.y &&

                    m.y <
                    reactor.y +
                    reactor.height
            );

        const nombres =
            moleculasDentro.map(
                m => m.nombre
            );

        const resultado =
            reactor.reaccionar(
                nombres
            );

        if (resultado) {

            console.log(
                "Reacción:",
                resultado
            );

            faseActual.moleculas =
                faseActual.moleculas.filter(
                    m =>
                    !moleculasDentro.includes(m)
                );

            for (
                const nombre
                of resultado
            ) {

                const nueva =
                    new Molecula(
                        nombre,
                        nombre.toLowerCase()
                    );

                nueva.x =
                    reactor.x +
                    Math.random() * 80;

                nueva.y =
                    reactor.y +
                    Math.random() * 80;

                faseActual.moleculas.push(
                    nueva
                );
            }
        }
    }
}

function actualizar() {

    if (!juegoIniciado) return;

    moverJugador();

    actualizarMoleculas();

    detectarReacciones();
}

function dibujarFondo() {

    ctx.fillStyle =
        "#101820";

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );
}

function dibujarUI() {

    ctx.fillStyle =
        "white";

    ctx.font =
        "20px Arial";

    ctx.fillText(
        faseActual.nombre,
        20,
        40
    );

    ctx.fillText(
        faseActual.objetivo,
        20,
        70
    );
}

function dibujar() {

    dibujarFondo();

    if (!juegoIniciado) return;

    dibujarJugador();

    dibujarReactores();

    dibujarMoleculas();

    dibujarUI();
}

function gameLoop() {

    actualizar();

    dibujar();

    requestAnimationFrame(
        gameLoop
    );
}

gameLoop();