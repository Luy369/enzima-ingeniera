import { reacciones } from "./reacciones.js";

export class Reactor {

    constructor(nombre, enzima, x, y) {

        this.nombre = nombre;

        this.enzima = enzima;

        this.x = x;
        this.y = y;

        this.width = 120;
        this.height = 120;
    }

    reaccionar(moleculas) {

        for (const reaccion of reacciones) {

            const coincideEnzima =
                reaccion.enzima === this.enzima.nombre;

            const entradasCorrectas =
                reaccion.entradas.every(e =>
                    moleculas.includes(e)
                );

            if (
                coincideEnzima &&
                entradasCorrectas
            ) {

                return reaccion.salidas;
            }
        }

        return null;
    }
}