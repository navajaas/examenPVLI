export default class Obstaculo extends Phaser.Physics.Arcade.Sprite{
    constructor(scene, x, y, scale, speed){
        super(scene, x, y, 'obstaculo');

        this.scene.add.existing(this);
        this.scene.physics.add.existing(this);
        this.speed = speed;

        this.setScale(scale);
        this.body.setSize(580, 350);
        this.body.setOffset(240, 75);
    }

    preUpdate(tiempo, tiempoFrames){
        this.body.setVelocityX(-this.speed);
    }
}