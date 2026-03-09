<template>

    <header class="py-3">
        <h1 class="text-center">Página no encontrada</h1>
    </header>

    <main class="container">

        <p>
            Volver a la página principal:
            <router-link :to="{ name: 'home'}">Home</router-link>
        </p>

    </main>
</template>


<script setup>
</script>

<style scoped lang="css"></style>