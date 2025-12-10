<script setup>
import { useStats, useSchool } from "../../composables/settings";
import { ref, watch } from "vue";

const stats = useStats();
const schoolName = useSchool();

const schedules = ref(null);

watch(schoolName, async () => {
    const data = await import(`../../assets/calendars/${schoolName.value}.json`);
    schedules.value = data.schedules;
}, { immediate: true });
</script>

<template>
<select name="sidebar-select-schedule" class="sidebar-select-schedule" v-model="stats.schedule">
    <option
        v-for="(scheduleDetails, scheduleName) in schedules"
        :id="scheduleName"
        :value="scheduleName"
        :hidden="scheduleDetails.special"
    >
    {{ scheduleName }}
    </option>
</select>
</template>

<style scoped type="scss">
.sidebar-select-schedule {
    display: block;
    padding: 0.75em;
    margin: 1em 0;
    width: 90%;
    border: none;
    background-color: var(--color);
    color: var(--background-color);
}
</style>