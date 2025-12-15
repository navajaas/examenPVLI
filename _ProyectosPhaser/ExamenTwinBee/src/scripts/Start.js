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

        this.add.text(128, 60, 'TwinBee', { fontFamily: 'gummy', fontSize: 40, fill: 'white' }).setOrigin(0.5, 0.5);


        // Botón 1 Player
        this.player1Button = this.add.text(128, 170, '1 player', {fontFamily: 'gummy', fontSize:20, fill: 'blue' });
        this.player1Button.setOrigin(0.5, 0.5);
        this.player1Button.setInteractive();

        this.player1Button.on('pointerdown', () => { this.scene.start("level", {players: 1}); });


        // Botón 2 Player
        this.player2Button = this.add.text(128, 200, '2 players', {fontFamily: 'gummy', fontSize: 20, fill: 'red' });
        this.player2Button.setOrigin(0.5, 0.5);
        this.player2Button.setInteractive();

        this.player2Button.on('pointerdown', () => { this.scene.start("level", {players: 2}); });


    }

    //game tick
    update(t, dt) {

    }

}