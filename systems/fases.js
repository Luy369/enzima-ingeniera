export class Fase {

    constructor(config) {

        this.nombre = config.nombre;

        this.objetivo = config.objetivo;

        this.moleculas = config.moleculas || [];

        this.reactores = config.reactores || [];

        this.completada = false;
    }
}