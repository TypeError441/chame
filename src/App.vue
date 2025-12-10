<script setup>
import { useSidebarOpened } from "./composables/settings";
import { useLoadLocalStorageSettings, useDisableTransitions, useDetectSaveSettings } from "./composables/load";
import { tick } from "./composables/tick";
import { useApplySettings } from "./composables/apply";

import DashboardPage from "./components/dashboard/DashboardPage.vue";
import NoticeBoard from "./components/overlay/NoticeBoard.vue";
import SettingsPage from "./components/settings/SettingsPage.vue";
import Sidebar from "./components/sidebar/Sidebar.vue";

const sidebarOpened = useSidebarOpened();

const { loadLocalStorageSettings } = useLoadLocalStorageSettings();
loadLocalStorageSettings();

const { disableTransitions } = useDisableTransitions();
disableTransitions();

const { detectSaveSettings } = useDetectSaveSettings();
detectSaveSettings();

const { applyTheme, applyFont } = useApplySettings();

applyTheme();
applyFont();

tick();
</script>

<template>
    <div class="central-content" :class="{'sidebar-opened': sidebarOpened}">
        <NoticeBoard />
        <DashboardPage />
        <SettingsPage />
    </div>
    <Sidebar />
</template>

<style scoped type="scss">
.central-content {
    display: flex;
    flex-direction: column;
    width: 100vw;
    height: fit-content;
    overflow: none;
    
    transition: width 0.4s cubic-bezier(0.76, 0, 0.24, 1);

    &.sidebar-opened {
        width: calc(100vw - min(30vw, 350px));
    }
}
</style>