    export default class Meteor extends Phaser.GameObjects.Sprite {

        constructor(scene, x, y, key) {
            //llamada al constructor del super
            super(scene, x, y, key) // hay que cargar la imagen con su id
            this.key = key;

            this.fallSpeed = 20;

            this.destroyed = false;

            //añadirlo a la escena
            this.scene.add.existing(this);
            //añadirle fisicas
            this.scene.physics.add.existing(this);

            //ajustar el tamaño del colider
            this.body.setSize(16, 14, false);

            this.play(this.key[0], true);
            
            this.on(Phaser.Animations.Events.ANIMATION_COMPLETE_KEY + this.key[1], function () {
                console.log("destroyed");
                this.destroyed = true;
            }, this);

            this.explosionSound = scene.sound.add('explosion',{volume: 0.5});
        }

        preUpdate(t, dt) {
            
            super.preUpdate(t, dt);

            this.body.setVelocityY(this.fallSpeed * dt);

            if(this.destroyed == true){
                this.destroy();
            }

        }

        contact(){
            this.play(this.key[1], true);
            this.explosionSound.play();

        }



    }