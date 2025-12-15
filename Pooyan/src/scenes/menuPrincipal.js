
export default class menuPrincipal extends Phaser.Scene {
  constructor() {
     super({ key: "start" })
  }

  create() {

    const { width, height } = this.sys.game.config;

    // Fondo
    this.add.rectangle(0, 0, width, height, '#000000ff').setOrigin(0);

    const text= this.add.text(128, 50, 'POOYAN', {
      fontFamily: 'hadley',
      fontSize: 40,
      color: '#01DADA',
    }).setOrigin(0.5);
    text.setStroke('#ffffffff', 8);


    this.Button1 = this.add.text(128, 140, 'Easy', {fontFamily: 'arcade', fontSize:15});
    this.Button1.setOrigin(0.5, 0.5);
    this.Button1.setInteractive();

    this.Button1.on('pointerdown', () => { this.scene.start('gameLevel')});

    this.Button2 = this.add.text(128, 180, 'Hard', {fontFamily: 'arcade', fontSize:15 });
    this.Button2.setOrigin(0.5, 0.5);
    this.Button2.setInteractive();

     this.Button1.on('pointerdown', () => { this.scene.start('gameLevel')});
  }

}
