import GameScreen from './escenas/gameScreen.js';
import Menu from './escenas/menu.js';


let config = {
    type: Phaser.AUTO,
    parent: 'juego', 
    width:  768,
    height: 768,
    pixelArt: true,
	scale: {
		autoCenter: Phaser.Scale.CENTER_HORIZONTALLY, 
		
    },
    scene: [Menu, GameScreen], 
    physics: {  
        default: 'arcade', 
        arcade: { 
            //gravity: { y: 200 }, //Tenemos gravedad, podemos modificarla para aumentar su fuera o disminuirla
            debug: true // Aquí indicamos si queremos que Phaser pinte los cuerpos y fuerzas de los objetos con físicas
        },
        checkCollision: {
            up: true,
            down: true,
            left: true,
            right: true
        }
    },
    title: "23_10_24",
    version: "1.0.0"
};

new Phaser.Game(config); 