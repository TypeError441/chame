<script setup>
import { ref, onMounted } from "vue";

const data = ref(null);
const temp = ref(null);
const errorMsg = ref("");

onMounted(async () => {
    try {
        const res = await fetch(
            `https://api.openweathermap.org/data/3.0/onecall?lat=37.3814&lon=-122.1143&exclude=minutely,hourly,daily&units=imperial&appid=668b2ad8a862a7a1ed60c08264b6620b`
        );

        if (!res.ok) throw new Error("Network error");

        data.value = await res.json();
        temp.value = Math.round(data.value.current.temp);

    } catch (err) {
        console.error(err);
        errorMsg.value = typeof err === "string" ? err : err.message;
    }
});
</script>

<template>
<div class="weather">
    {{ temp }}{{ errorMsg }}°F 
</div>
</template>

<style scoped type="scss">
.weather {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-direction: row;
    grid-column: span 2;
    grid-row: span 1;
    padding: 1rem;
    background-color: var(--sidebar-background-color);;
    border: none;
    border-radius: 1rem;
    font-size: 2rem;
}
</style>