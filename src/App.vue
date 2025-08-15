<template>
<section>
  <div id="game-container"></div>
</section>
</template>

<script setup>
import { onMounted } from 'vue';
import { startGame } from './phaser/startGame.js';

onMounted(() => {
  startGame('game-container');
});
</script>

<style>
html, body {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

section {
  box-sizing: border-box;
}

#game-container {
  width: 100%;
  height: 100%;
  overflow: hidden;
}
</style>
