import { ref, reactive } from 'vue';

const appearance = reactive({
    theme: "default-light",
    font: "'Inter', sans-serif",
    weather: true,
    pie: true
});

const customtheme = reactive({
    backgroundColor: "#f9f9f9",
    backgroundImage: "",
    color: "#202124",
    sidebarBackgroundColor: "#f2f4f8",
    radialBackgroundColor: "#e5e6eb",
    imageOnBgBrightness: 0
});

const sidebarOpened = ref(false);
const school = ref("egan");

const stats = reactive({
    now: Date.now(),
    time: 0,
    tune: 3,
    percent: 0,
    period: reactive({
        start: [0, 0],
        end: [24, 0],
        name: "Free"
    }),
    schedule: "Normal"
});

const periods = ref([
    "Period 1",
    "Period 2",
    "Period 3",
    "Period 4",
    "Period 5",
    "Period 6",
    "Period 7"
]);

const quickLinks = ref([
    { title: "PowerSchool", url: "https://powerschool.losaltos.k12.ca.us/public/"},
    { title: "Classroom", url: "https://classroom.google.com/"}
]);

const id = ref(2763);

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