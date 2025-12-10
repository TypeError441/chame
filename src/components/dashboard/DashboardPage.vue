<script setup>

import RadialTimer from "../dashboard/RadialTimer.vue";
import StatsDisplay from "../dashboard/StatsDisplay.vue";

import { useAppearance } from "../../composables/settings";

const appearance = useAppearance();
</script>

<template>
<div class="dashboard-page">
    <RadialTimer v-if="appearance.pie"/>
    <StatsDisplay />
</div>
</template>

<style scoped type="scss">
.dashboard-page {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100vh;
    flex: 0 0 100vh;
}
</style>