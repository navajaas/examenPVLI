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

        this.add.text(128, 60, 'Title', { fontFamily: 'laquepidan', fontSize: 40, fill: 'white' }).setOrigin(0.5, 0.5);


        // Botón 1
        this.Button1 = this.add.text(128, 170, 'Button', {fontFamily: 'laquepidan', fontSize:20, fill: 'blue' });
        this.Button1.setOrigin(0.5, 0.5);
        this.Button1.setInteractive();

        this.Button1.on('pointerdown', () => { this.scene.start("level", {players: 1}); });


        // Botón 2
        this.Button2 = this.add.text(128, 200, 'Button', {fontFamily: 'laquepidan', fontSize: 20, fill: 'red' });
        this.Button2.setOrigin(0.5, 0.5);
        this.Button2.setInteractive();

        this.Button2.on('pointerdown', () => { this.scene.start("level", {players: 2}); });


    }

    //game tick
    update(t, dt) {

    }

}