export default class Jarron extends Phaser.GameObjects.Sprite {

    constructor(scene, x, y, key) {
        //llamada al constructor del super
        super(scene, x, y, key) // hay que cargar la imagen con su id
        this.key = key;

        //añadirlo a la escena
        this.scene.add.existing(this);
        //añadirle fisicas
        this.scene.physics.add.existing(this);

        //ajustar el tamaño del colider
        this.body.setSize(20, 25);
        this.body.setOffset(2, 5);

        this.body.setAllowGravity(false);
        this.body.setImmovable(true);

        this.play(this.key[0], true);
        
    }

    preUpdate(t, dt) {
        
        super.preUpdate(t, dt);

    }


    die(){
        this.destroy();  
    }


}