<script setup>
   import router from './../';
    const route = useRoute();
    console.log(route.params.id)
</script>
<template>
     <h1>User {{ route.params.id }}</h1>
</template>
<style>

</style>