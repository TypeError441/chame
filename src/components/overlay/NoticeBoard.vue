<script setup>
import { ref } from "vue";

import { useAppearance, useQuickLinks, useSidebarOpened } from "../../composables/settings";
import notificationData from "../../assets/notifications.json";

import OverlayButton from "../overlay/OverlayButton.vue";
import Notification from "../overlay/Notification.vue";
import QuickLink from "../overlay/QuickLink.vue";
import WeatherWidget from "./WeatherWidget.vue";
import FeedbackModal from "./FeedbackModal.vue";

const props = defineProps({
    side: String
});

const notificationIDs = Object.keys(notificationData).filter(id => !notificationData[id].hidden);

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
    <div class="grid left">
        <Notification
            v-if="appearance.notificationSide == 'left'"
            v-for="notificationID in notificationIDs"
            :id="notificationID"
            :content="notificationData[notificationID].content"
        />

        <OverlayButton func="feedback" @feedback="openFeedback" v-if="appearance.feedbackButton == 'left'" />
        <OverlayButton func="sidebar" @sidebar="toggleSidebar" v-if="appearance.sidebarButton == 'left'" />
        <WeatherWidget v-if="appearance.weather == 'left'"/>
        <QuickLink
            v-for="link in quickLinks.filter(quickLink => quickLink.side == 'left')"
            :key="link.id"
            :title="link.title"
            :url="link.url"
        />
    </div>
    <div class="grid right">
        <Notification
            v-if="appearance.notificationSide == 'right'"
            v-for="notificationID in notificationIDs"
            :id="notificationID"
            :content="notificationData[notificationID].content"
        />

        <OverlayButton func="feedback" @feedback="openFeedback" v-if="appearance.feedbackButton == 'right'" />
        <OverlayButton func="sidebar" @sidebar="toggleSidebar" v-if="appearance.sidebarButton == 'right'" />
        <WeatherWidget v-if="appearance.weather == 'right'"/>
        <QuickLink
            v-for="link in quickLinks.filter(quickLink => quickLink.side == 'right')"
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
        background-color: #000a;
    }

    .grid {
        position: absolute;
        display: grid;
        grid-template-columns: 2rem 2rem 2rem 2rem 2rem 2rem;
        grid-auto-rows: 2rem;
        grid-auto-flow: row dense;
        gap: 1rem;
        margin: 1rem 1rem;
        width: fit-content;
        max-height: 100vh;
        overflow-y: auto;

        &.right {
            right: 0;
            margin: 1rem 2rem;
            direction: rtl;

            * {
                direction: ltr;
            }
        }
    }
}
</style>