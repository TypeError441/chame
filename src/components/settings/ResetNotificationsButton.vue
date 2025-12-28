<script setup>
import { useNotifications } from "../../composables/settings";

const notifications = useNotifications();

function resetNotifications() {
    Object.keys(notifications).forEach(notification => {
        notifications[notification] = false;
    });
}
</script>

<template>
<button class="reset-notifications" @click="resetNotifications">Show all notifications</button>
</template>

<style scoped type="scss">
.reset-notifications {
    padding: 0.5em;
    border: none;
    background-color: var(--color);
    color: var(--background-color);
    cursor: pointer;
}
</style>