<script setup>
const props = defineProps({
    display: String,
    id: String,
    values: Object
});

const model = defineModel();
</script>

<template>
<div class="settings-item-feature">
    <label for="settings-item">{{ props.display }}</label>
    <div class="radios">
        <div class="radio-item" v-for="(value, key) in values">
            <input type="radio" :id="key" :name="`settings-item-${id}`" :value="key" v-model="model" />
            <label :for="key">{{ value }}</label>
        </div>
    </div>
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

    .radios {
        display: flex;
        flex-direction: row;
    }
}
</style>