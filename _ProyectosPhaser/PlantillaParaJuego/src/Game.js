import Boot from './Boot.js'
import Start from './Start.js'
import MainLevel from './Scene.js'
import GameOver from './GameOver.js'


window.onload = () => {

    var config = {
        type: Phaser.AUTO,
        scale: {
            width: 1920,
            height: 1080,
            autoCenter: Phaser.Scale.Center.CENTER_HORIZONTALY,

        },
        pixelArt: true,
        scene: [Boot, Start, MainLevel, GameOver],
        physics: {
            default: 'arcade',
            arcade: {
                gravity: { y: 100 },
                debug: true
            },
            checkCollision: {
                up: true,
                down: false,
                left: false,
                right: false
            }
        }
    };

    new Phaser.Game(config);
};
