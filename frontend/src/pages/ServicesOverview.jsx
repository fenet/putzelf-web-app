import React from "react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import Navbar, { Unternehmen } from "../components/Navbar";
import Footer from "../components/Footer";
import { getLocalizedAlternates, getLocalizedPath, getLocaleFromPathname } from "../lib/localeRoutes";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";
import {
  Briefcase,
  ChevronRight,
  Building2,
  Store,
  Sparkles,
  CheckCircle2,
  Hammer,
} from "lucide-react";



export default function ServicesOverview() {
  const location = useLocation();
  const locale = getLocaleFromPathname(location.pathname);
  const { t } = useTranslation();
  const iconMap = {
    businessMaintenance: Building2,
    businessDeep: CheckCircle2,
    businessStaircase: Briefcase,
    businessConstruction: Hammer,
    businessWindow: Sparkles,
    businessIndustrial: Store,
  };

  return (
    <>
      <Navbar />
      <main className="max-w-6xl mx-auto px-6 py-12">
      <Seo
        title={t("services.overview.seoTitle")}
        description={t("services.overview.seoDescription")}
        path={getLocalizedPath(locale, "servicesOverview")}
        lang={locale}
        alternates={getLocalizedAlternates(location.pathname)}
        xDefaultPath={getLocalizedPath("de", "servicesOverview")}
      />

      

      <header className="mb-8">
        <div className="rounded-2xl bg-gradient-to-r from-[#fff7ed] via-white to-white border border-transparent shadow-sm p-6 md:p-8 flex flex-col md:flex-row items-center gap-6">
          <div className="flex-1">
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900">{t(`services.overview.title`)}</h1>
            <p className="mt-3 text-slate-700 max-w-2xl">{t(`services.overview.subtitle`)}</p>
            <div className="mt-4">
              <Link to={getLocalizedPath(locale, "booking")} className="inline-block bg-[#0097b2] text-white px-4 py-2 rounded-lg font-semibold shadow-md hover:bg-[#007f95]">{t("nav.book")}</Link>
            </div>
          </div>
          <div className="w-48 h-48 hidden md:flex items-center justify-center bg-slate-100 rounded-lg border border-slate-200">
            {/* decorative area - keep simple to match site */}
            <Building2 className="w-12 h-12 text-[#0097b2]" />
          </div>
        </div>
      </header>

      <section className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
        {Unternehmen.map((service) => {
          const raw = t("services.overview.cards", { returnObjects: true }) || [];
          const card = raw.find((item) => item.key === service.key) || {};
          const Icon = iconMap[service.key] || Briefcase;
          return (
            <Link
              key={service.key}
              to={getLocalizedPath(locale, service.key)}
              className="group block rounded-xl border border-slate-200 bg-white p-5 transition-transform hover:-translate-y-1 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#0097b2]"
            >
              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-[#0097b2]">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h2 className="text-lg font-semibold text-slate-800">{card.title || t(`nav.${service.key}`)}</h2>
                  <p className="mt-1 text-sm text-slate-600">{card.desc || ""}</p>
                </div>
                <ChevronRight className="mt-1 h-5 w-5 text-slate-400 transition group-hover:text-[#0097b2]" />
              </div>
            </Link>
          );
        })}
      </section>

      <section className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6">
        <h2 className="text-2xl font-semibold">{t("landingAlternative.locations.title")}</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link to={getLocalizedPath(locale, "cityVienna")} className="rounded-lg bg-white px-4 py-3 font-medium text-slate-800 ring-1 ring-slate-200 hover:text-[#0097b2]">
            {t("landingAlternative.locations.vienna")}
          </Link>
          <Link to={getLocalizedPath(locale, "cityGraz")} className="rounded-lg bg-white px-4 py-3 font-medium text-slate-800 ring-1 ring-slate-200 hover:text-[#0097b2]">
            {t("landingAlternative.locations.graz")}
          </Link>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold">{t('services.overview.whoForTitle')}</h2>
        <p className="mt-3 text-slate-700">{t('services.overview.whoForText')}</p>
      </section>

      <section className="mt-8">
        <h3 className="text-xl font-semibold">{t('services.overview.challengesTitle')}</h3>
        <ul className="mt-3 list-disc list-inside text-slate-700">
          {(() => {
            const raw = t('services.overview.challenges', { returnObjects: true });
            const items = Array.isArray(raw) ? raw : [];
            return items.map((it) => <li key={it}>{it}</li>);
          })()}
        </ul>
      </section>

      <section className="mt-8">
        <h3 className="text-xl font-semibold">{t('services.overview.approachTitle')}</h3>
        <ul className="mt-3 list-disc list-inside text-slate-700">
          {(() => {
            const raw = t('services.overview.approach', { returnObjects: true });
            const items = Array.isArray(raw) ? raw : [];
            return items.map((it) => <li key={it}>{it}</li>);
          })()}
        </ul>
      </section>

      <section className="mt-8 grid md:grid-cols-2 gap-6">
        <div>
          <h4 className="text-lg font-semibold">{t('services.overview.benefitsTitle')}</h4>
          <ul className="mt-3 list-disc list-inside text-slate-700">
            {(() => {
              const raw = t('services.overview.benefits', { returnObjects: true });
              const items = Array.isArray(raw) ? raw : [];
              return items.map((it) => <li key={it}>{it}</li>);
            })()}
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-semibold">{t('services.overview.includedTitle')}</h4>
          <ul className="mt-3 list-disc list-inside text-slate-700">
            {(() => {
              const raw = t('services.overview.included', { returnObjects: true });
              const items = Array.isArray(raw) ? raw : [];
              return items.map((it) => <li key={it}>{it}</li>);
            })()}
          </ul>
        </div>
      </section>

      <section className="mt-10">
        <p className="text-slate-800 font-medium">{t('services.overview.conclusion')}</p>
      </section>

      </main>
      <Footer />
    </>
  );
}
