export default class Enemy extends Phaser.GameObjects.Sprite {

    constructor(scene, x, y, key) {
        //llamada al constructor del super
        super(scene, x, y, key) // hay que cargar la imagen con su id
        this.key = key;

        this.speed = 50;

        //añadirlo a la escena
        this.scene.add.existing(this);
        //añadirle fisicas
        this.scene.physics.add.existing(this);

        //ajustar el tamaño del colider
        this.body.setSize(16, 16);
        this.body.setOffset(0, 0);

        this.body.setVelocityY(this.speed)

        this.play(this.key[0], true);

        this.explosionSound = scene.sound.add('explosion', { volume: 0.5 });

        // Tween
        this.tween = this.scene.tweens.add({
            targets: [this],
            x: this.x + 50,                        // Posicion que se quiere alcanzar (origen en la posicion original del objeto)
            duration: 2000,
            ease: 'Sine.easeInOut',
            yoyo: true,
            repeat: -1,
            delay: 10
        });

        this.on(Phaser.Animations.Events.ANIMATION_COMPLETE_KEY + this.key[1], function () {
            console.log("destroyed");
            this.destroy();
        }, this);

    }

    preUpdate(t, dt) {

        super.preUpdate(t, dt);

        if (this.y > 300) this.destroy();
    }


    die() {
        this.explosionSound.play();
        this.play(this.key[1], true);
        this.body.stop();
        this.tween.stop();   
    }


}