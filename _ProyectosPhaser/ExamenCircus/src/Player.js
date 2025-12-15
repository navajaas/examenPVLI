export default class Player extends Phaser.GameObjects.Sprite {


    constructor(scene, x, y, key) {
        super(scene, x, y, key);
        this.key = key;
        //propiedades del player
        this.speed = 200;
        this.jumpForce = 400;

        this.isDeath = false;

        //inputs
        this.leftKey = scene.input.keyboard.addKey('left');
        this.rightKey = scene.input.keyboard.addKey('right');
        this.jumpKey = scene.input.keyboard.addKey('up');


        //añadir a la escena con fisicas
        scene.add.existing(this);
        scene.physics.add.existing(this);

        // Ajustar collider
        this.body.setSize(32, 16);
        this.body.setOffset(3, 0);

        this.dieSound = scene.sound.add('failure', { volume: 0.5 });   // En el constructor
        this.winSound = scene.sound.add('final', { volume: 0.5 });   // En el constructor


    }

    //tick del motor
    preUpdate(t, dt) {

        //para que se vean las animaciones
        super.preUpdate(t, dt);

        if (!this.isDeath) {
            this.movePlayer();
            this.setAnim();
        }

        

    }

    // Movimiento Player
    movePlayer() {

        if (this.body.onFloor() && this.leftKey.isDown && this.x > 0) {
            this.body.setVelocityX(-1 * this.speed);
            this.setFlip(true, false);
        }
        else if (this.body.onFloor() && this.rightKey.isDown) {
            this.body.setVelocityX(1 * this.speed);
            this.setFlip(false, false);
        }
        else if (this.body.onFloor()) {
            this.body.setVelocityX(0);
        }

        if (this.body.onFloor() && this.jumpKey.isDown) {
            this.body.setVelocityY(-1 * this.jumpForce);
        }

    }


    // Animaciones Player
    setAnim() {

        if (this.body.velocity.x == 0) {
            this.play(this.key[0], true);   // Idle
        }
        else {
            this.play(this.key[1], true);   // Walk
        }
        if (!this.body.onFloor()) {
            this.play(this.key[2], true);   // Jump
        }
    }

    //si el jugador muere
    die() {
        this.isDeath = true;
        this.play(this.key[3], true);
        this.scene.playSound.stop();
        this.dieSound.play();
        this.body.stop();
        this.body.setAllowGravity(false);
        this.scene.time.delayedCall(4000, this.scene.backToMenu, [], this.scene);
    }



    //si el jugador gana
    win() {
        this.isDeath = true;
        this.play(this.key[0], true);
        this.scene.playSound.stop();
        this.winSound.play();
        this.body.stop();
        this.scene.time.delayedCall(3500, this.scene.backToMenu, [], this.scene);

    }

}