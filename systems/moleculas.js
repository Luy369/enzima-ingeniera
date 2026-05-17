export class Molecula {

    constructor(nombre, sprite, energia = 0) {

        this.nombre = nombre;
        this.sprite = sprite;

        this.x = 0;
        this.y = 0;

        this.width = 40;
        this.height = 40;

        this.energia = energia;
    }

    dibujar(ctx, imagenes) {

        const img = imagenes[this.sprite];

        if (img) {

            ctx.drawImage(
                img,
                this.x,
                this.y,
                this.width,
                this.height
            );
        }
    }
}