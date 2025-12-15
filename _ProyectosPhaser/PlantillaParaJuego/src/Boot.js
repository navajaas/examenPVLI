
export default class Boot extends Phaser.Scene {


    constructor() {

        super({ key: "boot" });

    }

    preload() {

        this.load.image('key', 'assets/');

        this.load.spritesheet('key', 'assets/', { frameWidth: 0, frameHeight: 0 });


        this.load.tilemapTiledJSON('tilemap', 'assets/tiled/tilemap.json');
        this.load.image('tilemapIMG', 'assets/tiled/art/tilemap.png');


        this.load.audio('key','assets/sounds/');


        this.load.on('complete', () => {
            console.log('Load Completed');
            this.scene.run('start');
            this.scene.sleep('boot');
        });

        
    }
}