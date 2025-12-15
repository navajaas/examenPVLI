import Player from './Player.js'
import Table from './Table.js'
import ZonaBalones from './ZonaBalones.js';
import Ball from './Ball.js';
import TableCollider from './TableCollider.js';
import AI from './AI.js';

export default class MainScene extends Phaser.Scene {
    constructor() {
        super({ key: "level" })

    }

    //data transfer
    init(data) {
        console.log(data);
        this.nPlayers = data.players;

    }

    //load data
    preload() {


    }

    //instance
    create() {

        
        this.setAnimations();

        this.add.image(0, 0, 'bg').setOrigin(0, 0).setDepth(-1);

        this.table = new Table(this, 115, 168, 'table').setOrigin(0, 0).setDepth(0);
        
        this.colliderGroup = this.add.group();
        this.collider1 = new TableCollider(this, 130, 100)
        this.colliderGroup.add(this.collider1);
        this.collider2 = new TableCollider(this, 360, 100)
        this.colliderGroup.add(this.collider2);

        this.playerGroup = this.add.group();
        if(this.nPlayers == 1){
            this.player1 = new Player(this, this.sys.game.canvas.width/2, 424, ['penguinIdle', 'penguinMove', 'penguinHit', 'penguinWin'], 1).setDepth(2);
            this.playerGroup.add(this.player1);
            this.player2 = new AI(this, this.sys.game.canvas.width/2, 156, ['ratIdle', 'ratMove', 'ratHit', 'ratWin']).setDepth(2);
            this.playerGroup.add(this.player2);
        }
        if(this.nPlayers == 2){
            this.player1 = new Player(this, this.sys.game.canvas.width/2, 424, ['penguinIdle', 'penguinMove', 'penguinHit', 'penguinWin'], 1).setDepth(2);
            this.player2 = new Player(this, this.sys.game.canvas.width/2, 156, ['ratIdle', 'ratMove', 'ratHit', 'ratWin'], 2).setDepth(2);
            this.playerGroup.add(this.player1);
            this.playerGroup.add(this.player2);
        }

        this.zonaGroup = this.add.group();
        this.zonaBalones1 = new ZonaBalones(this, 115, 468);
        this.zonaBalones2 = new ZonaBalones(this, 115, 168);
        this.zonaGroup.add(this.zonaBalones1);
        this.zonaGroup.add(this.zonaBalones2);

        this.ballGroup = this.add.group();
        this.spawnBolas();

        this.setCollisions();

        this.timeSec = 3;

        this.timer = this.add.text(this.sys.game.canvas.width/2, 40, this.time, {fontFamily: 'babelgam', fontSize:30, fill: 'white' }).setOrigin(0.5, 0.5);

        this.winSound = this.sound.add('win', { volume: 0.5 });
        this.loseSound = this.sound.add('lose', { volume: 0.5 });
        

    }

    //game tick
    update(t, dt) {

        if(this.timeSec  > 0){
            this.timeSec -= dt/1000;
        }


        this.timer.setText(Phaser.Math.RoundTo(this.timeSec, 0));

        if(this.timeSec <= 0) {
            this.finishGame();
            this.timeSec = 100;
        }
    }


    // configuracion de las colisiones y triggers
    setCollisions() {

        this.physics.add.collider(this.table, this.ballGroup);

        this.physics.add.collider(this.ballGroup, this.ballGroup);

        this.physics.add.collider(this.colliderGroup, this.ballGroup);
        this.physics.add.collider(this.colliderGroup, this.playerGroup);

        this.physics.add.overlap(this.ballGroup, this.playerGroup, function (ball, player) {
            {
                player.onBall(ball);
            }
        });

        this.physics.add.overlap(this.ballGroup, this.zonaGroup, function (ball, zona) {
            {
                ball.onZone();
            }
        });

        this.physics.add.overlap(this.ballGroup, this.playerGroup, function (ball, player) {
            {
                if(ball.moving){
                    player.hit();
                }
               
            }
        });

    }

    finishGame(){
        let ballCount = 0;
        this.ballGroup.getChildren().forEach(function(ball) {
            if(ball.y > this.sys.game.canvas.height/2){
                ballCount++;
            }
        }, this);
        
        if(ballCount < 5){
            this.add.text(this.sys.game.canvas.width/2, 200, 'YOU WIN!', { fontFamily: 'babelgam', fontSize: 70, fill: 'blue', stroke: 'white', strokeThickness: 2  }).setOrigin(0.5, 0.5);
            this.winSound.play()
        }
        else if(ballCount == 5){
            this.add.text(this.sys.game.canvas.width/2, 200, 'IT IS A TIE!', { fontFamily: 'babelgam', fontSize: 70, fill: 'blue', stroke: 'white', strokeThickness: 2  }).setOrigin(0.5, 0.5);
            this.winSound.play()
        }
        else {
            this.add.text(this.sys.game.canvas.width/2, 200, 'YOU LOSE!', { fontFamily: 'babelgam', fontSize: 70, fill: 'blue', stroke: 'white', strokeThickness: 2  }).setOrigin(0.5, 0.5);
            this.loseSound.play()
        }

        this.add.text(this.sys.game.canvas.width/2, 400, 10 - ballCount + ' / ' + ballCount, { fontFamily: 'babelgam', fontSize: 70, fill: 'blue', stroke: 'white', strokeThickness: 2  }).setOrigin(0.5, 0.5);


        this.timedEvent = this.time.delayedCall(4000, this.backToMenu, [], this);

    }

    backToMenu(){
        this.scene.start("start");
    }

    // Creacion de las animaciones
    setAnimations() {

        this.anims.create({
            key: 'penguinIdle',  
            frames: this.anims.generateFrameNumbers('penguin', { start: 0, end: 0 }),    // Coincidir con key del spritesheet
            frameRate: 10,
            repeat: -1
        });

        this.anims.create({
            key: 'penguinMove',  
            frames: this.anims.generateFrameNumbers('penguin', { start: 1, end: 2 }),    // Coincidir con key del spritesheet
            frameRate: 10,
            repeat: -1
        });

        this.anims.create({
            key: 'penguinHit',  
            frames: this.anims.generateFrameNumbers('penguin', { start: 9, end: 10 }),    // Coincidir con key del spritesheet
            frameRate: 10,
            repeat: 5
        });

        this.anims.create({
            key: 'penguinWin',  
            frames: this.anims.generateFrameNumbers('penguin', { start: 11, end: 12 }),    // Coincidir con key del spritesheet
            frameRate: 10,
            repeat: -1
        });

        this.anims.create({
            key: 'ratIdle',  
            frames: this.anims.generateFrameNumbers('rat', { start: 5, end: 5 }),    // Coincidir con key del spritesheet
            frameRate: 10,
            repeat: -1
        });

        this.anims.create({
            key: 'ratMove',  
            frames: this.anims.generateFrameNumbers('rat', { start: 0, end: 4 }),    // Coincidir con key del spritesheet
            frameRate: 20,
            repeat: -1
        });

        this.anims.create({
            key: 'ratHit',  
            frames: this.anims.generateFrameNumbers('rat', { start: 8, end: 10 }),    // Coincidir con key del spritesheet
            frameRate: 10,
            repeat: 5
        });

        this.anims.create({
            key: 'ratWin',  
            frames: this.anims.generateFrameNumbers('penguin', { start: 11, end: 12 }),    // Coincidir con key del spritesheet
            frameRate: 10,
            repeat: -1
        });

    }

    spawnBolas(){
        for(let i = 0; i < 5; i++){
            let ball = new Ball(this, i * 40 + 150, 460, 'ball').setOrigin(0.5, 0.5);
            this.ballGroup.add(ball);
        }

        for(let i = 0; i < 5; i++){
            let ball = new Ball(this, i * 40 + 150, 180, 'ball').setOrigin(0.5, 0.5);
            this.ballGroup.add(ball);
        }
    }

}
