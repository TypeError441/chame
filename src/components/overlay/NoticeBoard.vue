<script setup>
import { ref } from "vue";

import { useAppearance, useQuickLinks, useSidebarOpened } from "../../composables/settings";
import notifications from "../../assets/notifications.json";

import OverlayButton from "../overlay/OverlayButton.vue";
import Notification from "../overlay/Notification.vue";
import QuickLink from "../overlay/QuickLink.vue";
import WeatherWidget from "./WeatherWidget.vue";
import FeedbackModal from "./FeedbackModal.vue";

const notificationIDs = Object.keys(notifications).filter(id => !notifications[id].hidden);

const quickLinks = useQuickLinks();
const appearance = useAppearance();
const sidebarOpened = useSidebarOpened();

const feedbackOpened = ref(false);

function openFeedback() {
    feedbackOpened.value = true;
}

function closeFeedback() {
    feedbackOpened.value = false;
}

function toggleSidebar() {
    sidebarOpened.value = !sidebarOpened.value;
}
</script>

<template>
<div class="overlay">
    <div class="utilities-grid">
        <Notification
            v-for="notificationID in notificationIDs"
            :id="notificationID"
            :content="notifications[notificationID].content"
        />

        <OverlayButton func="feedback" @feedback="openFeedback" />
        <OverlayButton func="sidebar" @sidebar="toggleSidebar"/>
        <WeatherWidget v-if="appearance.weather"/>
        <QuickLink
            v-for="link in quickLinks"
            :key="link.id"
            :title="link.title"
            :url="link.url"
        />
    </div>
    <div class="hide-content" v-if="feedbackOpened">
        <FeedbackModal v-if="feedbackOpened" @close="closeFeedback"/>
    </div>
</div>
</template>

<style scoped type="scss">
.overlay {
    position: fixed;
    z-index: 100;
    top: 0;
    left: 0;
    width: inherit;
    pointer-events: none;

    .hide-content {
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        z-index: 50;
        pointer-events: all;
        background-color: #000000aa;
    }

    .utilities-grid {
        display: grid;
        grid-template-columns: 5rem 5rem 5rem;
        grid-auto-rows: 5rem;
        grid-auto-flow: row dense;
        gap: 1rem;
        margin: 1rem 2rem;
        direction: rtl;

        * {
            direction: ltr;
        }
    }
}
</style>