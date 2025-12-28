<script setup>
import { ref } from "vue";

import { usePeriods } from "../../../composables/settings";
import ToggleSettingsItem from "../ToggleSettingsItem.vue";

const periods = usePeriods();

const hidden = ref(true);
</script>

<template>
<div class="settings-item">
    <div class="settings-item-title">
        Period Names
    </div>
    <ToggleSettingsItem v-model="hidden" />
    <div v-if="!hidden">
        <div
            class="settings-item-period"
            :id="`settings-item-period-${index + 1}`"
            v-for="(name, index) in periods"
        >
            <label :for="`input-period-${ index + 1 }}`">Period {{ index + 1 }}</label>
            <input type="text" class="input-period" :id="`input-period-${index + 1}`" v-model.trim="periods[index]" maxlength="16" @input="periods[index] = periods[index] || `Period ${index + 1}`" />
        </div>
    </div>
</div>
</template>

<style scoped style="scss">
.settings-item {
    break-inside: avoid;
    
    .settings-item-title {
        font-weight: bold;
        margin: 0.5em 0;
        font-size: 2rem;
    }

    .input-period, .edit, .hide {
        display: block;
        padding: 0.75em;
        margin-bottom: 1em;
        width: 80%;
        border: none;
        cursor: pointer;

        &.input-period {
            background-color: var(--color);
            color: var(--background-color);
        }
    }
}
</style>