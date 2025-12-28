import { ref, reactive, watch } from "vue";

const appearance = reactive({
    theme: "default-light",
    font: "'Inter', sans-serif",
    weather: "right",
    pie: true,
    newtabquicklinks: false,
    piesize: 90,
    notificationSide: "right",
    feedbackButton: "left",
    sidebarButton: "right"
});

const customtheme = reactive({
    backgroundColor: "#f9f9f9",
    backgroundImage: "",
    color: "#202124",
    sidebarBackgroundColor: "#f2f4f8",
    radialBackgroundColor: "#e5e6eb",
    imageOnBgBrightness: 0
});

const school = ref("egan");

const periods = ref([]);

const data = await import(`../assets/calendars/${school.value}.json`);
const periodCount = ref(data.periods);
let templatePeriods = [];
for (let i = 0; i < periodCount.value; i++) {
    templatePeriods.push(`Period ${i + 1}`);
}
periods.value = templatePeriods;

const quickLinks = ref([
    { title: "PowerSchool", url: "https://powerschool.losaltos.k12.ca.us/public/", side: "right" },
    { title: "Classroom", url: "https://classroom.google.com/", side: "right" }
]);

const notifications = reactive({
    "notification-test-01": false
});

export function useDefaultAppearance() {
    return appearance;
}

export function useDefaultCustomtheme() {
    return customtheme;
}

export function useDefaultSchool() {
    return school;
}

export function useDefaultPeriods() {
    return periods;
}

export function useDefaultQuickLinks() {
    return quickLinks;
}

export function useDefaultNotifications() {
    return notifications;
}