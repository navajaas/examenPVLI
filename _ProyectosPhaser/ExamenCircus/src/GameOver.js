
export default class GameOver extends Phaser.Scene {
    constructor() {
        super({ key: "gameOver" })

    }

    //data transfer
    init(data) {
        this.textoFinal = data.datos;

    }

    //load data
    preload() {

        
    }

    //instance
    create() {

        this.add.text(960, 540, 'Game Over', {fontSize: 100 , fill: 'white' }).setOrigin(0.5, 0.5);
        
    }

    //game tick
    update(t, dt) {

       
    }

}