import Player from './Player.js'
import Background from './Background.js'
import PowerUp from './PowerUp.js'
import Enemy from './Enemy.js'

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

        this.playerGroup = this.add.group();
        this.bulletGroup = this.add.group();
        this.powerUpGroup = this.add.group();
        this.enemyGroup = this.add.group();

        //creacion del jugador
        if (this.nPlayers == 1) {
            this.player1 = new Player(this, 128, 200, ['player1Anim'], 1).setDepth(-1);
            this.playerGroup.add(this.player1);
        }
        else if (this.nPlayers == 2) {
            this.player1 = new Player(this, 85, 200, ['player1Anim'], 1).setDepth(-1);
            this.player2 = new Player(this, 170, 200, ['player2Anim'], 2).setDepth(-1);
            this.playerGroup.add(this.player1);
            this.playerGroup.add(this.player2);
        }


        this.background = new Background(this, 0, 256, 'bg').setDepth(-10).setOrigin(0, 1);

        // Timer
        this.time.addEvent({
            delay: 2000,        // ms
            callback: this.spawnEnemy,
            args: [],
            callbackScope: this,
            loop: true
        });

        this.time.addEvent({
            delay: 5000,        // ms
            callback: this.spawnPowerUp,
            args: [],
            callbackScope: this,
            loop: true
        });

        this.setCollisions();

    }

    //game tick
    update(t, dt) {


    }


    // configuracion de las colisiones y triggers
    setCollisions() {

        this.physics.add.overlap(this.playerGroup, this.powerUpGroup, function (player, powerUp) {
            powerUp.die();
        });

        this.physics.add.overlap(this.bulletGroup, this.enemyGroup, function (bullet, enemy) {
            bullet.die();
            enemy.die();
        });

        this.physics.add.overlap(this.playerGroup, this.enemyGroup, function (player, enemy) {
            player.die();
        });

    }

    // Creacion de las animaciones
    setAnimations() {

        this.anims.create({
            key: 'player1Anim',
            frames: this.anims.generateFrameNumbers('player1Spritesheet', { start: 0, end: 3 }),    // Coincidir con key del spritesheet
            frameRate: 20,
            repeat: -1
        });

        this.anims.create({
            key: 'player2Anim',
            frames: this.anims.generateFrameNumbers('player2Spritesheet', { start: 0, end: 3 }),    // Coincidir con key del spritesheet
            frameRate: 20,
            repeat: -1
        });

        this.anims.create({
            key: 'enemyAnim',
            frames: this.anims.generateFrameNumbers('enemySpritesheet', { start: 0, end: 3 }),    // Coincidir con key del spritesheet
            frameRate: 4,
            repeat: -1
        });

        this.anims.create({
            key: 'explosionAnim',
            frames: this.anims.generateFrameNumbers('explosionSpritesheet', { start: 0, end: 2 }),    // Coincidir con key del spritesheet
            frameRate: 10,
            repeat: 0
        });

    }

    win() {
        this.player1Button = this.add.text(128, 80, 'Victory', {fontFamily: 'gummy', fontSize:50, fill: 'green' }).setOrigin(0.5, 0,5);
        this.timedEvent = this.time.delayedCall(2000, this.backToMenu, [], this);   // (ms, callback, args, callbackScope)
    }

    lose(){
        this.player1Button = this.add.text(128, 80, 'Defeat', {fontFamily: 'gummy', fontSize:50, fill: 'red' }).setOrigin(0.5, 0,5);
        this.timedEvent = this.time.delayedCall(2000, this.backToMenu, [], this);   // (ms, callback, args, callbackScope)
    }

    backToMenu(){
        console.log("back");
        this.scene.start("start");
        
    }

    spawnEnemy(){
        this.enemy = new Enemy(this, Phaser.Math.Between(20, 190), 0, ['enemyAnim', 'explosionAnim']).setDepth(-2).setOrigin(0.5, 0.5);
        this.enemyGroup.add(this.enemy);
    }

    spawnPowerUp(){
        this.powerUp = new PowerUp(this, Phaser.Math.Between(20, 240), 0, 'green').setDepth(-5).setOrigin(0.5, 0.5);
        this.powerUpGroup.add(this.powerUp);
    }

}
