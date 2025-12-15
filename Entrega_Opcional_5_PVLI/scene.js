import Personaje from "./personaje.js";
import Obstaculo from "./obstaculos.js";

export default class Scene extends Phaser.Scene {
    constructor() {
        super({ key: 'scene' });
        this.personaje = null;
        this.obstaculos = null; // Grupo de obstáculos
        this.puntuacion = 0;
    }

    init() {
        this.stop = false;
        this.timerStarted = false;
        this.obsSpeed = 330;
        this.delay = 1700;
        this.puntuacion = 0;
        this.scrollSpeed = 3;
    }

    preload() {
        this.load.image('fondo', "./assets/Cielo.png");
        this.load.tilemapTiledJSON('scene', "./assets/scene.json");
        this.load.image('cuboNegro', './assets/cuboNegro.png');
        this.load.spritesheet('personaje', "./assets/slime.png", {
            frameWidth: 100,
            frameHeight: 89
        });
        this.load.image('obstaculo', "./assets/Obstaculo.png");
    }

    create() {
        this.bg1 = this.add.image(0, -150, 'fondo').setOrigin(0, 0).setScale(1);
        this.bg2 = this.add.image(this.bg1.width, -150, 'fondo').setOrigin(0, 0).setScale(1);

        this.text = this.add.text(10, 10, `PUNTUACION: ${this.puntuacion}`, {
            fontFamily: 'Arial Black',
            fontSize: '25px',
            color: '#FFFFFF'
        });
       
        this.personaje = new Personaje(this, 160, 285);
        let obstaculo =  new Obstaculo(this, 1000, 330, Math.random() * (0.2 - 0.1) + 0.1, this.obsSpeed);
        this.obstaculos = this.physics.add.group(obstaculo);
       
        this.map = this.make.tilemap({
            key: 'scene',
            tileWidth: 32,
            tileHeight: 32
        });

        const tileset1 = this.map.addTilesetImage('cuboNegro');
        this.backgroundLayer = this.map.createLayer('Capa de patrones 1', tileset1);
        this.backgroundLayer.setCollisionByProperty({ colision: true });

        this.physics.add.collider(this.personaje, this.backgroundLayer, () => {
            this.personaje.body.setVelocityY(0);
        });

        this.physics.add.collider(this.obstaculos, this.backgroundLayer);

    }

    update(time, delta) {
        // Fondo en movimiento
        this.bg1.x -= this.scrollSpeed;
        this.bg2.x -= this.scrollSpeed;

        if (this.bg1.x + this.bg1.width <= 0) {
            this.bg1.x = this.bg2.x + this.bg2.width;
        }

        if (this.bg2.x + this.bg2.width <= 0) {
            this.bg2.x = this.bg1.x + this.bg1.width;
        }

        
        if (!this.timerStarted) {//se crean los obs
            this.timerStarted = true;

            this.time.addEvent({
                delay: this.delay,
                callback: this.crearObstaculo,
                callbackScope: this,
                loop: true
            });
        }

        this.obstaculos.getChildren().forEach(obstaculo => {//si el bicho sale de pantalla
            if (obstaculo.x <= 0) {
                this.puntuacion += 100;
                obstaculo.destroy();
                this.text.setText(`PUNTUACION: ${this.puntuacion}`);
            }
        });
 
        this.physics.add.collider(this.obstaculos, this.personaje, () => {
            this.stop = true;
            this.personaje.destroy();
            this.scene.start('derrota');
        });
    }

    crearObstaculo() {
        if (!this.stop) {
            this.obsSpeed += 15;
            this.scrollSpeed += 1;
            const obstaculo = new Obstaculo(this, 1000, 330, Math.random() * (0.2 - 0.1) + 0.1, this.obsSpeed);
            this.obstaculos.add(obstaculo); // Añadir al grupo
        }
    }
}
