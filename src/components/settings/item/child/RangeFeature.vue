<script setup>
const props = defineProps({
    display: String,
    min: Number,
    max: Number
});

const model = defineModel();
</script>

<template>
<div class="settings-item-feature">
    <label for="settings-item">{{ props.display }}</label>
    <input type="range" name="settings-item" id="settings-item" v-model="model" :min="min" :max="max">
</div>
</template>

<style scoped>
.settings-item-feature {
    width: 80%;
    display: flex;
    justify-content: center;
    text-align: left;
    align-items: start;
    flex-direction: column;
    padding: 0.75em;
    margin-bottom: 1em;

    background-color: var(--color);
    color: var(--background-color);

    input {
        width: min(160px, 80%);
    }
}
</style>