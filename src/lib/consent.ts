export const GA_TRACKING_ID = "G-W16X3LX653";
export const COOKIE_CONSENT_KEY = "cookie_consent";
export const OPEN_COOKIE_SETTINGS_EVENT = "daqem:open-cookie-settings";
export const CONSENT_CHANGED_EVENT = "daqem:consent-changed";

export type ConsentStatus = "accepted" | "declined" | "unset";

export function getConsentStatus(): ConsentStatus {
    if (typeof window === "undefined") return "unset";
    const stored = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    if (stored === "true") return "accepted";
    if (stored === "false") return "declined";
    return "unset";
}

function expireCookie(name: string): void {
    const hostname = window.location.hostname;
    const parts = hostname.split(".");
    const domains = [""];
    for (let i = 0; i < parts.length - 1; i++) {
        domains.push(`.${parts.slice(i).join(".")}`);
        domains.push(parts.slice(i).join("."));
    }
    const expired = "Thu, 01 Jan 1970 00:00:00 GMT";
    for (const domain of domains) {
        const domainAttr = domain ? `; domain=${domain}` : "";
        document.cookie = `${name}=; expires=${expired}; path=/${domainAttr}; SameSite=Lax`;
    }
}

export function clearAnalyticsCookies(): void {
    if (typeof document === "undefined") return;
    const cookies = document.cookie.split(";").map((c) => c.trim().split("=")[0]);
    for (const name of cookies) {
        if (name === "_ga" || name.startsWith("_ga_") || name === "_gid" || name.startsWith("_gat")) {
            expireCookie(name);
        }
    }
}

export function setAnalyticsConsent(accepted: boolean): void {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(COOKIE_CONSENT_KEY, accepted ? "true" : "false");

    const disableFlag = `ga-disable-${GA_TRACKING_ID}`;
    (window as unknown as Record<string, unknown>)[disableFlag] = !accepted;

    if (!accepted) {
        const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
        if (typeof gtag === "function") {
            gtag("consent", "update", {
                analytics_storage: "denied",
                ad_storage: "denied",
                ad_user_data: "denied",
                ad_personalization: "denied",
            });
        }
        document.getElementById("ga-script")?.remove();
        document.getElementById("ga-inline-script")?.remove();
        clearAnalyticsCookies();
    }

    window.dispatchEvent(new CustomEvent(CONSENT_CHANGED_EVENT, { detail: { accepted } }));
}

export function openCookieSettings(): void {
    if (typeof window === "undefined") return;
    window.dispatchEvent(new CustomEvent(OPEN_COOKIE_SETTINGS_EVENT));
}
