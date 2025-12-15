export default class Ball extends Phaser.GameObjects.Sprite {

    constructor(scene, x, y, key) {
        //llamada al constructor del super
        super(scene, x, y, key) // hay que cargar la imagen con su id
        this.key = key;

        this.speed = 100;

        this.onPlayer = false;
        this.player = undefined;

        this.moving = false;
        //añadirlo a la escena
        this.scene.add.existing(this);
        //añadirle fisicas
        this.scene.physics.add.existing(this);

        //ajustar el tamaño del colider
        this.body.setSize(16, 16);
        this.body.setOffset(0, 0);

        this.body.setAllowGravity(false);
        this.body.setImmovable(false);

        this.body.setBounce(1,1)

        this.body.setCircle(8);

        
    }

    preUpdate(t, dt) {
        
        super.preUpdate(t, dt);

        if(this.onPlayer){
            this.copyPosition(this.player)
            this.y += 23;
            this.x += 15;
        }

    }

    shoot(dir){
        this.body.setVelocityY(this.speed * dir);
        this.onPlayer = false;
        this.moving = true;
    }

    taken(player){
        this.onPlayer = true;
        this.player = player;
    }

    onZone(){
        this.body.stop();
        this.moving = false;
    }


}