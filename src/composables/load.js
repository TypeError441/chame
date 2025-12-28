import notificationData from "../assets/notifications.json";

import { useAppearance, useCustomtheme, usePeriods, useSidebarOpened, useSchool, useQuickLinks, useId, useNotifications } from "../composables/settings";
import { useDefaultAppearance, useDefaultCustomtheme, useDefaultSchool, useDefaultPeriods, useDefaultQuickLinks } from "./default";
import { useCookies } from "../composables/cookie";

export function useLoadLocalStorageSettings() {
    const defaultAppearance = useDefaultAppearance();
    const defaultCustomtheme = useDefaultCustomtheme();
    const defaultPeriods = useDefaultPeriods();
    const defaultSchool = useDefaultSchool();
    const defaultQuickLinks = useDefaultQuickLinks();

    const appearance = useAppearance();
    const customtheme = useCustomtheme();
    const periods = usePeriods();
    const sidebarOpened = useSidebarOpened();
    const school = useSchool();
    const quickLinks = useQuickLinks();
    const id = useId();
    const notifications = useNotifications();
    const notificationNames = Object.keys(notificationData);
    const { getCookie, setCookie } = useCookies();

    function loadLocalStorageSettings() {
        appearance.theme = localStorage.getItem("theme") || defaultAppearance.theme;
        appearance.font = localStorage.getItem("font") || defaultAppearance.font;
        appearance.weather = localStorage.getItem("weather") || defaultAppearance.weather;
        appearance.pie = (localStorage.getItem("pie") || "true") == defaultAppearance.pie;
        appearance.newtabquicklinks = (localStorage.getItem("newtabquicklinks") || "false") == defaultAppearance.newtabquicklinks;
        appearance.piesize = Number(localStorage.getItem("piesize")) || defaultAppearance.piesize;
        appearance.notificationSide = localStorage.getItem("notificationSide") || defaultAppearance.notificationSide;
        appearance.feedbackButton = localStorage.getItem("feedbackButton") || defaultAppearance.feedbackButton;
        appearance.sidebarButton = localStorage.getItem("sidebarButton") || defaultAppearance.sidebarButton;

        Object.assign(customtheme, JSON.parse(localStorage.getItem("customtheme") || defaultCustomtheme));

        periods.value = defaultPeriods.value;

        sidebarOpened.value = (localStorage.getItem("sidebarOpened") || "false") == "true";

        school.value = localStorage.getItem("school") || defaultSchool.value;

        quickLinks.value = JSON.parse(localStorage.getItem("quickLinks")) || defaultQuickLinks;

        id.value = getCookie("id") || (localStorage.getItem("id") || Math.floor(Math.random() * 9999) + 1);
        
        notificationNames.filter(notificationName => !notificationData[notificationName].hidden).forEach(notificationName => {
            notifications[notificationName] = (localStorage.getItem(notificationName) || "0") == "1";
        });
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
    const notifications = useNotifications();
    const notificationNames = Object.keys(notificationData);

    function detectSaveSettings() {
        window.addEventListener("beforeunload", () => {
            localStorage.setItem("theme", appearance.theme);
            localStorage.setItem("font", appearance.font);
            localStorage.setItem("weather", appearance.weather);
            localStorage.setItem("pie", appearance.pie);
            localStorage.setItem("newtabquicklinks", appearance.newtabquicklinks);
            localStorage.setItem("piesize", appearance.piesize);
            localStorage.setItem("notificationSide", appearance.notificationSide);
            localStorage.setItem("feedbackButton", appearance.feedbackButton);
            localStorage.setItem("sidebarButton", appearance.sidebarButton);

            localStorage.setItem("periods", JSON.stringify(periods.value));

            localStorage.setItem("customtheme", JSON.stringify(customtheme));
            
            localStorage.setItem("sidebarOpened", sidebarOpened.value);

            localStorage.setItem("school", school.value);

            localStorage.setItem("quickLinks", JSON.stringify(quickLinks.value));

            localStorage.setItem("id", id.value);
            document.cookie = "id=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";

            notificationNames.filter(notificationName => !notificationData[notificationName].hidden).forEach(notificationName => {
                localStorage.setItem(notificationName, notifications[notificationName] ? 1 : 0);
            });
        });
    }

    return { detectSaveSettings };
}