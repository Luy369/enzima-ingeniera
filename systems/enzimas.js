export class Enzima {

    constructor(nombre, reacciones = []) {

        this.nombre = nombre;

        this.reacciones = reacciones;
    }
}
export const rubisco = new Enzima(

    "RuBisCO",

    [
        "fijacionCarbono"
    ]
);