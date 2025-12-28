<script setup>
import { ref} from "vue";

import CustomQuickLink from "./child/CustomQuickLink.vue";
import ToggleSettingsItem from "../ToggleSettingsItem.vue";

import { useQuickLinks } from "../../../composables/settings";

const quickLinks = useQuickLinks();

const hidden = ref(true);
</script>

<template>
<div class="settings-item">
    <div class="settings-item-title">
        Quick Links
    </div>
    <ToggleSettingsItem v-model="hidden" />
    <div v-if="!hidden">
        <CustomQuickLink
            class="settings-item-quick-link"
            v-for="(link, index) in quickLinks"
            :id="`settings-item-quick-link-${index}`"
            :index="index"
            :quick-link="link"
        />
        <button class="add-quick-link" @click="quickLinks.push({ title: 'Chime', url: 'https://chimewebsite.netlify.app/', side: 'right'})">Create</button>
    </div>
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
</style>