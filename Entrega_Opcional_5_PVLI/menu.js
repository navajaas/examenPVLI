export default class Menu extends Phaser.Scene{
    constructor(){
        super({key: 'menu'});
    }

    preload(){
        this.load.image('button', './assets/Scroller.png'); // Imagen del botón
        this.load.image('background', './assets/TITULO.jpeg'); // Imagen de fondo
    }

    create(){
        this.add.image(512, 192, 'background').setScale(4); // Ajusta según el tamaño de tu canvas

        const startButton = this.add.image(512, 192, 'button').setInteractive().setScale(0.5);

        startButton.on('pointerdown', () => {
            console.log('Start Game');
            this.scene.start('scene'); // Cambia a la escena del juego
        });

        startButton.on('pointerover', () => {startButton.setScale(0.6);}); // Verde
        startButton.on('pointerout', () => {startButton.setScale(0.5);});
    }
}