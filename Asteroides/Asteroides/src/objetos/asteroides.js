export default class Asteroide extends Phaser.GameObjects.Sprite {
    constructor(scene, x, y, angle) {
        super(scene, x, y, 'asteroide');
        scene.add.existing(this);
        scene.physics.add.existing(this);

        const radianes = Phaser.Math.DegToRad(angle);
        const velocidad = 300; // Velocidad del asteroide
        this.setScale(0.2);
        this.body.setCircle(this.width / 2);
        this.body.setVelocity(
            Math.cos(radianes) * velocidad,
            Math.sin(radianes) * velocidad
        );
    }
}