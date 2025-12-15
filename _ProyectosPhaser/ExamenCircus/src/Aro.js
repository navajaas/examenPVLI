export default class Aro extends Phaser.GameObjects.Sprite {

    constructor(scene, x, y, key) {
        //llamada al constructor del super
        super(scene, x, y, key) // hay que cargar la imagen con su id
        this.key = key;

        this.speed = 100;

        //añadirlo a la escena
        this.scene.add.existing(this);
        //añadirle fisicas
        this.scene.physics.add.existing(this);

        //ajustar el tamaño del colider
        this.body.setSize(10, 10);
        this.body.setOffset(8, 70);

        this.body.setAllowGravity(false);
        this.body.setImmovable(false);

        this.play(this.key[0], true);
        
    }

    preUpdate(t, dt) {
        
        super.preUpdate(t, dt);

        this.body.setVelocityX(-1 * this.speed);

    }




}