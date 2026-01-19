<script setup>
  import { useRoute } from 'vue-router';
  const route = useRoute();
 const swicthToId = () => {
  route.push(`/users/123`)
 }
</script>

<template>
  <header>Header</header>
  <button @click="swicthToId">Switch to Id</button>
  <nav>
    <router-link to="/">Home</router-link>
    <router-link to="/about">About</router-link>
    <router-link to="/contact">Contact</router-link>
  </nav>
  <router-view />
  <footer>Footer</footer>
</template>

<style scoped></style>
