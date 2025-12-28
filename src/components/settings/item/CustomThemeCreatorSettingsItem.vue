<script setup>
import { ref, watch } from "vue";

import CustomThemeProperty from "./child/CustomThemeProperty.vue";

import { useAppearance, useCustomtheme } from "../../../composables/settings";
import { useApplySettings } from "../../../composables/apply";

const { applyTheme, applyFont } = useApplySettings();

const appearance = useAppearance();

const customtheme = useCustomtheme();
watch(() => customtheme, applyTheme, { deep: true });
</script>

<template>
<div class="settings-item" v-if="appearance.theme == 'custom'">
    <div class="settings-item-title">
        Custom Theme
    </div>
    <div class="custom-theme-creator">
        <CustomThemeProperty
            name="Background" :obj="customtheme" model="backgroundColor" type="color"
        />
        <CustomThemeProperty
            name="Background Image" :obj="customtheme" model="backgroundImage" type="text"
        />
        <CustomThemeProperty
            name="Text" :obj="customtheme" model="color" type="color"
        />
        <CustomThemeProperty
            name="Sidebar" :obj="customtheme" model="sidebarBackgroundColor" type="color"
        />
        <CustomThemeProperty
            name="Arc" :obj="customtheme" model="radialBackgroundColor" type="color"
        />
        <CustomThemeProperty
            name="Icon Brightness" :obj="customtheme" model="imageOnBgBrightness" type="number"
            :min="0" :max="1" :step="0.1"
        />
    </div>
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

    .custom-theme-creator {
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