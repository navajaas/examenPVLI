import Bullet from './Bullet.js'

export default class Player extends Phaser.GameObjects.Sprite {


    constructor(scene, x, y, key, playerN) {
        super(scene, x, y, key);
        this.key = key;

        //propiedades del player
        this.speed = 50;

        this.shootRate = 1000;
        this.shootCooldown = this.shootRate;
        this.canShoot = true;

        this.isDeath = false;

        this.moveVector = new Phaser.Math.Vector2(0, 0);

        //inputs
        if (playerN == 1) {
            this.leftKey = scene.input.keyboard.addKey('A');
            this.rightKey = scene.input.keyboard.addKey('D');
            this.upKey = scene.input.keyboard.addKey('W');
            this.downKey = scene.input.keyboard.addKey('S');
        }

        //inputs
        if (playerN == 2) {
            this.leftKey = scene.input.keyboard.addKey('left');
            this.rightKey = scene.input.keyboard.addKey('right');
            this.upKey = scene.input.keyboard.addKey('up');
            this.downKey = scene.input.keyboard.addKey('down');
        }

        this.shootKey = scene.input.keyboard.addKey('space');


        //añadir a la escena con fisicas
        scene.add.existing(this);
        scene.physics.add.existing(this);

        // Ajustar collider
        this.body.setSize(16, 16);
        this.body.setOffset(0, 0);


        this.play(this.key[0], true);

        this.shootSound = scene.sound.add('shoot', { volume: 0.5 });
        this.loseSound = scene.sound.add('dead', { volume: 0.5 });

    }

    //tick del motor
    preUpdate(t, dt) {

        //para que se vean las animaciones
        super.preUpdate(t, dt);

        if (!this.isDeath) {
            this.movePlayer();
            
            this.shootSystem(dt);
        }



    }

    // Movimiento Player
    movePlayer() {

        this.moveVector.set(0,0);

        if (this.leftKey.isDown) {
            this.moveVector.x = -1;
        }
        else if (this.rightKey.isDown) {
            this.moveVector.x = 1;
        }

        if (this.upKey.isDown) {
            this.moveVector.y = -1;

        }
        else if (this.downKey.isDown) {
            this.moveVector.y = 1;

        }
        this.moveVector.normalize();

        this.body.setVelocity(this.moveVector.x * this.speed, this.moveVector.y * this.speed);

    }


    shootSystem(dt){

        if (this.shootKey.isDown && this.canShoot) {
            this.shoot();
        }
        if (!this.canShoot) {
            this.shootCooldown -= dt;
            if(this.shootCooldown <= 0){
                this.shootCooldown = 1000;
                this.canShoot = true;
            }
        }
    }

    shoot() {
        let bullet = new Bullet(this.scene, this.x, this.y, 'bullet');
        this.scene.bulletGroup.add(bullet);
        this.shootSound.play();
        this.canShoot = false;
    }

    resetShoot() {
        this.canShoot = true;
    }

    //si el jugador muere
    die() {
        this.isDeath = true;
        this.body.stop();
        this.loseSound.play();
        this.scene.lose();
    }


    //si el jugador gana
    win() {


    }

}