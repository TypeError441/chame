<script setup>
import { ref, watch } from "vue";

import { useStats, useSchool } from "../../composables/settings";
import { parsePeriod } from "../../composables/tick";

const stats = useStats();
const schoolName = useSchool();

const schedules = ref(null);
const currentSchedule = ref(null);

watch(schoolName, async () => {
    const data = await import(`../../assets/calendars/${schoolName.value}.json`);
    schedules.value = data.schedules;
    currentSchedule.value = schedules.value[stats.schedule];
}, { immediate: true });

// style scroll wheel
// let check start and stop time, round, calculate amount of 30 min dividers and scale a minute respectively and then add events. have a O--- that stays on the current time or [time]---
// [
//     {
//         "start": [
//             0,
//             0
//         ],
//         "end": [
//             8,
//             25
//         ],
//         "name": "Free"
//     },
//     {
//         "start": [
//             8,
//             30
//         ],
//         "end": [
//             9,
//             16
//         ],
//         "name": "Period 1"
//     }
// ]
</script>

<template>
<div v-if="currentSchedule" class="sidebar-schedule">
    <div class="schedule-item"
        v-for="period in currentSchedule.periods"
    >
        <div class="schedule-item-name">{{ parsePeriod(period.name) }}</div>
        <div class="schedule-item-time">{{ period.start[0] }}:{{ `${period.start[1]}`.padStart(2, "0") }} - {{ period.end[0] }}:{{ `${period.end[1]}`.padStart(2, "0") }}</div>
    </div>
</div>
</template>

<style scoped type="scss">
.sidebar-schedule {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    flex-grow: 1;
    overflow-y: auto;

    .schedule-item {
        display: flex;
        flex-direction: row;
        justify-content: space-around;
        align-items: center;
        width: 90%;
        margin: 0.75em 0;

        .schedule-item-name {
            font-weight: bold;
            font-size: 1.5rem;
        }
    }
}
</style>