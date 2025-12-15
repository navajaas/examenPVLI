export default class Player extends Phaser.GameObjects.Sprite {


    constructor(scene, x, y, key, playerN) {
        super(scene, x, y, key);
        this.playerN = playerN;
        this.key = key;
        this.setOrigin(0.5,0);
        //propiedades del player
        this.speed = 80;

        this.ballToThrow = undefined;
        this.canThrowBall = false;


        this.ballToTake = undefined;
        this.canTakeBall = false;

        this.isHit = false;

        this.moveDir;

        //inputs
        if(playerN == 1){
            this.leftKey = scene.input.keyboard.addKey('A');
            this.rightKey = scene.input.keyboard.addKey('D');
            this.shootKey = scene.input.keyboard.addKey('space');
        }
        else{
            this.leftKey = scene.input.keyboard.addKey('left');
            this.rightKey = scene.input.keyboard.addKey('right');
            this.shootKey = scene.input.keyboard.addKey('down');
        }
        

        //añadir a la escena con fisicas
        scene.add.existing(this);
        scene.physics.add.existing(this);

        // Ajustar collider
        this.body.setSize(32, 32);
        if(playerN == 1){
            this.body.setOffset(5, 4);
        }

        this.shootKey.on('down', this.interact, this);

        this.on(Phaser.Animations.Events.ANIMATION_COMPLETE_KEY + this.key[2], function () {
            this.isHit = false
        }, this);

        
        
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

        this.moveDir = 0;

        if (this.leftKey.isDown) {
            this.moveDir = -1;
        }
        else if (this.rightKey.isDown) {
            this.moveDir = 1;
        }

        this.body.setVelocityX(this.moveDir * this.speed);

    }

    interact(){

        if(this.canThrowBall){
            if(this.playerN == 1){
                this.ballToThrow.shoot(-1);
            }
            else{
                this.ballToThrow.shoot(1);
            }
           
            this.canThrowBall = false;
        }
        else if(!this.canThrowBall && this.canTakeBall){
            
            this.ballToThrow = this.ballToTake;
            this.canThrowBall = true;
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