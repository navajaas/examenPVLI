export default class ZonaBalones extends Phaser.GameObjects.Sprite {

    constructor(scene, x, y, key) {
        //llamada al constructor del super
        super(scene, x, y, key) // hay que cargar la imagen con su id
        this.key = key;
        this.setOrigin(0, 0);
        //añadirlo a la escena
        this.scene.add.existing(this);
        //añadirle fisicas
        this.scene.physics.add.existing(this);

        //ajustar el tamaño del colider
        this.body.setSize(236, 4);
        this.body.setOffset(0, 0);

        this.body.setAllowGravity(false);
        this.body.setImmovable(true);

        
    }

    preUpdate(t, dt) {
        
        super.preUpdate(t, dt);

    }

}