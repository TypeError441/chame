import { ref, reactive } from "vue";
import { useDefaultAppearance, useDefaultCustomtheme, useDefaultSchool, useDefaultPeriods, useDefaultQuickLinks } from "./default";

const appearance = reactive(useDefaultAppearance());

const customtheme = reactive(useDefaultCustomtheme());

const sidebarOpened = ref(false);
const school = ref(useDefaultSchool().value);

const stats = reactive({
    now: Date.now(),
    time: 0,
    tune: 0,
    percent: 0,
    period: reactive({
        start: [0, 0],
        end: [24, 0],
        name: "Free"
    }),
    schedule: "Normal"
});

const periods = ref(useDefaultPeriods().value);

const quickLinks = ref(useDefaultQuickLinks().value);

const id = ref(2763);

const notifications = reactive({});

export function useAppearance() {
    return appearance;
}

export function useCustomtheme() {
    return customtheme;
}

export function useSidebarOpened() {
    return sidebarOpened;
}

export function useSchool() {
    return school;
}

export function useStats() {
    return stats;
}

export function usePeriods() {
    return periods;
}

export function useQuickLinks() {
    return quickLinks;
}

export function useId() {
    return id;
}

export function useNotifications() {
    return notifications;
}