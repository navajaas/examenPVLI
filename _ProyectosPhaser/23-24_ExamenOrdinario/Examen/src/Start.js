export default class Start extends Phaser.Scene {
    constructor() {
        super({ key: "start" })

    }

    //data transfer
    init() {

    }

    //load data
    preload() {


    }

    //instance
    create() {

        this.add.text(this.sys.game.canvas.width/2, 100, 'Penguin-chan Wars', { fontFamily: 'babelgam', fontSize: 50, fill: 'blue', stroke: 'white', strokeThickness: 2  }).setOrigin(0.5, 0.5);

        // Botón 1
        this.Button1 = this.add.text(this.sys.game.canvas.width/2, 300, '1P. Game', {fontFamily: 'babelgam', fontSize:30, fill: 'white' }).setOrigin(0.5, 0.5);
        

        // Botón 2
        this.Button2 = this.add.text(this.sys.game.canvas.width/2, 340, 'VS. Game', {fontFamily: 'babelgam', fontSize: 30, fill: 'white' }).setOrigin(0.5, 0.5);
        
        this.state = 1;

        this.startKey = this.input.keyboard.addKey('space');

        this.key1 = this.input.keyboard.addKey('W');
        this.key2 = this.input.keyboard.addKey('S');

        this.ball = this.add.image(180, 300, 'ball');

    }

    //game tick
    update(t, dt) {

        if (this.startKey.isDown) {
            this.scene.start("level", {players: this.state});
        }

        if (this.key1.isDown) {
            this.state = 1
        }

        if (this.key2.isDown) {
            this.state = 2;
        }

        if(this.state == 1){
            this.ball.setY(300)
        }
        else{
            this.ball.setY(340)
        }

    }

}