// PlayerScene.js
import Phaser from 'phaser';
import playerImg from '../assets/IMG_8710.GIF'; // 透明背景角色圖

export default class PlayerScene extends Phaser.Scene {
  constructor() {
    super();
    this.player = null;
    this.cursors = null;
    this.speed = 200;
  }

  preload() {
    this.load.image('player', playerImg);
  }

  create() {
    // 建立角色
    this.player = this.add.sprite(400, 300, 'player')
      .setScale(1)
      .setOrigin(0.5);

    this.cursors = this.input.keyboard.createCursorKeys();

    // 上下浮動動畫
    this.tweens.add({
      targets: this.player,
      y: this.player.y - 5,
      duration: 1000,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    // 呼吸縮放動畫
    this.tweens.add({
      targets: this.player,
      scaleY: 1.02,
      duration: 1000,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });
  }

  update(time, delta) {
    if (!this.player) return;

    let velocityX = 0;
    let velocityY = 0;

    if (this.cursors.left.isDown) velocityX = -this.speed;
    else if (this.cursors.right.isDown) velocityX = this.speed;

    if (this.cursors.up.isDown) velocityY = -this.speed;
    else if (this.cursors.down.isDown) velocityY = this.speed;

    this.player.x += velocityX * (delta / 1000);
    this.player.y += velocityY * (delta / 1000);
  }
}
