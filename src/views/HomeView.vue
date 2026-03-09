<template>

  <header class="py-3">
    <h1 class="text-center">Página Inicio</h1>
  </header>

  <main class="container">
    <div class="alert alert-dismissible fade show" role="alert" v-if="message"
      :class="[color ? `alert-${color}` : 'alert-info']">
      <strong>{{ message }}</strong>
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>

  </main>
</template>


<script setup>

import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router'

const route = useRoute()

const color = ref("");
const message = ref("")

onMounted(() => {
  let queryColor = route.query.color;
  if (queryColor) color.value = queryColor;

  let queryMessage = route.query.message;
  if (queryMessage) message.value = queryMessage;



});



</script>

<style scoped lang="css"></style>