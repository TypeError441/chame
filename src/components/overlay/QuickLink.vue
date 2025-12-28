
<script setup>
import { useAppearance } from '../../composables/settings';

const appearance = useAppearance();

const props = defineProps({
    title: String,
    url: String
});
</script>

<template>
<a class="quick-link" :href="url.startsWith('https://') ? url : 'https://' + url" :target="appearance.newtabquicklinks ? '_blank' : ''">
    <img :src="'https://www.google.com/s2/favicons?domain=' + url + '&sz=128'" alt="">
    <p class="quick-link-tooltip">{{ title }}</p>
</a>
</template>

<style scoped type="scss">
.quick-link {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;
    grid-column: span 2;
    grid-row: span 2;
    padding: 1rem;
    background-color: var(--sidebar-background-color);
    border: none;
    border-radius: 1rem;
    pointer-events: all;

    &:hover {
        background-color: var(--radial-background-color);
        cursor: pointer;

        .quick-link-tooltip {
            visibility: visible;
            background-color: var(--radial-background-color);
            opacity: 1;
        }
    }

    img {
        width: 32px;
    }

    .quick-link-tooltip {
        visibility: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -90%);
        width: 100%;
        height: 50%;
        background-color: var(--sidebar-background-color);
        color: var(--color);
        font-weight: bold;
        font-size: 1rem;
        white-space: nowrap;
        opacity: 0;

        transition: opacity 0.1s linear;
    }
}

</style>