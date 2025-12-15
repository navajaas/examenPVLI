
// Tween
let tween = this.tweens.add({
    targets: [this.unObjeto],
    y: 2600,                        // Posicion que se quiere alcanzar (origen en la posicion original del objeto)
    duration: 1000,
    ease: 'Sine.easeInOut',
    yoyo: true,
    repeat: -1,
    delay: 10
});


// Boton
this.returnButton = this.add.text(960, 800, 'VOLVER A EMPEZAR', { fontSize: 50, fill: 'white' });
this.returnButton.setOrigin(0.5, 0.5);
this.returnButton.setInteractive();

this.returnButton.on('pointerdown', () => { this.scene.start("level"); });
this.returnButton.on('pointerout', () => { this.returnButton.setScale(1, 1); })
this.returnButton.on('pointerover', () => { this.returnButton.setScale(1.1, 1.1); })


// Evento animacion completada
this.on(Phaser.Animations.Events.ANIMATION_COMPLETE_KEY + this.key[0], function () {
    console.log("destroyed");
    this.destroy();
}, this);


// Resetear una escena
this.input.once('pointerdown', function (event) {
    this.scene.restart();
}, this);


// Rebotes en paredes
setBounds(x, y, width, height, [checkLeft], [checkRight], [checkUp], [checkDown])