import Link from "@docusaurus/Link";
import { useEffect, useState } from "react";
import {
    CONSENT_CHANGED_EVENT,
    getConsentStatus,
    OPEN_COOKIE_SETTINGS_EVENT,
    openCookieSettings,
    setAnalyticsConsent,
    type ConsentStatus,
} from "../../lib/consent";
import ThemedButton from "../ui/themed-button";

export function CookieSettingsButton({
    label = "Manage Cookie Settings",
}: {
    label?: string;
}) {
    const [status, setStatus] = useState<ConsentStatus>("unset");

    useEffect(() => {
        const sync = () => setStatus(getConsentStatus());
        sync();
        window.addEventListener(CONSENT_CHANGED_EVENT, sync);
        return () => window.removeEventListener(CONSENT_CHANGED_EVENT, sync);
    }, []);

    return (
        <div className="my-4 flex flex-wrap items-center gap-4">
            <ThemedButton onClick={openCookieSettings}>{label}</ThemedButton>
            <span className="text-sm text-gray-300">
                Current analytics preference:{" "}
                <strong>
                    {status === "accepted"
                        ? "Accepted"
                        : status === "declined"
                          ? "Declined"
                          : "Not set"}
                </strong>
            </span>
        </div>
    );
}

export default function CookieConsentBanner() {
    const [isVisible, setIsVisible] = useState(false);
    const [status, setStatus] = useState<ConsentStatus>("unset");

    useEffect(() => {
        const current = getConsentStatus();
        setStatus(current);
        if (current === "unset") {
            setIsVisible(true);
        }

        const handleOpen = () => {
            setStatus(getConsentStatus());
            setIsVisible(true);
        };

        const handleDocumentClick = (event: MouseEvent) => {
            const target = event.target as HTMLElement | null;
            if (target?.closest("[data-open-cookie-settings]")) {
                event.preventDefault();
                handleOpen();
            }
        };

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape" && getConsentStatus() !== "unset") {
                setIsVisible(false);
            }
        };

        window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpen);
        document.addEventListener("click", handleDocumentClick);
        document.addEventListener("keydown", handleKeyDown);
        return () => {
            window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpen);
            document.removeEventListener("click", handleDocumentClick);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    const handleConsent = (accepted: boolean) => {
        setAnalyticsConsent(accepted);
        setStatus(accepted ? "accepted" : "declined");
        setIsVisible(false);
    };

    if (!isVisible) {
        return null;
    }

    return (
        <div
            role="dialog"
            aria-modal="false"
            aria-labelledby="cookie-consent-title"
            className="fixed left-0 right-0 bottom-0 z-1000 p-4 md:p-8"
        >
            <div className="mx-auto flex-col md:flex-row flex justify-between items-start md:items-center mc-card gap-6 max-w-5xl">
                <div className="space-y-2">
                    <h2 id="cookie-consent-title" className="m-0 text-lg font-bold text-white">
                        Cookie &amp; Analytics Preferences
                    </h2>
                    <p className="m-0 text-sm md:text-base">
                        We use optional analytics cookies (<strong>Google Analytics</strong>) only
                        with your consent to understand how visitors use the wiki. No advertising
                        cookies are used. Essential browser storage remembers this choice and caches
                        crafting assets. You can change or withdraw your consent at any time via{" "}
                        <strong>Cookie Settings</strong> in the footer. See our{" "}
                        <Link to="/privacy-policy">Privacy Policy</Link> for details.
                    </p>
                    {status !== "unset" && (
                        <p className="m-0 text-xs text-gray-300">
                            Current choice: <strong>{status === "accepted" ? "Analytics accepted" : "Analytics declined"}</strong>.
                            Declining withdraws consent and removes existing Google Analytics cookies.
                        </p>
                    )}
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                    <ThemedButton onClick={() => handleConsent(true)}>
                        Accept analytics
                    </ThemedButton>
                    <ThemedButton onClick={() => handleConsent(false)}>
                        Decline
                    </ThemedButton>
                </div>
            </div>
        </div>
    );
}
