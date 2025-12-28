<script setup>
import { useNotifications } from "../../composables/settings";

const notifications = useNotifications();

const props = defineProps({
    content: String,
    id: String
});

function disable() {
    notifications[props.id] = true;
}
</script>

<template>
<div :id="props.id" class="notification" v-if="!notifications[props.id]">
    <div class="notification-content">
        <p class="notification-message">{{ content }}</p>
    </div>
    <button class="notification-close" @click="disable">OK</button>
</div>
</template>

<style scoped type="scss">
.notification {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-direction: row;
    grid-column: span 6;
    grid-row: span 2;
    padding: 1rem;
    background-color: var(--sidebar-background-color);;
    border: none;
    border-radius: 1rem;
    pointer-events: all;

    .notification-content {
        display: flex;
        justify-content: center;
        flex-direction: column;
        font-size: 0.8rem;
    }

    .notification-close {
        padding: 1rem;
        border: none;

        &:hover {
            cursor: pointer;
        }
    }
}
</style>