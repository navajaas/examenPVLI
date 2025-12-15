
export default class GameOver extends Phaser.Scene {
    constructor() {
        super({ key: "GameOver" })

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
        this.text = this.add.text(960, 540, this.textoFinal, {fontSize: 100 , fill: 'white' });
        this.text.setOrigin(0.5,0.5);

        this.returnButton = this.add.text(960, 800, 'VOLVER A EMPEZAR', {fontSize: 50 , fill: 'white' });
        this.returnButton.setOrigin(0.5,0.5);
        this.returnButton.setInteractive();

        this.returnButton.on('pointerdown', () => { this.scene.start("level"); });
        this.returnButton.on('pointerout', () => { this.returnButton.setScale(1, 1); })
        this.returnButton.on('pointerover', () => { this.returnButton.setScale(1.1, 1.1); })

        
    }

    //game tick
    update(t, dt) {

       
    }

}