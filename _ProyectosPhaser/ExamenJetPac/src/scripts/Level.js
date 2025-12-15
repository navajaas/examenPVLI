import Player from './Player.js'
import Fuel from './Fuel.js'
import Spaceship from './Spaceship.js';
import Meteor from './Meteor.js'

export default class MainScene extends Phaser.Scene {
    constructor() {
        super({ key: "level" })

    }

    //data transfer
    init(data) {

        console.log(data);
        this.combustibleObjetivo = data.combustibleObjetivo;
        this.meteoritoRate = data.meteoritoRate;
    
    }

    //load data
    preload() {


    }

    //instance
    create() {

        this.setAnimations();

        this.setTileMap();


        //creacion del jugador
        this.player = new Player(this, 100, 150, ['playerIdle', 'playerWalk', 'playerFly']).setDepth(-2);

        this.spaceship = new Spaceship(this, 150, 160, 'spaceship', this.combustibleObjetivo).setDepth(-1);

        this.spaceshipInfo = this.add.text(150, 125, '0/' + this.combustibleObjetivo, { fontSize: 10, fill: 'white' }).setOrigin(0.5, 0.5).setDepth(-3);

        this.fuelGroup = this.add.group();
        this.meteorGroup = this.add.group();


        this.setCollisions();


        this.spawnFuel();


        var timer = this.time.addEvent({
            delay: this.meteoritoRate * 1000,                // ms
            callback: this.spawnMeteor,
            args:[this],
            loop: true
        });

        
    }

    //game tick
    update(t, dt) {



    }

    // configuracion del tile map
    setTileMap() {

        // Objeto tilemap       
        this.map = this.make.tilemap({
            key: 'tilemap',
            tileWidth: 8,
            tileHeight: 8
        });

        //tileset
        const tileset = this.map.addTilesetImage('ground_ts', 'tilemapIMG');

        // Creamos una capa
        this.groundLayer = this.map.createLayer('ground', tileset);
    }

    // configuracion de las colisiones y triggers
    setCollisions() {

        this.groundLayer.setCollision([1, 2, 3]);


        this.physics.add.collider(this.player, this.groundLayer);
        this.physics.add.collider(this.fuelGroup, this.groundLayer);
        this.physics.add.collider(this.spaceship, this.groundLayer);


        this.physics.add.collider(this.meteorGroup, this.groundLayer, function (meteor, groundLayer) {
            meteor.contact();
        });

        this.physics.add.collider(this.meteorGroup, this.spaceship, function (meteor, spaceship) {
            meteor.contact();
        });

        this.physics.add.collider(this.meteorGroup, this.player, function (meteor, player) {
            meteor.contact();
            player.die();
        });

        this.physics.add.overlap(this.player, this.fuelGroup, function (player, fuel) {
            fuel.pickedUp(player);
        });

        this.physics.add.overlap(this.fuelGroup, this.spaceship, function(fuel, spaceship) {
            fuel.dropped();
            spaceship.addFuel();
        });

    }

    // Creacion de las animaciones
    setAnimations() {

        this.anims.create({
            key: 'playerIdle',  
            frames: this.anims.generateFrameNumbers('playerSpritesheet', { start: 4, end: 4 }), // Coincidir con key del spritesheet
            frameRate: 20,
            repeat: -1
        });

        this.anims.create({
            key: 'playerWalk',  
            frames: this.anims.generateFrameNumbers('playerSpritesheet', { start: 4, end: 7 }), // Coincidir con key del spritesheet
            frameRate: 20,
            repeat: -1
        });

        this.anims.create({
            key: 'playerFly',  
            frames: this.anims.generateFrameNumbers('playerSpritesheet', { start: 0, end: 3 }), // Coincidir con key del spritesheet
            frameRate: 20,
            repeat: -1
        });

        this.anims.create({
            key: 'meteorAnim',  
            frames: this.anims.generateFrameNumbers('meteorSpritesheet', { start: 0, end: 3 }), // Coincidir con key del spritesheet
            frameRate: 20,
            repeat: -1
        });

        this.anims.create({
            key: 'explosionAnim',  
            frames: this.anims.generateFrameNumbers('explosionSpritesheet', { start: 0, end: 2 }), // Coincidir con key del spritesheet
            frameRate: 20,
            repeat: 0
        });

    }

    updateSpaceshipInfo(combustibleActual){
        this.spaceshipInfo.setText(combustibleActual + '/' +  this.combustibleObjetivo);
    }

    spawnFuel(){
        let fuel = new Fuel(this, Phaser.Math.Between(10, 250), Phaser.Math.Between(10, 170), 'fuel').setDepth(-1);
        this.fuelGroup.add(fuel);
    }

    spawnMeteor(scene){
        let meteor = new Meteor(scene, Phaser.Math.Between(10, 250), 0, ['meteorAnim', 'explosionAnim']);
        scene.meteorGroup.add(meteor);
    }

    backToStart(scene){
        scene.scene.start('start');
    }

}
