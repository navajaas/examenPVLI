// Archivo JavaScript donde puedes inicializar el canvas
import Scene from "./scene.js";
import Menu from "./menu.js";
import Derrota from "./derrota.js";
let z = 1; let x = 3 / z;

const config ={
  title: 'Infinite Scroll',
  type :Phaser.CANVAS,
  canvas: document.getElementById("juego"),
  scale: {
    width: 1024,
    height: 384
  },

  scene: [Menu, Scene, Derrota],
  physics: { 
    default: 'arcade', 
    arcade: { 
        gravity: { y: 200 }, 
        debug: false,
    },
    checkCollision: {
        up: true,
        down: true,
        left: true,
        right: true
    }
  },
};

new Phaser.Game(config);
