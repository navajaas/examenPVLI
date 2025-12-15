export default class Player extends Phaser.GameObjects.Sprite {


    constructor(scene, x, y, key) {
        super(scene, x, y, key);
        this.key = key;
        //propiedades del player
        this.speed = 50;
        this.jumpForce = 50;

        this.isDeath = false;

        //inputs
        this.leftKey = scene.input.keyboard.addKey('A');
        this.rightKey = scene.input.keyboard.addKey('D');
        this.jumpKey = scene.input.keyboard.addKey('W');


        //añadir a la escena con fisicas
        scene.add.existing(this);
        scene.physics.add.existing(this);

        // Ajustar collider
        this.body.setSize(16, 16);
        this.body.setOffset(0, 0);

    }

    //tick del motor
    preUpdate(t, dt) {

        //para que se vean las animaciones
        super.preUpdate(t, dt);

        if (!this.isDeath) {
            this.movePlayer();
        }

        this.setAnim();

    }

    // Movimiento Player
    movePlayer() {

        if (this.leftKey.isDown) {
            this.body.setVelocityX(-1 * this.speed);
            this.setFlip(true, false);
        }
        else if (this.rightKey.isDown) {
            this.body.setVelocityX(1 * this.speed);
            this.setFlip(false, false);
        }
        else {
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
        //this.body.stop();
    }


    //si el jugador gana
    win() {
        

    }

}