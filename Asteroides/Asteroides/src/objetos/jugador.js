import Asteroide from '../objetos/asteroides.js';

export default class Jugador extends Phaser.GameObjects.Sprite {
    constructor(scene, x, y) {
        super(scene, x, y, 'jugador');
        scene.add.existing(this);
        scene.physics.add.existing(this);
        this.setScale(0.5);
        this.angularVelocity = 200; 
    }

    disparar(asteroides) {
        const x = this.x; // Posición actual del jugador
        const y = this.y; // Justo encima del jugador
        const radianes = Phaser.Math.DegToRad(this.angle-90); // Convertir ángulo a radianes
        const velocidad = 300; // Velocidad del asteroide
        const dx = Math.cos(radianes) * velocidad;
        const dy = Math.sin(radianes) * velocidad;

        // Crear nuevo asteroide
        const asteroide = new Asteroide(this.scene, x, y, this.angle);
        this.scene.add.existing(asteroide);
        this.scene.physics.add.existing(asteroide);

        asteroides.add(asteroide);
        asteroide.body.setVelocity(dx, dy); // Establecer dirección
    }
}