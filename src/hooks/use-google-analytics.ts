import { useLocation } from "@docusaurus/router";
import { useEffect, useState } from "react";
import {
    CONSENT_CHANGED_EVENT,
    GA_TRACKING_ID,
    getConsentStatus,
} from "../lib/consent";

declare global {
    interface Window {
        dataLayer?: unknown[];
        gtag?: (...args: unknown[]) => void;
    }
}

function ensureGtagLoaded(): void {
    (window as unknown as Record<string, unknown>)[`ga-disable-${GA_TRACKING_ID}`] = false;

    if (!document.getElementById("ga-inline-script")) {
        const inlineScript = document.createElement("script");
        inlineScript.id = "ga-inline-script";
        inlineScript.innerHTML = `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('consent', 'default', {
                ad_storage: 'denied',
                ad_user_data: 'denied',
                ad_personalization: 'denied',
                analytics_storage: 'granted'
            });
            gtag('js', new Date());
            gtag('config', '${GA_TRACKING_ID}', {
                anonymize_ip: true,
                send_page_view: false,
                allow_google_signals: false,
                allow_ad_personalization_signals: false
            });
        `;
        document.head.appendChild(inlineScript);
    } else if (typeof window.gtag === "function") {
        window.gtag("consent", "update", {
            analytics_storage: "granted",
            ad_storage: "denied",
            ad_user_data: "denied",
            ad_personalization: "denied",
        });
    }

    if (!document.getElementById("ga-script")) {
        const script = document.createElement("script");
        script.id = "ga-script";
        script.async = true;
        script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`;
        document.head.appendChild(script);
    }
}

export const useGoogleAnalytics = () => {
    const location = useLocation();
    const [consentAccepted, setConsentAccepted] = useState(false);

    useEffect(() => {
        const sync = () => {
            const accepted = getConsentStatus() === "accepted";
            setConsentAccepted(accepted);
            if (accepted) {
                ensureGtagLoaded();
            }
        };

        sync();
        window.addEventListener(CONSENT_CHANGED_EVENT, sync);
        return () => window.removeEventListener(CONSENT_CHANGED_EVENT, sync);
    }, []);

    useEffect(() => {
        if (!consentAccepted || typeof window.gtag !== "function") {
            return;
        }

        const timer = window.setTimeout(() => {
            if (getConsentStatus() === "accepted" && typeof window.gtag === "function") {
                window.gtag("event", "page_view", {
                    page_path: location.pathname + location.search + location.hash,
                    page_title: document.title,
                });
            }
        }, 100);

        return () => window.clearTimeout(timer);
    }, [consentAccepted, location.pathname, location.search, location.hash]);
};
