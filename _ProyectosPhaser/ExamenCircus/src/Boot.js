
export default class Boot extends Phaser.Scene {


    constructor() {

        super({ key: "boot" });

    }

    preload() {

        this.load.image('bg', 'assets/sprites/background.png');
        this.load.image('stars', 'assets/sprites/stars.png');
        this.load.image('platform', 'assets/sprites/platform.png');


        this.load.spritesheet('clown', 'assets/sprites/clown.png', { frameWidth: 16, frameHeight: 24 });
        this.load.spritesheet('fire', 'assets/sprites/fire.png', { frameWidth: 25, frameHeight: 31 });
        this.load.spritesheet('lion', 'assets/sprites/lion.png', { frameWidth: 36, frameHeight: 16 });
        this.load.spritesheet('ring', 'assets/sprites/ring.png', { frameWidth: 26, frameHeight: 80 });


        this.load.audio('failure','assets/sounds/failure.mp3');
        this.load.audio('final','assets/sounds/final.wav');
        this.load.audio('jump','assets/sounds/jump.wav');
        this.load.audio('menu','assets/sounds/menu.mp3');
        this.load.audio('score','assets/sounds/score.wav');
        this.load.audio('stage','assets/sounds/stage.mp3');


        this.load.on('complete', () => {
            console.log('Load Completed');
            this.scene.run('start');
            this.scene.sleep('boot');
        });

        
    }
}