<script setup>
import { ref } from "vue";

import { useId } from "../../composables/settings";
import pkg from "../../../package.json";

const id = useId();
const version = ref(pkg.version);

const emit = defineEmits(["close"]);

const feedbackText = ref("");

function submit() {
    if(feedbackText.length > 0) {
        fetch('/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams({
                'form-name': 'feedback',
                'feedback-modal': `v:${version},i:${id},f:${feedbackText}`
            })
        });
    }

    emit("close");
}

function exit() {
    emit("close");
}
</script>

<template>
<form name="feedback" class="feedback-modal" netlify>
    <div class="title">Feedback</div>
    <div class="subtitle">If you have questions, tell me your name or ask in person (I can't answer in the website)</div>
    <textarea name="feedback-modal" id="feedback-modal-textarea" maxlength="200" v-model.trim="feedbackText"></textarea>
    <div class="feedback-choice-area">
        <button type="submit" class="submit" @click="submit">Submit</button>
        <button type="button" class="exit" @click="exit">Exit</button>
    </div>
</form>
</template>

<style scoped type="scss">
.feedback-modal {
    display: flex;
    flex-direction: column;
    align-items: center;
    position: absolute;
    top: 50vh;
    left: 50vw;
    width: 50vw;
    height: 50vh;
    transform: translate(-50%, -50%);
    background-color: var(--background-color);
    padding: 1em;
    border-radius: 0.5em;
    text-align: left;
    pointer-events: all;

    * {
        flex: 1;
    }

    .title {
        font-size: max(2vw, 2em);
        font-weight: bold;
        flex-grow: 0;
        text-align: left;
    }

    .subtitle {
        flex-grow: 0;
    }

    textarea {
        width: 100%;
        background-color: var(--radial-background-color);
        color: var(--color);
        border: none;
        resize: none;
        margin: 1em 0;
    }

    .feedback-choice-area {
        flex-grow: 0;
        display: flex;
        flex-direction: row;
        width: 100%;

        .submit, .exit {
            flex: 1;
            display: block;
            padding: 0.75em;
            width: 100%;
            border: none;
            cursor: pointer;
            margin: 0 0.25em;

            &.exit {
                background-color: #ff5e68;
                color: white;

                &:hover {
                    background-color: #da3a3a;
                }

                &:active {
                    background-color: #bd3232;
                }
            }
        }
    }
}
</style>