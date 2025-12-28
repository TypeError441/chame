<script setup>
const model = defineModel();
</script>

<template>
<button class="edit" v-if="model" @click="model = false">Edit</button>
<button class="hide" v-if="!model" @click="model = true">Done</button>
</template>

<style scoped>
.edit, .hide {
    display: block;
    padding: 0.75em;
    margin-bottom: 1em;
    width: 80%;
    border: none;
    cursor: pointer;
}
</style>