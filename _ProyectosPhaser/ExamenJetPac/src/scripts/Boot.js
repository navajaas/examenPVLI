

export default class Boot extends Phaser.Scene {


    constructor() {

        super({ key: "boot" });

    }


    init() {

    }

    preload() {

        this.load.image('fuel', 'src/assets/sprites/fuel.png');
        this.load.image('spaceship', 'src/assets/sprites/spaceship.png');


        this.load.spritesheet('playerSpritesheet', 'src/assets/sprites/jetpac.png', { frameWidth: 17, frameHeight: 24 });

        this.load.spritesheet('meteorSpritesheet', 'src/assets/sprites/meteor.png', { frameWidth: 16, frameHeight: 14 });
        this.load.spritesheet('explosionSpritesheet', 'src/assets/sprites/explosion.png', { frameWidth: 24, frameHeight: 17 });


        this.load.tilemapTiledJSON('tilemap', 'src/tiled/tilemap.json');
        this.load.image('tilemapIMG', 'src/tiled/art/tileset.png');


        this.load.audio('drop','src/assets/sounds/drop.wav');
        this.load.audio('explosion','src/assets/sounds/explosion.wav');
        this.load.audio('lose','src/assets/sounds/lose.wav');
        this.load.audio('pick','src/assets/sounds/pick.wav');
        this.load.audio('win','src/assets/sounds/win.wav');


        this.load.on('complete', () => {
            console.log('complete');
            this.scene.run('start');
            this.scene.sleep('boot');
        });
    }


    create() {

        this.add.text(128, 96, 'Cargando recursos...', { fontSize: 20, fill: 'white' }).setOrigin(0.5, 0.5);

    }


    update(t, dt) {

    }



}