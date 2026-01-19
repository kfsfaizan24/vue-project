<script setup>
    import { ref, reactive, toRefs, toRef } from 'vue';
    import testComp2 from './test-comp2.vue';
    const count = ref(0);
    const numberObject = reactive({count : 0, sum: 0})
    const object = reactive({fName: "Faizan", lName1: "Khan"});
    const object1 = reactive({fName2: "Sweta", lName2: "Singh"});
    const fName = toRef(object, "fName");
    const {fName2, lName2} = toRefs(object1);


    const changeTitle = () => {
        if(fName.value === "Faizan") fName.value = "Faraz";
        else fName.value  = "Faizan";

        if(fName2.value === "Sweta") fName2.value = "Swati";
        else fName2.value = "Sweta";

    }
    const increaseAdd = () => {
        numberObject.count++;
        numberObject.sum = numberObject.count +
        numberObject.sum
    }
</script>

<template>
    <h3>Parent Comp: {{count}}</h3>
    <testComp2 :count-number="count" :number-object="numberObject"></testComp2>
    <span style="display: block;">{{ fName + ' '+object.lName1 }}</span>
    <span style="display: block;"> {{fName2+ ' ' +object1.lName2}} </span>
    <button v-on:click="() => {count++}">Increament</button>
    <button v-on:click="changeTitle">Change title</button>
    <button v-on:click="increaseAdd">Increase + Add</button>

</template>
<style scoped></style>