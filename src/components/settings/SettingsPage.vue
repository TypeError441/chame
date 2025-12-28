<script setup>
import { ref, watch } from "vue";

import DropdownSettingsItem from "./item/DropdownSettingsItem.vue";
import TuneSettingsItem from "./item/TuneSettingsItem.vue";
import FeaturesSettingsItem from "./item/FeaturesSettingsItem.vue";
import CustomThemeCreatorSettingsItem from "./item/CustomThemeCreatorSettingsItem.vue";
import PeriodNamesSettingsItem from "./item/PeriodNamesSettingsItem.vue";
import CustomQuickLinkSettingsItem from "./item/CustomQuickLinkSettingsItem.vue";

import SettingsCorner from "./SettingsCorner.vue";

import themes from "../../assets/themes.json";
import fonts from "../../assets/fonts.json";

import { useAppearance, useCustomtheme, useSchool } from "../../composables/settings";
import { useApplySettings } from "../../composables/apply";

const themeIDs = ref(Object.keys(themes));
const fontIDs = ref(Object.keys(fonts));

const { applyTheme, applyFont } = useApplySettings();

const appearance = useAppearance();
watch(() => appearance.theme, applyTheme);
watch(() => appearance.font, applyFont);

const customtheme = useCustomtheme();
watch(() => customtheme, applyTheme, { deep: true });

const school = useSchool();
</script>

<template>
<div class="settings-page">
    <SettingsCorner />
    <h1>Settings</h1>
    <div class="settings-content">
        <DropdownSettingsItem
            name="Theme"
            v-model="appearance.theme"
            :optionIDs="themeIDs"
            :options="themes"
            hidden="secret"
        />
        <DropdownSettingsItem
            name="Font"
            v-model="appearance.font"
            :optionIDs="fontIDs"
            :options="fonts"
            hidden="hidden"
        />
        <TuneSettingsItem />
        <FeaturesSettingsItem />
        <CustomThemeCreatorSettingsItem />
        <PeriodNamesSettingsItem />
        <CustomQuickLinkSettingsItem />
    </div>
</div>
</template>

<style scoped type="scss">
.settings-page {
    position: relative;
    min-height: 100vh;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    height: fit-content;
    color: var(--color);

    h1 {
        margin: 2rem;
        font-size: 8vmin;
        font-weight: bold;
        text-align: center;
    }

    .settings-content {
        width: 65%;
        flex-grow: 1;
        columns: 3;
        padding: 1em 0;
    }
}
</style>