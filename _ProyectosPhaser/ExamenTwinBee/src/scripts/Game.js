import Boot from './Boot.js'
import Start from './Start.js'
import MainLevel from './Scene.js'




var config = {
    type: Phaser.AUTO,
    parent: 'juego',
    width: 656,
    height: 376,
    pixelArt: true,
    scale: {
        autoCenter: Phaser.Scale.CENTER_HORIZONTALLY,
        mode: Phaser.Scale.FIT,
        width: 256,
        height: 256,
        zoom: 1

    },
    scene: [Boot, Start, MainLevel],
    physics: {
        default: 'arcade',
        arcade: {
            //gravity: { y: 200 }, 
            debug: true
        },
        checkCollision: {
            up: true,
            down: true,
            left: true,
            right: true
        }
    },
    title: "PVLI Extraordinaria 22/23",
    version: "1.0.0",
    transparent: false
};

new Phaser.Game(config);
