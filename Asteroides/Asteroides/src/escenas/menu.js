export default class Menu extends Phaser.Scene{

    constructor(){
        super({key: 'menu'});
    }

    preload(){
        this.load.image('menu','./assets/menu.png');
    }
    create(){
        this.add.image(0,0,'menu').setOrigin(0.0);
        let button = this.add.text(this.cameras.main.centerX-80, this.cameras.main.centerY,'JUGAR').setInteractive();
        button.setFontSize(50);
        button.on('pointerdown', pointer => {
            this.scene.start('gameScreen');
    // hacer algo
});

    }
}