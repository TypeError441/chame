<script setup>
const props = defineProps([
    "name",
    "optionIDs",
    "options",
    "hidden"
]);

const model = defineModel();

function isHidden(optionID) {
    if (!props.hidden) return false;

    return props.options?.[optionID]?.[props.hidden] === "true";
}
</script>

<template>
<div class="settings-item">
    <div class="settings-item-title">
        {{ props.name }}
    </div>
    <select class="settings-item-dropdown" v-model="model">
        <option
            v-for="optionID in props.optionIDs"
            :id="optionID"
            :value="optionID"
            :hidden="isHidden(optionID)"
        >
        {{ options[optionID].name }}
        </option>
    </select>
</div>
</template>

<style scoped>
.settings-item {
    break-inside: avoid;
    
    .settings-item-title {
        font-weight: bold;
        margin: 0.5em 0;
        font-size: 2rem;
    }

    .settings-item-dropdown {
        display: block;
        padding: 0.75em;
        margin-bottom: 1em;
        width: 80%;
        border: none;
        background-color: var(--color);
        color: var(--background-color);
    }
}
</style>