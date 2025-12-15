export default class Portal extends Phaser.GameObjects.Sprite {

    /**
     * Consturctor del player
     * @param {Phaser.Scene} scene escena a que pertenece
     * @param {number} x posicion x
     * @param {number} y posicion y
     * @param {string} key clave de la imagen
     * */
    constructor(scene, x, y, key) {
        //llamada al constructor del super
        super(scene, x, y, key) // hay que cargar la imagen con su id
        this.key = key;

        //añadirlo a la escena
        this.scene.add.existing(this);
        //añadirle fisicas
        this.scene.physics.add.existing(this);

        this.body.setAllowGravity(false);

        //ajustar el tamaño del colider
        this.body.setSize(100, 100, false);
        this.body.setOffset(150,150);

        this.setScale(2,2);

        this.setDepth(-3);

        

        
    }

    preUpdate(t, dt) {
        //para que reproduzca la animación hay que llamar al update del padre
        super.preUpdate(t, dt);
    }

}