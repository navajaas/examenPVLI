import Enemy from './Enemy.js'

export default class BouncyEnemy extends Enemy
{
    /*
    *Las variable con barra baja son las de la clase, si barra baja son las variables de la sobrecarga
    *AtkCD es el CoolDown entre ataques
    */

    /**
 * Constructor del enemigo
 * @param {Scene} scene escena a la que pertenecen los enemigos
 * @param {number} x coordenada x del sprite
 * @param {number} y coordenada y del sprite
 * @param {string} key clave de la imagen 
 * @param {number} enemyConfig Objeto que guarda la informacion del enemy{life, velocity, damage,minCooldown,maxCooldown}
 * */
    constructor(scene, x, y, key, pool)
    {
        //constructor del padre
        super(scene, x ,y, key);

        this.body.setSize(300, 200, false);
        this.body.setOffset(120, 30, false);

        this.jumpTimer = 100;
    }

    preUpdate(t, dt) {
        //para que reproduzca la animación hay que llamar al update del padre
        super.preUpdate(t, dt);
        
        this.move();
    }

    move(){
        if(!this.body.onFloor())
        {
            this.body.setVelocityX(-500);
        }
        else{

            this.body.setVelocityX(0);
            this.jumpTimer--;
            if(this.jumpTimer <= 0){
                this.body.setVelocityY(-2000);
                this.jumpTimer = 100;
            }
        }

        if(this.body.velocity.y > 0) this.body.setMaxVelocityY(900);
        else this.body.setMaxVelocityY(10000);
        

    }

}