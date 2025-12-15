export default class Personaje extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y){
        super(scene, x, y, 'personaje');
        this.scene.add.existing(this);
        this.scene.physics.add.existing(this);
        this.body.setSize(70,75);
        this.body.setOffset(5, 14);
        this.speed = 600;

        this.setScale(1.5);
        this.jump = this.scene.input.keyboard.addKey("SPACE");

        this.body.setGravity(0, 800);
        
        this.createAnimations();  
    }

    createAnimations(){
        this.anims.create({
            key: 'jump',
            frames: this.anims.generateFrameNumbers('personaje', {start: 3, end: 6 }),
            frameRate: 5,
            repeat: 0
        }),
        this.anims.create({
            key: 'idle',
            frames: this.anims.generateFrameNumbers('personaje', {start: 0, end: 2}),
            frameRate: 5,
            repeat: -1
        })
    }

    preUpdate(tiempo, tiempoFrames){
        super.preUpdate(tiempo, tiempoFrames);

        if(this.body.blocked.down){
           
            this.anims.play('idle', true);
        }

        if(this.jump.isDown && this.body.blocked.down){
            this.anims.play('jump', true);
            this.body.setVelocityY(-this.speed);
            this.body.setVelocityX(0);
        }
    }
}