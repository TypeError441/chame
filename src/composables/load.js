import { useAppearance, useCustomtheme, usePeriods, useSidebarOpened, useStats, useSchool, useQuickLinks, useId } from "../composables/settings";
import { useCookies } from "../composables/cookie";
import { ref, watch } from "vue";

export function useLoadLocalStorageSettings() {
    const appearance = useAppearance();
    const customtheme = useCustomtheme();
    const periods = usePeriods();
    const sidebarOpened = useSidebarOpened();
    const school = useSchool();
    const quickLinks = useQuickLinks();
    const id = useId();

    const { getCookie, setCookie } = useCookies();

    const stats = useStats();
    const schoolName = useSchool();

    const periodCount = ref(null);

    watch(schoolName, async () => {
        const data = await import(`../assets/calendars/${schoolName.value}.json`);
        periodCount.value = data.periods;
        let templatePeriods = [];
        for (let i = 0; i < periodCount.value; i++) {
            templatePeriods.push(`Period ${i + 1}`);         
        }
        periods.value = JSON.parse(localStorage.getItem("periods")) || templatePeriods;
    }, { immediate: true });

    function loadLocalStorageSettings() {
        appearance.theme = localStorage.getItem("theme") || "default-light";
        appearance.font = localStorage.getItem("font") || "'Inter', sans-serif";
        appearance.weather = (localStorage.getItem("weather") || "true") == "true";
        appearance.pie = (localStorage.getItem("pie") || "true") == "true";

        Object.assign(customtheme, JSON.parse(localStorage.getItem("customtheme") || '{"backgroundcolor":"#f9f9f9","backgroundimage":"","color":"#202124","settingsimagebrightness":"1","sidebarbackgroundcolor":"#f2f4f8","arcbackgroundcolor":"#e5e6eb"}'));

        sidebarOpened.value = (localStorage.getItem("sidebarOpened") || "false") == "true";

        school.value = localStorage.getItem("school") || "egan";

        quickLinks.value = JSON.parse(localStorage.getItem("quickLinks") || '[{"title":"PowerSchool","url":"https://powerschool.losaltos.k12.ca.us/public/"},{"title":"Classroom","url":"https://classroom.google.com/"}]');

        id.value = getCookie("id") || (localStorage.getItem("id") || Math.floor(Math.random() * 9999) + 1);
    }

    return { loadLocalStorageSettings };
}

export function useDisableTransitions() {
    let resizeTimer;

    function disableTransitions() {
        window.addEventListener("resize", () => {
            document.body.classList.add("disable-transitions");

            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                document.body.classList.remove("disable-transitions");
            }, 200);
        });
    }

    return { disableTransitions };
}

export function useDetectSaveSettings() {
    const appearance = useAppearance();
    const periods = usePeriods();
    const customtheme = useCustomtheme();
    const sidebarOpened = useSidebarOpened();
    const school = useSchool();
    const quickLinks = useQuickLinks();
    const id = useId();

    function detectSaveSettings() {
        window.addEventListener("beforeunload", () => {
            localStorage.setItem("theme", appearance.theme || "default-light");
            localStorage.setItem("font", appearance.font || "'Inter', sans-serif");
            localStorage.setItem("weather", appearance.weather);
            localStorage.setItem("pie", appearance.pie);

            localStorage.setItem("periods", JSON.stringify(periods.value));

            localStorage.setItem("customtheme", JSON.stringify(customtheme));
            
            localStorage.setItem("sidebarOpened", sidebarOpened.value);

            localStorage.setItem("school", school.value);

            localStorage.setItem("quickLinks", JSON.stringify(quickLinks.value));

            localStorage.setItem("id", id.value);
            document.cookie = "id=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
        });
    }

    return { detectSaveSettings };
}