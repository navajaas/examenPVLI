
export default class Boot extends Phaser.Scene {


    constructor() {

        super({ key: "boot" });

    }

    preload() {

        this.load.image('bg', 'assets/background.png');
        this.load.image('table', 'assets/table.png');
        this.load.image('score', 'assets/score.png');
        this.load.image('ball', 'assets/ball16.png');


        this.load.spritesheet('penguin', 'assets/penguin40.png', { frameWidth: 40, frameHeight: 40 });
        this.load.spritesheet('rat', 'assets/rat32.png', { frameWidth: 32, frameHeight: 32 });


        this.load.audio('collide','assets/sounds/collide.mp3');
        this.load.audio('lose','assets/sounds/lose.mp3');
        this.load.audio('stun','assets/sounds/stun.mp3');
        this.load.audio('throw','assets/sounds/throw_ball.mp3');
        this.load.audio('win','assets/sounds/win.mp3');


        this.load.on('complete', () => {
            console.log('Load Completed');
            this.scene.run('start');
            this.scene.sleep('boot');
        });

        
    }
}