export default class PowerUp extends Phaser.GameObjects.Sprite {

    constructor(scene, x, y, key) {
        //llamada al constructor del super
        super(scene, x, y, key) // hay que cargar la imagen con su id
        this.key = key;

        this.movementSpeed = 15;

        //añadirlo a la escena
        this.scene.add.existing(this);
        //añadirle fisicas
        this.scene.physics.add.existing(this);

        //ajustar el tamaño del colider
        this.body.setSize(16, 16);
        this.body.setOffset(0, 0);

        this.body.setAllowGravity(true);

        this.body.setVelocityY(this.movementSpeed);

        this.luckySound = scene.sound.add('lucky', { volume: 0.5 }); 

        
    }

    preUpdate(t, dt) {
        
        super.preUpdate(t, dt);

    }


    die(){
        this.luckySound.play();
        this.destroy();

    }


}