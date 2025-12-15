

export default class Boot extends Phaser.Scene {


    constructor() {

        super({ key: "boot" });

    }


    init() {

    }

    preload() {

        this.load.image('bg', 'assets/images/background_hcontrast.png');
        this.load.image('bullet', 'assets/images/bullet.png');
        this.load.image('green', 'assets/images/green.png');



        this.load.spritesheet('enemySpritesheet', 'assets/images/enemy.png', { frameWidth: 16, frameHeight: 16 });
        this.load.spritesheet('explosionSpritesheet', 'assets/images/explosion.png', { frameWidth: 16, frameHeight: 16 });
        this.load.spritesheet('player1Spritesheet', 'assets/images/twinbee.png', { frameWidth: 16, frameHeight: 16 });
        this.load.spritesheet('player2Spritesheet', 'assets/images/winbee.png', { frameWidth: 16, frameHeight: 16 });


        this.load.audio('dead', 'assets/sounds/dead.wav');
        this.load.audio('explosion', 'assets/sounds/explosion.wav');
        this.load.audio('lucky', 'assets/sounds/lucky.wav');
        this.load.audio('shoot', 'assets/sounds/shoot.wav');



        this.load.on('complete', () => {
            console.log('Load Completed');
            this.scene.run('start');
            this.scene.sleep('boot');
        });


    }


    create() {


    }


    update(t, dt) {

    }



}