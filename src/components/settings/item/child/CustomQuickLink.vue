<script setup>
import { useQuickLinks } from "../../../../composables/settings";
const quickLinks = useQuickLinks();

const props = defineProps({
    index: Number,
    quickLink: Object
});
</script>

<template>
<div
    class="settings-item-quick-link"
    :id="`settings-item-quick-link-${props.index}`"
>
    <div class="section-quick-link-title">
        <label :for="`input-quick-link-title-${ props.index }}`">Name</label>
        <input type="text" class="input-quick-link-title" :id="`input-quick-link-title-${ props.index }}`" v-model.trim="props.quickLink.title" maxlength="16" />
    </div>
    <div class="section-quick-link-url">
        <label :for="`input-quick-link-url-${ props.index }}`">URL</label>
        <input type="text" class="input-quick-link-url" :id="`input-quick-link-url-${ props.index }}`" v-model.trim="props.quickLink.url" />
    </div>
    <div class="section-quick-link-side">
        <label :for="`input-quick-link-side-${ props.index }}`">Side</label>
        <div class="radio-item">
            <input type="radio" :id="`input-quick-link-side-${ props.index }-left}`" :name="`quick-link-${props.index}`" value="left" v-model="props.quickLink.side" />
            <label :for="`input-quick-link-side-${ props.index }-left}`">Left</label>
        </div>
        <div class="radio-item">
            <input type="radio" :id="`input-quick-link-side-${ props.index }-right}`" :name="`quick-link-${props.index}`" value="right" v-model="props.quickLink.side" />
            <label :for="`input-quick-link-side-${ props.index }-right}`">Right</label>
        </div>
    </div>
    <button class="remove-quick-link" @click="quickLinks.splice(props.index, 1)">Remove</button>
</div>
</template>

<style scoped type="scss">

.settings-item-quick-link {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;

    background-color: var(--color);
    color: var(--background-color);
    margin: 1em 0;
    padding: 1em;
    width: 80%;

    .section-quick-link-title, .section-quick-link-url, .section-quick-link-side {
        width: 100%;

        &.section-quick-link-side {
            display: flex;
            flex-direction: row;
            margin-bottom: 1em;
        }

        .input-quick-link-title, .input-quick-link-url {
            background-color: var(--background-color);
            color: var(--color);
            width: 100%;
            display: block;
            padding: 0.75em;
            margin-bottom: 1em;
            border: none;
        }
    }

    .remove-quick-link {
        display: block;
        padding: 0.75em;
        width: 100%;
        border: none;
        background-color: #ff5e68;
        color: white;
        cursor: pointer;

        &:hover {
            background-color: #da3a3a;
        }

        &:active {
            background-color: #bd3232;
        }
    }
}
</style>