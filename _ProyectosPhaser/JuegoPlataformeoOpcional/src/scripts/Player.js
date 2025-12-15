export default class Player extends Phaser.GameObjects.Sprite {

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

        //ajustar el tamaño del colider
        this.body.setSize(100, 200, false);
        //ajustar el offset del colider
        this.body.setOffset(200, 170);

        this.canDash = false;
        this.dashInput = false;
        this.dashCD = 200;
        this.dashTime = 30;
        

    }

    //métodos

    preUpdate(t, dt) {
        //para que reproduzca la animación hay que llamar al update del padre
        super.preUpdate(t, dt);

        this.Move();
        
        this.SetAnim();


    }

    /** @description Mueve el personaje y reproduce su animación de movimient se debe ajustar la dirección y la velicidad de forma externa*/
    Move(){
        
        
        // Rotacion
        this.flipX = this.body.velocity.x < 0 || this.body.velocity.x == 0 && this.flipX;

        if(this.body.velocity.y > 0) this.body.setMaxVelocityY(900);
        else this.body.setMaxVelocityY(10000);


        if(this.canDash){

            if((this.dashInput && this.dashCD < 0) || this.dashTime < 30){
                if(this.body.velocity.x < 0){
                    this.body.velocity.x = -5000;
                }
                if(this.body.velocity.x > 0){
                    this.body.velocity.x = 5000;   
                }
                this.dashTime--;
                if(this.dashTime < 0){
                    this.dashTime = 30;
                    this.dashCD = 200
                }
            }
            else{
                this.dashCD--;
            }
        }
       
    }

    SetAnim(){
        if(Math.abs(this.body.velocity.x) > 1000){
            this.play(this.key[3], true);
        }
        else{
                if(this.body.velocity.x == 0){
                    this.play(this.key[0], true);
                }
                else{
                    this.play(this.key[1], true);
                }
                if(!this.body.onFloor()){
                    this.play(this.key[2], true);
                }
        }
       
        
        
    
    }

    
}