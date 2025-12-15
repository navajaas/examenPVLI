import Enemy from './Enemy.js'

export default class EnemyWalker extends Enemy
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

        this.body.setSize(200, 150, false);
        this.body.setOffset(80, 0, false);
    }

    preUpdate(t, dt) {
        //para que reproduzca la animación hay que llamar al update del padre
        super.preUpdate(t, dt);
        
        this.move();
    }

    move(){
        this.body.setVelocityX(-500);
    }

}