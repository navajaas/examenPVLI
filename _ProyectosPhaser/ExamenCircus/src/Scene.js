import Player from './Player.js'
import Suelo  from './Suelo.js'
import Jarron from './Jarron.js'
import Plataforma from './Plataforma.js'
import Aro from './Aro.js'

export default class MainScene extends Phaser.Scene {
    constructor() {
        super({ key: "level" })

    }

    //data transfer
    init(data) {
        console.log(data);
        this.goal = data.goal;

    }

    //load data
    preload() {


    }

    //instance
    create() {
        
        this.setAnimations();

        this.bg1 = this.add.image(-800, this.sys.game.canvas.height, 'bg').setOrigin(0, 1);
        this.bg2 = this.add.image(0, this.sys.game.canvas.height, 'bg').setOrigin(0, 1);
        this.bg3 = this.add.image(800, this.sys.game.canvas.height, 'bg').setOrigin(0, 1);
        this.bg4 = this.add.image(1600, this.sys.game.canvas.height, 'bg').setOrigin(0, 1);

        //creacion del jugador
        this.player = new Player(this, 0, 150, ['lionIdle', 'lionMove', 'lionJump', 'lionDie']).setDepth(1).setScale(3);

        this.cameras.main.startFollow(this.player, false, 1, 1, -300, 0);
        this.cameras.main.setBounds(-1000, 0, 200000, this.sys.game.canvas.height)

        this.suelo = new Suelo(this, 0, this.sys.game.canvas.height).setOrigin(0.5, 0.5);

        this.plataforma = new Plataforma(this, 800*this.goal/10 + 100, this.sys.game.canvas.height-120, 'platform').setOrigin(0.5, 1).setScale(3);
        
        this.jarronGroup = this.add.group();
        this.spawnJarrones();

        this.aroGroup = this.add.group();

        this.spawner = this.time.addEvent({
            delay: 10000,        // ms
            callback: this.spawnAro,
            args:[],
            callbackScope: this,
            loop: true
        });

        this.arosIniciales();

        this.setCollisions();


        this.playSound = this.sound.add('stage', { volume: 0.5 });   // En el constructor
        this.playSound.play()

    }

    //game tick
    update(t, dt) {
        this.updateBG();

        if(this.player.x > 800*this.goal/10 - 800) this.spawner.remove();
    }


    // configuracion de las colisiones y triggers
    setCollisions() {

       

        this.physics.add.collider(this.player, this.suelo);

        this.physics.add.collider(this.player, this.jarronGroup, function (player, jarron) {
            player.die();
        });

        this.physics.add.overlap(this.player, this.aroGroup, function (player, aro) {
            player.die();
        });

        this.physics.add.collider(this.player, this.plataforma, function (player, plataforma) {
            player.win();
        });

        // this.physics.add.overlap(elemento1, elemento2, function (param1, param2) {
        //     // Ocurren cosas
        // });

    }

    // Creacion de las animaciones
    setAnimations() {


        this.anims.create({
            key: 'lionIdle',  
            frames: this.anims.generateFrameNumbers('lion', { start: 1, end: 1 }),    // Coincidir con key del spritesheet
            frameRate: 20,
            repeat: -1
        });

        this.anims.create({
            key: 'lionMove',  
            frames: this.anims.generateFrameNumbers('lion', { start: 1, end: 2 }),    // Coincidir con key del spritesheet
            frameRate: 10,
            repeat: -1
        });

        this.anims.create({
            key: 'lionJump',  
            frames: this.anims.generateFrameNumbers('lion', { start: 0, end: 0 }),    // Coincidir con key del spritesheet
            frameRate: 20,
            repeat: -1
        });

        this.anims.create({
            key: 'lionDie',  
            frames: this.anims.generateFrameNumbers('lion', { start: 3, end: 3 }),    // Coincidir con key del spritesheet
            frameRate: 20,
            repeat: -1
        });


        this.anims.create({
            key: 'fireAnim',  
            frames: this.anims.generateFrameNumbers('fire', { start: 0, end: 1 }),    // Coincidir con key del spritesheet
            frameRate: 10,
            repeat: -1
        });

        this.anims.create({
            key: 'ringAnim',  
            frames: this.anims.generateFrameNumbers('ring', { start: 0, end: 1 }),    // Coincidir con key del spritesheet
            frameRate: 10,
            repeat: -1
        });
    }

    updateBG(){
        if(this.bg1.x - this.player.x < -1600) this.bg1.x += 3000;
        if(this.bg2.x - this.player.x < -1600) this.bg2.x += 3000;
        if(this.bg3.x - this.player.x < -1600) this.bg3.x += 3000;
        if(this.bg4.x - this.player.x < -1600) this.bg4.x += 3000;

        if(this.bg1.x - this.player.x > 1600) this.bg1.x -= 3000;
        if(this.bg2.x - this.player.x > 1600) this.bg2.x -= 3000;
        if(this.bg3.x - this.player.x > 1600) this.bg3.x -= 3000;
        if(this.bg4.x - this.player.x > 1600) this.bg4.x -= 3000;
    }

    spawnJarrones(){
        for(let i = 2400; i <= 800*this.goal/10; i+=800){
            let jarron = new Jarron(this, i, this.sys.game.canvas.height-120, ['fireAnim']).setOrigin(0.5, 1).setScale(3);
            this.jarronGroup.add(jarron); 
        }
       
    }

    spawnAro(){
        let aro = new Aro(this, this.plataforma.x, 420, ['ringAnim']).setOrigin(0.5, 0.5).setScale(3).setDepth(10);
        this.aroGroup.add(aro); 
    }

    arosIniciales(){
        for(let i = 1600; i <= 800*this.goal/10; i+=1000){
            let aro = new Aro(this, i, 420, ['ringAnim']).setOrigin(0.5, 0.5).setScale(3).setDepth(10);
        this.aroGroup.add(aro); 
        }
    }


    backToMenu(){
        this.scene.start("start");
    }

}
