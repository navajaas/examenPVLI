import gameLevel from "./scenes/gameLevel.js";
import menuPrincipal from "./scenes/menuPrincipal.js";

let config = {
	type: Phaser.AUTO,
	width:  256,
	height: 240,
	pixelArt: true,
	scale: {
		autoCenter: Phaser.Scale.CENTER_HORIZONTALLY,
		mode: Phaser.Scale.FIT,
		min: {
            width: 256,
            height: 240
        },
		max: {
            width:  960, 
            height: 640  
        }
	},
	scene: [menuPrincipal,gameLevel],	
	physics: { 
		default: 'arcade', 
		arcade: { 
			gravity: { y: 40 }, 
			debug: true 
		} 
	}

};

new Phaser.Game(config);