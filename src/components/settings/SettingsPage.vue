<script setup>
import { ref, watch } from "vue";

import CustomQuickLink from "../settings/CustomQuickLink.vue";
import CustomThemeProperty from "../settings/CustomThemeProperty.vue";
import TuneSettingsItem from "./TuneSettingsItem.vue";

import pkg from "../../../package.json";

import themes from "../../assets/themes.json";
import notifications from "../../assets/notifications.json";
import fonts from "../../assets/fonts.json";

import { useAppearance, useCustomtheme, usePeriods, useSchool, useStats, useQuickLinks } from "../../composables/settings";
import { useApplySettings } from "../../composables/apply";

const version = ref(pkg.version);

const themeIDs = ref(Object.keys(themes));
const notificationIDs = ref(Object.keys(notifications));
const fontIDs = ref(Object.keys(fonts));

const { applyTheme, applyFont } = useApplySettings();

const appearance = useAppearance();
watch(() => appearance.theme, applyTheme);
watch(() => appearance.font, applyFont);

const customtheme = useCustomtheme();
watch(() => customtheme, applyTheme, { deep: true });

const periods = usePeriods();

const school = useSchool();

const quickLinks = useQuickLinks();

function clearSettings() {
    appearance.theme = "default-light";
    appearance.font = "'Inter', sans-serif";
    appearance.weather = true;
    appearance.pie = true;

    periods.value = null;

    customtheme.backgroundColor = themes["default-light"].backgroundColor;
    customtheme.backgroundImage = themes["default-light"].backgroundImage;
    customtheme.color = themes["default-light"].color;
    customtheme.sidebarBackgroundColor = themes["default-light"].sidebarBackgroundColor;
    customtheme.radialBackgroundColor = themes["default-light"].radialBackgroundColor;
    customtheme.imageOnBgBrightness = themes["default-light"].imageOnBgBrightness;

    for (const notificationID of notificationIDs.value.filter(id => !notifications[id].hidden)) {
        localStorage.setItem(notificationID, 0);
    }

    school.value = "egan";

    quickLinks.value = [
        { title: "PowerSchool", url: "https://powerschool.losaltos.k12.ca.us/public/"},
        { title: "Classroom", url: "https://classroom.google.com/"}
    ];
    
    setTimeout(() => window.location.reload(), 50);
}
</script>

<template>
<div class="settings-page">
    <h1>Settings</h1>
    <div class="settings-content">
        <div class="settings-item">
            <div class="settings-item-title">
                Theme
            </div>
            <select name="settings-item-themes" id="settings-item-themes" class="settings-item-dropdown" v-model="appearance.theme">
                <option
                    v-for="themeID in themeIDs"
                    :id="themeID"
                    :value="themeID"
                    :hidden="themes[themeID].secret == 'true'"
                >
                {{ themes[themeID].name }}
                </option>
            </select>
        </div>
        <div class="settings-item">
            <div class="settings-item-title">
                Font
            </div>
            <select name="settings-item-font" id="settings-item-font" class="settings-item-dropdown" v-model="appearance.font">
                <option
                    v-for="fontID in fontIDs"
                    :id="fontID"
                    :value="fontID"
                >
                {{ fonts[fontID] }}
                </option>
            </select>
        </div>
        <div class="settings-item">
            <div class="settings-item-title">
                Features
            </div>
            <div class="settings-item-feature">
                <input type="checkbox" name="settings-item-pie" id="settings-item-pie" class="settings-item-checkbox" v-model="appearance.pie">
                <label for="settings-item-pie">Arc</label>
            </div>
            <div class="settings-item-feature">
                <input type="checkbox" name="settings-item-weather" id="settings-item-weather" class="settings-item-checkbox" v-model="appearance.weather">
                <label for="settings-item-weather">Weather</label>
            </div>
        </div>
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
        <div class="settings-item">
            <div class="settings-item-title">
                Period Names
            </div>
            <div
                class="settings-item-period"
                :id="`settings-item-period-${index + 1}`"
                v-for="(name, index) in periods"
            >
                <label :for="`input-period-${ index + 1 }}`">Period {{ index + 1 }}</label>
                <input type="text" class="input-period" :id="`input-period-${index + 1}`" v-model.trim="periods[index]" maxlength="16" @input="periods[index] = periods[index] || `Period ${index + 1}`" />
            </div>
        </div>
        <div class="settings-item">
            <div class="settings-item-title">
                Quick Links
            </div>
            <CustomQuickLink
                class="settings-item-quick-link"
                v-for="(link, index) in quickLinks"
                :id="`settings-item-quick-link-${index}`"
                :index="index"
                :quick-link="quickLinks[index]"
            />
            <button class="add-quick-link" @click="quickLinks.push({ title: 'Chime', url: 'https://chimewebsite.netlify.app/'})">Create</button>
        </div>
        <TuneSettingsItem />
    </div>
    <div class="settings-corner">
        <button class="clear-settings" @click="clearSettings">Clear Settings</button>
        <p class="version">Version {{ version }}</p>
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
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        grid-auto-rows: min-content;
        grid-auto-flow: row dense;
        gap: 1rem;

        .settings-item {
            .settings-item-title {
                font-weight: bold;
                margin: 0.5em 0;
                font-size: 2rem;
            }

            .settings-item-dropdown, .input-period, .input-tune, .custom-theme-creator {
                display: block;
                padding: 0.75em;
                margin-bottom: 1em;
                width: 80%;
                border: none;
                background-color: var(--color);
                color: var(--background-color);
            }

            .add-quick-link {
                display: block;
                padding: 0.75em;
                width: 80%;
                border: none;
                background-color: #71ff5e;
                color: white;
                cursor: pointer;
            }
        }
    }

    .settings-corner {
        position: absolute;
        bottom: 0;
        left: 0;
        margin: 0.5em;

        .version {
            margin: 0.5em 0em;
        }

        .clear-settings {
            padding: 0.5em;
            border: none;
            background-color: var(--color);
            color: var(--background-color);
            cursor: pointer;
        }
    }
}
</style>