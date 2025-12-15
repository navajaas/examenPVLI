
// Añadir texto
this.textito = this.add.text(960, 540, 'Cargando recursos...', { fontSize: 100, fill: 'white' }).setOrigin(0.5, 0.5);

//Añadir imagen
this.imagen = this.add.image(960, 540, 'key').setScale(1).setOrigin(0.5, 0.5);

this.sys.game.canvas.height
this.sys.game.canvas.width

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


// Timer
var timer = this.time.addEvent({
    delay: 1000,        // ms
    callback: nombredelafuncion,
    args:[],
    callbackScope: this,
    loop: true
});


// Delay
this.timedEvent = this.scene.time.delayedCall(1000, nombredelafuncion, [], this);   // (ms, callback, args, callbackScope)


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


//Trabajar con audio
this.load.audio('key', 'src/sounds/');                   // En la BootScene
this.sonidito = scene.sound.add('key', { volume: 0.5 });   // En el constructor
this.sonidito.play()                                    // Para reproducirlo


//Trabajar con grupos
this.grupito = this.add.group();        // Crear grupo
this.grupito.add(objeto);               // Añadir objeto al grupo