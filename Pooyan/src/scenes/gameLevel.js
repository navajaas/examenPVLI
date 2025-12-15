import Player from '../objetos/player.js';
//import enemys from '../objetos/box.js';

export default class gameLevel extends Phaser.Scene {
    	
	constructor() {
		super({ key: 'gameLevel' });
        //this.enemys=enemys;
	}

    preload(){
		this.load.image('background', 'assets/background.png');
		this.load.image('livesImag','assets/icon.png');
        this.load.image('enemies','assets/pig.png');
        this.load.image('arrow','assets/arrow.png');
        this.load.image('meat','assets/meat.png');
        this.load.spritesheet('player','assets/pooyan.png',{
            frameWidth:32,
            frameHeigth:32
        });
	}
    create(){
        //fondo
        this.add.image(128,120,'background');

        //texto y dibujo vidas
        this.add.image(10,20,'liveImag');
        const textLives=this.add.text(20, 20, '10', {
        fontFamily: 'Easy',
        fontSize: 15,
        color: '#ffffffff',
        })  .setOrigin(0.5);
        
        //dibujo enemigos
        let xEnemies=245;
        for (let i = 0; i < 10; i++){
            this.add.image(xEnemies,20,'enemies');
            xEnemies=xEnemies-15;
        }
        //input
        this.cursors = this.input.keyboard.createCursorKeys();
        //creacion jugador
        this.projectiles = this.physics.add.group();
        this.player=new Player(this,220,100);
        //animaciones player
        this.anims.create({
            key:'player_move',
            frames: this.anims.generateFrameNumbers('player', {
            start: 0,
            end: 0
        }),
            frameRate: 1,
            repeat: -1
        });
        this.anims.create({
            key:'player_shoot',
            frames: this.anims.generateFrameNumbers('player', {
            start: 1,
            end: 1
        }),
            frameRate: 1,
            repeat: -1
        });
        this.anims.create({
            key:'player_boom',
            frames: this.anims.generateFrameNumbers('player', {
            start: 2,
            end: 2
        }),
            frameRate: 1,
            repeat: -1
        });
        this.anims.create({
            key:'player_dead',
            frames: this.anims.generateFrameNumbers('player', {
            start: 3,
            end: 3
        }),
            frameRate: 1,
            repeat: -1
        });
       
    }
    update(){
        this.player.update();
    }
}