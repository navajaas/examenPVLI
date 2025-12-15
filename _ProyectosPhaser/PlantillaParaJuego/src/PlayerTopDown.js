export default class Player extends Phaser.GameObjects.Sprite {


    constructor(scene, x, y, key) {
        super(scene, x, y, key);
        this.key = key;
        //propiedades del player
        this.speed = 50;

        this.isDeath = false;

        this.moveVector = new Phaser.Math.Vector2(0, 0);

        //inputs
        this.leftKey = scene.input.keyboard.addKey('A');
        this.rightKey = scene.input.keyboard.addKey('D');
        this.upKey = scene.input.keyboard.addKey('W');
        this.downKey = scene.input.keyboard.addKey('S');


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

        this.moveVector.set(0, 0);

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


    // Animaciones Player
    setAnim() {

        if (this.body.velocity.x == 0) {
            this.play(this.key[0], true);   // Idle
        }
        else {
            this.play(this.key[1], true);   // Walk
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