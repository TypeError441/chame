<script setup>
import { useStats } from "../../../composables/settings";

const stats = useStats();
</script>

<template>
<div class="settings-item">
    <div class="settings-item-title">
        Tune
    </div>
    <label for="input-tune">Recommended - Dec 15: 0</label>
    <input type="number" id="input-tune" class="input-tune" v-model.number="stats.tune" @change="stats.tune = Math.min(Math.max(stats.tune, -90), 90)" min="-90" max="90" />
</div>
</template>

<style scoped type="scss">
.settings-item {
    break-inside: avoid;
    
    .settings-item-title {
        font-weight: bold;
        margin: 0.5em 0;
        font-size: 2rem;
    }

    .input-tune {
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