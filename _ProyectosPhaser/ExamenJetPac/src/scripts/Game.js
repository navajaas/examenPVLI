import Boot from './Boot.js'
import Start from './Start.js'
import Level from './Level.js'
import GameOver from './GameOver.js'

window.onload = ()=>{

    const config = {
        type: Phaser.AUTO,
        scale: {
            width: 256,
            height: 192,
            zoom: 3,
            autoCenter: Phaser.Scale.Center.CENTER_HORIZONTALLY
        },
        pixelArt: true,
        scene: [Boot, Start, Level, GameOver ],
        physics: {
            default: 'arcade', // elegir motor
            arcade: { // propiedades del motor
                gravity: { y: 100 },
                debug: false     // true para ver info
            }
        }
    };

    new Phaser.Game(config);
};