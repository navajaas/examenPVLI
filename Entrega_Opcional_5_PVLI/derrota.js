export default class Derrota extends Phaser.Scene {
    constructor(){
        super({key: 'derrota'});
    }

    preload(){
        this.load.image('buttonDerrota', './assets/BotonDerrota.png'); // Imagen del botón
        this.load.image('backgroundDerrota', './assets/FondoDerrota.png'); // Imagen de fondo
    }

    create(){
        this.add.image(512, 192, 'backgroundDerrota'); // Ajusta según el tamaño de tu canvas

        const startButton = this.add.image(502, 213, 'buttonDerrota').setInteractive().setScale(0.35);

        startButton.on('pointerdown', () => {
            console.log('Start Game');
            this.scene.start('scene'); // Cambia a la escena del juego
        });

        startButton.on('pointerover', () => {startButton.setScale(0.45);}); // Verde
        startButton.on('pointerout', () => {startButton.setScale(0.35);});
    }
}