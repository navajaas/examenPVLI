export default class Spaceship extends Phaser.GameObjects.Sprite {

    constructor(scene, x, y, key, combustibleObjetivo) {
        //llamada al constructor del super
        super(scene, x, y, key) // hay que cargar la imagen con su id
        this.key = key;



        this.combustibleObjetivo = combustibleObjetivo;

        this.combustibleActual = 0;

        //añadirlo a la escena
        this.scene.add.existing(this);
        //añadirle fisicas
        this.scene.physics.add.existing(this);

        //ajustar el tamaño del colider
        this.body.setSize(19, 48, false);

        this.dropSound = scene.sound.add('drop',{volume: 0.5});
        this.winSound = scene.sound.add('win',{volume: 0.5});
        
    }

    preUpdate(t, dt) {
        
        super.preUpdate(t, dt);

        if(this.combustibleActual >= this.combustibleObjetivo){
            this.body.setVelocityY(-1 * 10 * dt);
        }

        if(this.y < -50){
            this.scene.backToStart(this.scene);
        }

    }

    addFuel(){
        this.combustibleActual++;
        this.dropSound.play();
        if(this.combustibleActual == this.combustibleObjetivo){
            this.winSound.play();
        }

        this.scene.updateSpaceshipInfo(this.combustibleActual);
    }



}