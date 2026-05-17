import { Fase } from "../../systems/fases.js";

import { Molecula } from "../../systems/moleculas.js";

import { Reactor } from "../../systems/reactores.js";

import { rubisco } from "../../systems/enzimas.js";

const co2 = new Molecula(
    "CO2",
    "co2"
);

co2.x = 300;
co2.y = 300;

const rubp = new Molecula(
    "RuBP",
    "rubp"
);

rubp.x = 400;
rubp.y = 350;

export const fotosintesis = new Fase({

    nombre: "Fotosíntesis",

    objetivo:
        "Lleva CO2 y RuBP al reactor RuBisCO.",

    moleculas: [
        co2,
        rubp
    ],

    reactores: [

        new Reactor(
            "RuBisCO",
            rubisco,
            500,
            250
        )
    ]
});