export default class Fuel extends Phaser.GameObjects.Sprite {

    constructor(scene, x, y, key) {
        //llamada al constructor del super
        super(scene, x, y, key) // hay que cargar la imagen con su id
        this.key = key;

        this.player = undefined;

        //añadirlo a la escena
        this.scene.add.existing(this);
        //añadirle fisicas
        this.scene.physics.add.existing(this);

        //ajustar el tamaño del colider
        this.body.setSize(19, 11, false);

        this.body.setAllowGravity(true);

        this.pickSound = scene.sound.add('pick',{volume: 0.5});
        
    }

    preUpdate(t, dt) {
        
        super.preUpdate(t, dt);

        if(this.player != undefined)
            //this.setX(this.player.x);
            //this.setY(this.player.y);
            this.copyPosition(this.player)

    }

    pickedUp(player){
        if(this.player == undefined){
            this.player = player;
            this.body.setAllowGravity(false);
            this.pickSound.play();
        }
       
    }

    dropped(){
        this.scene.spawnFuel();
        this.destroy();  
    }



}