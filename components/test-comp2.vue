<script setup>
import { ref, watch, computed, watchEffect, onBeforeMount } from 'vue';

const props = defineProps({
    countNumber: {
        type: Number,
        required: true
    },
    numberObject: {
        type: Object,
        required: true
    }
})
onBeforeMount(() => {
    console.log("onBeforeMount", props.numberObject.count)
})
const isOdd = computed(()=> {
   return props.numberObject.count % 2 !== 0;
})
watchEffect(() => {
    console.log("watchEffect", props.numberObject.count);
})
</script>
<template>
    <h3>Child Comp: {{ props.countNumber }}</h3>
    <h3>Current Count: {{ numberObject.count }} Sum: {{ numberObject.sum }}</h3>
    <span v-if="isOdd">This is odd number</span>
    <span v-else>This is Even number</span>
</template>
<style></style>