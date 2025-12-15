export default class Background extends Phaser.GameObjects.Sprite {

    constructor(scene, x, y, key) {
        //llamada al constructor del super
        super(scene, x, y, key) // hay que cargar la imagen con su id
        this.key = key;

        this.movementSpeed = 15;

        //añadirlo a la escena
        this.scene.add.existing(this);
        //añadirle fisicas
        this.scene.physics.add.existing(this);

        this.body.setAllowGravity(false);

        this.body.setVelocityY(this.movementSpeed);
        
    }

    preUpdate(t, dt) {
        
        super.preUpdate(t, dt);
        if(this.y >= 1536){
            this.scene.win();
            this.body.setVelocityY(0);
        }
        
    }

}