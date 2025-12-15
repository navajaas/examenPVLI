export default class Bullet extends Phaser.GameObjects.Sprite {

    constructor(scene, x, y, key) {
        //llamada al constructor del super
        super(scene, x, y, key) // hay que cargar la imagen con su id
        this.key = key;

        this.bulletSpeed = 300;

        //añadirlo a la escena
        this.scene.add.existing(this);
        //añadirle fisicas
        this.scene.physics.add.existing(this);

        //ajustar el tamaño del colider
        this.body.setSize(7, 7);
        this.body.setOffset(0, 0);

        this.body.setVelocityY(-1 * this.bulletSpeed)

        
    }

    preUpdate(t, dt) {
        
        super.preUpdate(t, dt);

        if(this.y < 0) this.die();
    }


    die(){
        this.destroy();
    }


}