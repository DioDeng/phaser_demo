// game.js
import Phaser from 'phaser';
import PlayerScene from './PlayerScene.js';

export function startGame(containerId) {
  return new Phaser.Game({
    type: Phaser.AUTO,
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.CENTER_BOTH,
      width: '100%',
      height: '100%'
    },
    backgroundColor: '#87CEEB',
    parent: containerId,
    scene: PlayerScene
  });
}
