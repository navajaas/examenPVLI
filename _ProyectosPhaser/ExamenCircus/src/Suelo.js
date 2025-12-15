export default class Suelo extends Phaser.GameObjects.Sprite {

    constructor(scene, x, y, key) {
        //llamada al constructor del super
        super(scene, x, y, key) // hay que cargar la imagen con su id
        this.key = key;

        //añadirlo a la escena
        this.scene.add.existing(this);
        //añadirle fisicas
        this.scene.physics.add.existing(this);

        //ajustar el tamaño del colider
        this.body.setSize(2000000, 20);
        this.body.setOffset(0, -120);

        this.body.setAllowGravity(false);
        this.body.setImmovable(true);

        
    }

    preUpdate(t, dt) {
        
        super.preUpdate(t, dt);

    }


}