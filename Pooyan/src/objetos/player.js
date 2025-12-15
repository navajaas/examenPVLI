
export default class player extends Phaser.Physics.Arcade.Sprite{
    constructor(scene, x, y) {
    super(scene, x, y, 'player');

    // añadir a escena y físicas
    scene.add.existing(this);
    scene.physics.add.existing(this);
    
    this.scene = scene;

    // configuración
    this.speed = 200;
    this.alive = true;

    // disparo
    this.canShoot = true;
    this.hasPowerUp = false;

    // límites verticales (según enunciado)
    this.minY = 50;
    this.maxY = 180;
    this.body.allowGravity = false;
    // inputs
    this.cursors = scene.input.keyboard.createCursorKeys();
    this.shootKey = scene.input.keyboard.addKey(
      Phaser.Input.Keyboard.KeyCodes.Z
    );

  }
  update(){
    if (!this.alive) return;

    if (this.cursors.up.isDown) {
      this.setVelocityY(-this.speed);
    } else if (this.cursors.down.isDown) {
      this.setVelocityY(this.speed);
    } else {
      this.setVelocityY(0);
    }

    // limitar movimiento vertical
    this.y = Phaser.Math.Clamp(this.y, this.minY, this.maxY);

    // disparo
    if (
      Phaser.Input.Keyboard.JustDown(this.shootKey) &&
      this.canShoot
    ) {
      this.shoot();
    }
  }
 
    shoot() {
    this.canShoot = false;

    if (this.hasPowerUp) {
      this.shootMeat();
    } else {
      this.shootArrow();
    }

    // cooldown 1 segundo
    this.scene.time.delayedCall(1000, () => {
      this.canShoot = true;
    });
  }
    shootArrow() {
    const arrow = this.scene.projectiles.create(
      this.x + 30,
      this.y,
      'arrow'
    );

    arrow.body.allowGravity = false;
    arrow.setVelocityX(-400);
  }
  shootMeat() {
    const meat = this.scene.projectiles.create(
      this.x + 30,
      this.y,
      'meat'
    );

    meat.body.allowGravity = true;
    meat.setVelocity(300, -250);
    meat.body.setGravityY(500);
  }
   activatePowerUp() {
    this.hasPowerUp = true;
  }
  die() {
    if (!this.alive) return;

    this.alive = false;

    // cambiar sprite
    this.setTexture('dead');

    // activar gravedad para que caiga
    this.body.allowGravity = true;
    this.setVelocity(0, 300);
  }
   
}
