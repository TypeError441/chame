<script setup>
import { computed, ref, watch } from "vue";

import { useStats, useSchool } from "../../composables/settings";
import { parsePeriod } from "../../composables/tick";

const stats = useStats();
const schoolName = useSchool();

const schedules = ref(null);
const currentSchedule = ref(null);

function calculateTimeString(period) {
    let startHour = period.start[0] == 0 ? 12 : (period.start[0] > 12 ? period.start[0] - 12 : period.start[0]);
    let startMinute = `${period.start[1]}`.padStart(2, "0");
    let startIsAM = period.start[0] > 11 && period.start[0] < 24 ? "PM" : "AM";

    let endHour = period.end[0] == 0 ? 12 : (period.end[0] > 12 ? period.end[0] - 12 : period.end[0]);
    let endMinute = `${period.end[1]}`.padStart(2, "0");
    let endIsAM = period.end[0] > 11 && period.end[0] < 24 ? "PM" : "AM";

    return `${startHour}:${startMinute} ${startIsAM} - ${endHour}:${endMinute} ${endIsAM}`;
}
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
        <div class="schedule-item-time">
            {{ calculateTimeString(period) }}
        </div>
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
        justify-content: space-between;
        align-items: center;
        width: 80%;
        margin: 0.75em 0;

        .schedule-item-name {
            font-weight: bold;
            font-size: 1.5rem;
        }
    }
}
</style>