import MainLevel from './Scene.js'
import GameOver from './GameOver.js'
var config = {
    type : Phaser.AUTO,
    parent: "juego",
    scale : {
        mode: Phaser.Scale.FIT,
        width: 1920,
        height: 1080,
        autoCenter: Phaser.Scale.CENTER_HORIZONTALY,

    },
    pixelArt: true,
    scene : [MainLevel, GameOver],
    physics: {
        default: 'arcade', // elegir motor
        arcade: { // propiedades del motor
            gravity: { y: 3000 },
            debug: true // true para ver info
        }
    },
    canvas: document.getElementById("game")
}
    var game = new Phaser.Game(config)
