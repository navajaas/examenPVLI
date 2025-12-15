
export default class GameOver extends Phaser.Scene {
    constructor() {
        super({ key: "start" })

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

        this.add.text(128, 40, 'Jet Pac', { fontFamily: 'Pixeled', fontSize: 20, fill: 'white' }).setOrigin(0.5, 0.5);


        // Botón Easy
        this.easyButton = this.add.text(128, 90, 'EASY', {fontFamily: 'Pixeled', fontSize: 10, fill: 'white' });
        this.easyButton.setOrigin(0.5, 0.5);
        this.easyButton.setInteractive();

        this.easyButton.on('pointerdown', () => { this.scene.start("level", {combustibleObjetivo: 2, meteoritoRate: 2}); });
        this.easyButton.on('pointerout', () => { this.easyButton.setScale(1, 1); })
        this.easyButton.on('pointerover', () => { this.easyButton.setScale(1.1, 1.1); })


        // Botón Medium
        this.mediumButton = this.add.text(128, 120, 'MEDIUM', {fontFamily: 'Pixeled', fontSize: 10, fill: 'white' });
        this.mediumButton.setOrigin(0.5, 0.5);
        this.mediumButton.setInteractive();

        this.mediumButton.on('pointerdown', () => { this.scene.start("level", {combustibleObjetivo: 3, meteoritoRate: 1}); });
        this.mediumButton.on('pointerout', () => { this.mediumButton.setScale(1, 1); })
        this.mediumButton.on('pointerover', () => { this.mediumButton.setScale(1.1, 1.1); })


        // Botón Hard
        this.hardButton = this.add.text(128, 150, 'HARD', {fontFamily: 'Pixeled', fontSize: 10, fill: 'white' });
        this.hardButton.setOrigin(0.5, 0.5);
        this.hardButton.setInteractive();

        this.hardButton.on('pointerdown', () => { this.scene.start("level", {combustibleObjetivo: 5, meteoritoRate: 0.5}); });
        this.hardButton.on('pointerout', () => { this.hardButton.setScale(1, 1); })
        this.hardButton.on('pointerover', () => { this.hardButton.setScale(1.1, 1.1); })


    }

    //game tick
    update(t, dt) {

    }

}