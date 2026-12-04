import { useEffect, useRef } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Seo from "../components/Seo";
import Navbar from "../components/Navbar";
import { trackGtmEvent } from "../lib/analytics";
import { getLocalizedAlternates, getLocalizedPath, getLocaleFromPathname } from "../lib/localeRoutes";

export default function ThankYou() {
  const location = useLocation();
  const { t } = useTranslation();
  const locale = getLocaleFromPathname(location.pathname);
  const successfulSubmission = location.state?.thankYouAccess === true;
  const isPrerenderSnapshot = typeof window !== "undefined" && window.__PUTZELF_PRERENDER__ === true;
  const bookingId = successfulSubmission ? location.state?.bookingId : null;
  const conversion = successfulSubmission ? location.state?.conversion : null;
  const eventSent = useRef(false);

  useEffect(() => {
    if (!successfulSubmission || eventSent.current) return;
    const dedupeKey = `putzelf:kontakt_gesendet:${location.key}`;

    const sendConversion = () => {
      if (eventSent.current) return;

      try {
        if (window.sessionStorage.getItem(dedupeKey)) {
          eventSent.current = true;
          return;
        }
      } catch (_) {
        // The ref still prevents duplicate pushes during this mounted page view.
      }

      const eventParams = {};
      if (["Graz", "Wien"].includes(conversion?.standort)) {
        eventParams.standort = conversion.standort;
      }
      if (["kontakt", "booking"].includes(conversion?.formular)) {
        eventParams.formular = conversion.formular;
      }

      // GTM only receives this conversion after marketing consent. If consent
      // is granted on the thank-you page, the listener below sends it then.
      if (!trackGtmEvent("kontakt_gesendet", eventParams)) return;

      eventSent.current = true;
      try {
        window.sessionStorage.setItem(dedupeKey, "1");
      } catch (_) {}
    };

    sendConversion();
    window.addEventListener("consentChanged", sendConversion);
    return () => window.removeEventListener("consentChanged", sendConversion);
  }, [conversion, location.key, successfulSubmission]);

  if (!successfulSubmission && !isPrerenderSnapshot) {
    return <Navigate to={getLocalizedPath(locale, "home")} replace />;
  }

  return (
    <>
      <Navbar />
      <Seo
        title={t("thankYou.seoTitle")}
        description={t("thankYou.seoDescription")}
        path={getLocalizedPath(locale, "thankYou")}
        lang={locale}
        alternates={getLocalizedAlternates(location.pathname)}
        xDefaultPath={getLocalizedPath("de", "thankYou")}
        noindex
      />
      <main className="min-h-[calc(100vh-80px)] flex items-center justify-center px-6 py-16 bg-gradient-to-b from-white via-slate-50 to-[#eaf9fc]">
        <div className="w-full max-w-2xl text-center">
          <div className="relative mx-auto mb-8 flex h-48 w-48 items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-[#dff6fa]" />
            <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full bg-white text-5xl font-bold text-[#0097b2] shadow-sm">
              <span aria-hidden="true">✓</span>
              <span className="absolute -right-7 -top-5 text-2xl" aria-hidden="true">✨</span>
            </div>
            <span className="absolute -bottom-3 -left-8 text-xl" aria-hidden="true">🫧</span>
            <span className="absolute -right-2 top-5 rotate-12 text-4xl" aria-hidden="true">🧽</span>
          </div>

          <h1 className="mb-4 text-3xl font-extrabold text-slate-900 md:text-4xl">
            {successfulSubmission ? t("thankYou.title") : t("thankYou.unavailableTitle")}
          </h1>

          <p className="mx-auto mb-6 max-w-xl text-lg leading-relaxed text-slate-600">
            {successfulSubmission ? t("thankYou.message") : t("thankYou.unavailableMessage")}
          </p>

          {bookingId ? (
            <p className="mb-8 text-sm text-slate-500">
              {t("thankYou.bookingId", { id: bookingId })}
            </p>
          ) : null}

          <Link
            to={getLocalizedPath(locale, "home")}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0097b2] px-6 py-3 font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#007f96] hover:shadow-md"
          >
            <span aria-hidden="true">←</span>
            {t("common.backToHome")}
          </Link>
        </div>
      </main>
    </>
  );
}
