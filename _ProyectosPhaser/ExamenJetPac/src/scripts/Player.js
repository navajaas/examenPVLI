export default class Player extends Phaser.GameObjects.Sprite {


    constructor(scene, x, y, key) {
        super(scene, x, y, key);
        this.key = key;

        //propiedades del player
        this.speed = 10;
        this.jumpForce = 10;

        this.isDeath = false;

        //inputs
        this.leftKey = scene.input.keyboard.addKey('A');
        this.rightKey = scene.input.keyboard.addKey('D');
        this.jumpKey = scene.input.keyboard.addKey('W');


        //añadir a la escena con fisicas
        this.scene.add.existing(this);
        this.scene.physics.add.existing(this);

        // Ajustar collider
        this.body.setSize(10, 20, false);
        this.body.setOffset(4, 3, false);

        this.loseSound = scene.sound.add('lose',{volume: 0.5});

    }

    //tick del motor
    preUpdate(t, dt) {
        
        //para que se vean las animaciones
        super.preUpdate(t, dt);

        if(!this.isDeath){
            this.movePlayer(dt);
        }
        

       

        this.setAnim();

    }

    // Movimiento Player
    movePlayer(dt) {

        if (this.leftKey.isDown) {
            this.body.setVelocityX(-1 * this.speed * dt);
            this.setFlip(true, false);
        }
        else if (this.rightKey.isDown) {
            this.body.setVelocityX(1 * this.speed * dt);
            this.setFlip(false, false);
        }
        else {
            this.body.setVelocityX(0);
        }

        if (this.jumpKey.isDown) {
            this.body.setVelocityY(-1 * this.jumpForce * dt);
        }


        if(this.x > 256){
            this.setX(0);
        }

        if(this.x < 0){
            this.setX(256);
        }

    }

    // Animaciones Player
    setAnim(){

        if(this.body.velocity.x == 0){
            this.play(this.key[0], true);   // Idle
        }
        else{
            this.play(this.key[1], true);   // Walk
        }
        if(!this.body.onFloor()){
            this.play(this.key[2], true);   // Jump
        }
    }

    //si el jugador muere
    die() {
        this.isDeath = true;
        this.body.setAllowGravity(false);
        this.body.stop();
        this.loseSound.play();
        this.timedEvent = this.scene.time.delayedCall(1000, this.scene.backToStart, [this.scene], this);
    }




    //si el jugador gana
    win() {
        

    }

}