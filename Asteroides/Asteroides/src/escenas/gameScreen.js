import Jugador from '../objetos/jugador.js';
import Asteroide from '../objetos/asteroides.js';

export default class GameScreen extends Phaser.Scene {
    constructor() {
        super({ key: 'gameScreen' });
    }

    preload() {
        this.load.image('fondo', './assets/fondo.png');
        this.load.image('jugador', './assets/personaje.png');
        this.load.image('asteroide', './assets/balas.png'); // Imagen del asteroide
    }

    create() {
        this.add.image(this.sys.game.canvas.width / 2, this.sys.game.canvas.height / 2, 'fondo');
        this.jugador = new Jugador(this, this.sys.game.canvas.width / 2, this.sys.game.canvas.height / 2);

        // Controles
        this.keyD = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
        this.keyA = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
        this.keySpace = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);

        // Grupo de asteroides
        this.asteroides = this.physics.add.group();
    }

    update(time, delta) {
        if (this.keyD.isDown) {
            this.jugador.angle += this.jugador.angularVelocity * (delta / 1000);
        }
        if (this.keyA.isDown) {
            this.jugador.angle -= this.jugador.angularVelocity * (delta / 1000);
        }
        if (Phaser.Input.Keyboard.JustDown(this.keySpace)) {
            this.jugador.disparar(this.asteroides);
        }
    }
}