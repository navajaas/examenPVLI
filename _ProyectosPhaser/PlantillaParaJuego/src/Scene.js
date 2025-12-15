import Player from './Player.js'

export default class MainScene extends Phaser.Scene {
    constructor() {
        super({ key: "level" })

    }

    //data transfer
    init(data) {
        console.log(data);

    }

    //load data
    preload() {


    }

    //instance
    create() {

        this.setTileMap();
        
        this.setAnimations();

        //creacion del jugador
        this.player = new Player(this, 960, 800, ['animIdle', 'animMove', 'animJump']).setDepth(-1);

        //this.cameras.main.startFollow(this.player, false, 1, 1, -700, 400);
        //this.cameras.main.setBounds(0, 0, 200000, 1000)

        this.setCollisions();

    }

    //game tick
    update(t, dt) {


    }

    // configuracion del tile map
    setTileMap() {

        // Objeto tilemap       
        this.map = this.make.tilemap({
            key: 'tilemap',
            tileWidth: 16,
            tileHeight: 16
        });

        //tileset
        const tileset = this.map.addTilesetImage('JSON-name', 'tilemapIMG');

        // Creamos una capa
        this.groundLayer = this.map.createLayer('nombreCapaJSON', tileset);
    }

    // configuracion de las colisiones y triggers
    setCollisions() {

        this.groundLayer.setCollision([1, 2, 3]);


        this.physics.add.collider(elemento1, elemento2);

        this.physics.add.collider(elemento1, elemento2, function (param1, param2) {
            // Ocurren cosas
        });

        this.physics.add.overlap(elemento1, elemento2, function (param1, param2) {
            // Ocurren cosas
        });

    }

    // Creacion de las animaciones
    setAnimations() {

        this.anims.create({
            key: 'nombreAnim',  
            frames: this.anims.generateFrameNumbers('nombreSpritesheet', { start: 0, end: 10 }),    // Coincidir con key del spritesheet
            frameRate: 20,
            repeat: -1
        });

    }

}
