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

        this.add.text(this.sys.game.canvas.width/2, 200, 'CIRCUS', { fontFamily: 'arcade_classic', fontSize: 40, fill: 'white' }).setOrigin(0.5, 0.5);

        this.add.image(this.sys.game.canvas.width/2, 200, 'stars').setOrigin(0.5, 0.5).setScale(3);

        // Botón 1
        this.Button1 = this.add.text(this.sys.game.canvas.width/2, 400, 'Easy', {fontFamily: 'arcade_classic', fontSize:20, fill: 'white' });
        this.Button1.setOrigin(0.5, 0.5);
        this.Button1.setInteractive();

        this.Button1.on('pointerdown', () => { this.scene.start("level", {goal: 50}); this.menuSound.stop()});


        // Botón 2
        this.Button2 = this.add.text(this.sys.game.canvas.width/2, 450, 'Normal', {fontFamily: 'arcade_classic', fontSize: 20, fill: 'white' });
        this.Button2.setOrigin(0.5, 0.5);
        this.Button2.setInteractive();

        this.Button2.on('pointerdown', () => { this.scene.start("level", {players: 100}); this.menuSound.stop()});


        // Botón 2
        this.Button2 = this.add.text(this.sys.game.canvas.width/2, 500, 'Hard', {fontFamily: 'arcade_classic', fontSize: 20, fill: 'white' });
        this.Button2.setOrigin(0.5, 0.5);
        this.Button2.setInteractive();

        this.Button2.on('pointerdown', () => { this.scene.start("level", {players: 200}); this.menuSound.stop()});

        this.menuSound = this.sound.add('menu', { volume: 0.5 });   // En el constructor
        this.menuSound.play()

    }

    //game tick
    update(t, dt) {

    }

}