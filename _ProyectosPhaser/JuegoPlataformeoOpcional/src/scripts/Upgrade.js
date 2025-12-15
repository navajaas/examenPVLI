export default class Upgrade extends Phaser.GameObjects.Sprite {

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

        this.die = false;

        //añadirlo a la escena
        this.scene.add.existing(this);
        //añadirle fisicas
        this.scene.physics.add.existing(this);

        //ajustar el tamaño del colider
        this.body.setSize(20, 40, false);

        this.setScale(15,15);

        this.body.setAllowGravity(false);

        this.on(Phaser.Animations.Events.ANIMATION_COMPLETE_KEY + this.key[1], function () {
            console.log("destroyed");
            this.destroy();
        }, this);
        
    }

    preUpdate(t, dt) {
        //para que reproduzca la animación hay que llamar al update del padre
        super.preUpdate(t, dt);
        if(!this.die){
            this.play(this.key[0], true);
        }
    }

}