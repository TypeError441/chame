<script setup>

import { useAppearance, useCustomtheme, usePeriods, useSchool, useQuickLinks } from "../../composables/settings";
import { useDefaultAppearance, useDefaultCustomtheme, useDefaultPeriods, useDefaultSchool, useDefaultQuickLinks } from "../../composables/default";

import themes from "../../assets/themes.json";

const appearance = useAppearance();
const customtheme = useCustomtheme();
const periods = usePeriods();
const school = useSchool();
const quickLinks = useQuickLinks();

const defaultAppearance = useAppearance();
const defaultCustomtheme = useCustomtheme();
const defaultPeriods = usePeriods();
const defaultSchool = useSchool();
const defaultQuickLinks = useQuickLinks();

function clearSettings() {
    appearance.theme = defaultAppearance.theme;
    appearance.font = defaultAppearance.font;
    appearance.weather = defaultAppearance.weather;
    appearance.pie = defaultAppearance.pie;
    appearance.newtabquicklinks = defaultAppearance.newtabquicklinks;
    appearance.piesize = defaultAppearance.piesize;
    appearance.feedbackButton = defaultAppearance.feedbackButton;
    appearance.sidebarButton = defaultAppearance.sidebarButton;

    periods.value = defaultPeriods.value;

    customtheme.backgroundColor = themes["default-light"].backgroundColor;
    customtheme.backgroundImage = themes["default-light"].backgroundImage;
    customtheme.color = themes["default-light"].color;
    customtheme.sidebarBackgroundColor = themes["default-light"].sidebarBackgroundColor;
    customtheme.radialBackgroundColor = themes["default-light"].radialBackgroundColor;
    customtheme.imageOnBgBrightness = themes["default-light"].imageOnBgBrightness;

    school.value = defaultSchool.value;

    quickLinks.value = defaultQuickLinks.value;
}
</script>

<template>
<button class="clear-settings" @click="clearSettings">Clear Settings</button>
</template>

<style scoped type="scss">
.clear-settings {
    padding: 0.5em;
    border: none;
    background-color: var(--color);
    color: var(--background-color);
    cursor: pointer;
}
</style>