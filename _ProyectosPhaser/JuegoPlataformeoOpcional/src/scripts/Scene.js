import Player from './Player.js'
import Upgrade from './Upgrade.js'
import WalkerEnemy from './WalkerEnemy.js';
import BouncyEnemy from './BouncyEnemy.js';
import Portal from './Portal.js';

export default class MainScene extends Phaser.Scene {
    constructor() {
        super({ key: "level" })

        this.enemySpawnPoint = new Phaser.Math.Vector2(14000,3500);
        this.spawnTimer = 10;
    }
    //data transfer
    init() {

    }
    //load data
    preload() {

        this.load.image('portal', 'src/img/portal.png');

        this.load.spritesheet('wizardIdle', 'src/img/BlueWizard/SpriteSheets/SpriteSheet_WizardIdle.png',
            { frameWidth: 512, frameHeight: 512 });

        this.load.spritesheet('wizardMove', 'src/img/BlueWizard/SpriteSheets/SpriteSheet_WizardWalk.png',
            { frameWidth: 512, frameHeight: 512 });

        this.load.spritesheet('wizardJump', 'src/img/BlueWizard/SpriteSheets/SpriteSheet_WizardJump.png',
            { frameWidth: 512, frameHeight: 512 });

        this.load.spritesheet('wizardDash', 'src/img/BlueWizard/SpriteSheets/SpriteSheet_WizardDash.png',
            { frameWidth: 512, frameHeight: 512 });

        this.load.spritesheet('slimeGreen', 'src/img/Slime/SpriteSheets/SpriteSheet_SlimeGreen.png',
            { frameWidth: 376, frameHeight: 256 });

        this.load.spritesheet('slimeOrange', 'src/img/Slime/SpriteSheets/SpriteSheet_SlimeOrange.png',
            { frameWidth: 510, frameHeight: 410 });

        this.load.spritesheet('fireloop', 'src/img/BlueFire/loops/burning_loop_1.png',
            { frameWidth: 24, frameHeight: 32 });

        this.load.spritesheet('fireend', 'src/img/BlueFire/end/burning_end_1.png',
            { frameWidth: 24, frameHeight: 32 });


        //carga del tilemap
        this.load.tilemapTiledJSON('tilemap', 'src/tiled/TileSet.json');

        //carga del tileset
        this.load.image('tilemapIMG', 'src/tiled/art/Mossy - TileSet.png');

        this.cameras.main.zoom = 0.5;
        this.cameras.main.setBackgroundColor('#0000aa')
    }

    //instance
    create() {
        
        

        let canvas = this.sys.canvas;
        canvas.style.cursor = 'none';

        this.enemyGroup = this.add.group();

        //creacion del jugador
        this.player = new Player(this, 3000, 3080, ['wizardIdle', 'wizardMove', 'wizardJump', 'wizardDash']);

        this.player.setOrigin(0.5, 0.5);
        this.player.setScale(2,2);
        //para orden de render
        this.player.setDepth(-1);

        this.upgrade = new Upgrade(this, 4850, 2900, ['fireloop', 'fireend']);

        this.portal = new Portal(this, 13000, 3750, 'portal');

        //creacion de las animaciones
        this.setAnimations();

        //creacion del tilemap y variables asociadas
        this.setTileMap();

        //ajuste de las colisiones
        this.setCollisions();

        

        //variables para el input
        this.up = this.input.keyboard.addKey('W');
        this.left = this.input.keyboard.addKey('A');
        this.down = this.input.keyboard.addKey('S');
        this.right = this.input.keyboard.addKey('D');

        // Recogida del input de movimiento en un vector
        this._inputVector = new Phaser.Math.Vector2(0, 0);

        this.cursors = this.input.keyboard.createCursorKeys();

        this.upgradeClue = this.add.text(4850, 2500, 'Consigue tu mejora', {fontSize: 100 , fill: 'white' });
        this.upgradeClue.setOrigin(0.5, 0.5)

        let tween = this.tweens.add({
            targets: [ this.upgradeClue ],
            y: 2600,
            duration: 1000,
            ease: 'Sine.easeInOut',
            yoyo: true,
            repeat: -1,
            delay: 10
        });

        
        



    }

    //game tick
    update(t, dt) {

        this.playerMove();

        //la cámara sigue al jugador
        this.cameras.main.startFollow(this.player, false, 1, 1, -700, 400);

        this.enemySpawn();
    }

    
    /**configuracion de las colisiones y triggers */
    setCollisions() {


        this.groundwallLayer.setCollision([2,8,9,10,12,13,22,23,24]);

        this.physics.add.collider(this.player, this.groundwallLayer);
        this.physics.add.collider(this.groundwallLayer, this.enemyGroup);

        this.physics.add.overlap(this.player, this.upgrade, function (player, upgrade) {
            
            if(!upgrade.die) player.scene.showUpgradeInfo();
            player.canDash = true;
            upgrade.die = true;
            upgrade.play(upgrade.key[1], true);

            player.scene.upgradeClue.destroy();     
        })

        this.physics.add.overlap(this.player, this.enemyGroup, function(player, enemy){
            if(player.dashTime < 30) {
                enemy.destroy();
            }
            else{
                player.scene.scene.start("GameOver", {datos:"¡HAS PERDIDO!"});
            }
        })

        this.physics.add.overlap(this.player, this.portal, function(player, enemy){
            console.log("a" )
            player.scene.scene.start("GameOver", {datos:"¡HAS GANADO!"});
        })


    }

    /**configuracion del tile map */
    setTileMap() {

        // Objeto tilemap       
        this.map = this.make.tilemap({
            key: 'tilemap'
        });

        //tileset
        const tileset = this.map.addTilesetImage('MossyTileSet', 'tilemapIMG');

        // creamos las diferentes capas a través del tileset. El nombre de la capa debe aparecer en el .json del tilemap cargado
        this.groundwallLayer = this.map.createLayer('SueloPared', tileset);

    }

    setAnimations() {
        //creación de las animaciones del jugador
        this.anims.create({
            key: 'wizardMove',
            frames: this.anims.generateFrameNumbers('wizardMove', { start: 0, end: 19 }),
            frameRate: 20, // Velocidad de la animación
            repeat: -1    // Animación en bucle
        });

        this.anims.create({
            key: 'wizardIdle',
            frames: this.anims.generateFrameNumbers('wizardIdle', { start: 0, end: 19 }),
            frameRate: 10, // Velocidad de la animación
            repeat: -1    // Animación en bucle
        });

        this.anims.create({
            key: 'wizardJump',
            frames: this.anims.generateFrameNumbers('wizardJump', { start: 0, end: 7 }),
            frameRate: 10, // Velocidad de la animación
            repeat: -1    // Animación en bucle
        });

        this.anims.create({
            key: 'wizardDash',
            frames: this.anims.generateFrameNumbers('wizardDash', { start: 0, end: 15 }),
            frameRate: 50, // Velocidad de la animación
            repeat: -1    // Animación en bucle
        });

        //creación de animaciones para enemigos
        this.anims.create({
            key: 'slimeGreen',
            frames: this.anims.generateFrameNumbers('slimeGreen', { start: 0, end: 29 }),
            frameRate: 10, // Velocidad de la animación
            repeat: -1    // Animación en bucle
        });

        this.anims.create({
            key: 'slimeOrange',
            frames: this.anims.generateFrameNumbers('slimeOrange', { start: 0, end: 29 }),
            frameRate: 10, // Velocidad de la animación
            repeat: -1    // Animación en bucle
        });

        this.anims.create({
            key: 'fireloop',
            frames: this.anims.generateFrameNumbers('fireloop', { start: 0, end: 7 }),
            frameRate: 10, // Velocidad de la animación
            repeat: -1    // Animación en bucle
        });

        this.anims.create({
            key: 'fireend',
            frames: this.anims.generateFrameNumbers('fireend', { start: 0, end: 4 }),
            frameRate: 10, // Velocidad de la animación
            repeat: 0    // Animación en bucle
        });
    }




    playerMove() {
        //actualizar el valor del vector del input
        //this._inputVector.x = this.right.isDown == this.left.isDown ? 0 : this.right.isDown ? 1 : -1;
        //this._inputVector.y = this.up.isDown == this.down.isDown ? 0 : this.up.isDown ? -1 : 1;

        const { left, right, up, down } = this.cursors;

        if (left.isDown)
        {
            this.player.body.setVelocityX(-500);
        }
        else if (right.isDown)
        {
            this.player.body.setVelocityX(500);
        }
        else
        {
            this.player.body.setVelocityX(0);
        }

        if (up.isDown && this.player.body.onFloor())
        {
            this.player.body.setVelocityY(-3000);
        }

        this.player.dashInput = down.isDown;



        // Modificamos el vector de movimiento del player a partir del inputVector
        //this.player.setDirection(this._inputVector);
    }

        
    showUpgradeInfo(){
        this.upgradeInfo = this.add.text(6500, 3000, 'Presiona flecha abajo \n mientras te mueves', {fontSize: 100 , fill: 'white' });
        this.upgradeInfo.setOrigin(0.5, 0.5)

        let tween = this.tweens.add({
            targets: [ this.upgradeInfo ],
            y: 2900,
            duration: 1000,
            ease: 'Sine.easeInOut',
            yoyo: true,
            repeat: -1,
            delay: 10
        });
    }

    enemySpawn(){
        
        if(this.spawnTimer <= 0){
            var value = Phaser.Math.Between(0, 1);
            var enemyClon;
            if(value == 0){
                enemyClon = new WalkerEnemy(this, this.enemySpawnPoint.x, this.enemySpawnPoint.y, ['slimeGreen']);
            }
            else{
                enemyClon = new BouncyEnemy(this, this.enemySpawnPoint.x, this.enemySpawnPoint.y, ['slimeOrange']);
            }
            enemyClon.setDepth(-2);

            this.enemyGroup.add(enemyClon);
            this.spawnTimer = Phaser.Math.Between(500, 1500);;
        }
        
        this.spawnTimer--;
        
        

    }
}
