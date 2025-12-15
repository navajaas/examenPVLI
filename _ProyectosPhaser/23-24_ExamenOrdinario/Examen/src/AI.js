export default class AI extends Phaser.GameObjects.Sprite {


    constructor(scene, x, y, key) {
        super(scene, x, y, key);
        this.key = key;
        this.setOrigin(0.5,0);
        //propiedades del player
        this.speed = 60;

        this.ballToThrow = undefined;
        this.canThrowBall = false;


        this.ballToTake = undefined;
        this.canTakeBall = false;

        this.isHit = false;

        this.moveDir = 1;
        
        //añadir a la escena con fisicas
        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.on(Phaser.Animations.Events.ANIMATION_COMPLETE_KEY + this.key[2], function () {
            this.isHit = false
        }, this);

        var timer = this.scene.time.addEvent({
            delay: 2000,        // ms
            callback: this.interact,
            args:[],
            callbackScope: this,
            loop: true
        });
        
    }

    //tick del motor
    preUpdate(t, dt) {

        //para que se vean las animaciones
        super.preUpdate(t, dt);

        if (!this.isHit) {
            this.movePlayer();
            this.setAnim();
        }

        

        this.canTakeBall = false;
        this.canTakeBall = false;

        
    }

    // Movimiento Player
    movePlayer() {

        if (this.x < 160) {
            this.moveDir = 1;
        }
        else if (this.x > 300) {
            this.moveDir = -1;
        }

        this.body.setVelocityX(this.moveDir * this.speed);

    }

    interact(){

 
        if(this.canThrowBall){
            console.log("a")
            this.ballToThrow.shoot(1);
            this.canThrowBall = false;
        }
        else if(!this.canThrowBall && this.canTakeBall){
            
            this.ballToThrow = this.ballToTake;
            this.canThrowBall = true;
            console.log("take");
            this.ballToTake.taken(this);
        }

    }

    onBall(ball){
        this.canTakeBall = true;
        this.ballToTake = ball;
    }

    hit(){
        this.play(this.key[2], true);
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


    //si el jugador gana
    win() {


    }

}