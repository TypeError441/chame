<script setup>
const props = defineProps({
    display: String
});

const model = defineModel();
</script>

<template>
<div class="settings-item-feature">
    <label for="settings-item">{{ props.display }}</label>
    <input type="checkbox" name="settings-item" id="settings-item" v-model="model">
</div>
</template>

<style scoped>
.settings-item-feature {
    width: 80%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 3em;
    padding: 0.75em;
    margin-bottom: 1em;

    background-color: var(--color);
    color: var(--background-color);
}
</style>