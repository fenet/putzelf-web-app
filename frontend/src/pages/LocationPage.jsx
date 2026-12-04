import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { MapPin } from "lucide-react";
import Seo from "../components/Seo";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { getLocalizedAlternates, getLocalizedPath, getLocaleFromPathname, getRouteKeyFromPathname } from "../lib/localeRoutes";
import { schemaIds } from "../lib/seoStructuredData";

const serviceKeys = [
  "businessMaintenance",
  "businessDeep",
  "businessStaircase",
  "businessConstruction",
  "businessWindow",
  "businessIndustrial",
];

export default function LocationPage() {
  const location = useLocation();
  const locale = getLocaleFromPathname(location.pathname);
  const routeKey = getRouteKeyFromPathname(location.pathname)?.key;
  const city = routeKey === "cityGraz" ? "graz" : "vienna";
  const { t } = useTranslation();
  const content = t(`locationsPage.${city}`, { returnObjects: true });
  const canonicalPath = getLocalizedPath(locale, routeKey);
  const localBusinessId = city === "graz" ? schemaIds.grazBranch : schemaIds.localBusiness;

  return (
    <>
      <Navbar />
      <Seo
        title={content.metaTitle}
        description={content.metaDescription}
        path={canonicalPath}
        lang={locale}
        alternates={getLocalizedAlternates(location.pathname)}
        xDefaultPath={getLocalizedPath("de", routeKey)}
        mainEntityId={localBusinessId}
        aboutId={localBusinessId}
        breadcrumbs={[
          { name: t("services.ui.home"), url: getLocalizedPath(locale, "home") },
          { name: t("nav.services"), url: getLocalizedPath(locale, "servicesOverview") },
          { name: content.breadcrumbName, url: canonicalPath },
        ]}
      />

      <main className="bg-[#f5f4f1] text-slate-900">
        <nav aria-label={t("services.ui.breadcrumb")} className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
            <li><Link to={getLocalizedPath(locale, "home")} className="hover:text-[#0097b2]">{t("services.ui.home")}</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link to={getLocalizedPath(locale, "servicesOverview")} className="hover:text-[#0097b2]">{t("nav.services")}</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-medium text-slate-700">{content.breadcrumbName}</li>
          </ol>
        </nav>

        <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-16">
          <div className="flex flex-col justify-center">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-800">{content.eyebrow}</p>
            <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-[-0.05em] text-slate-900 sm:text-5xl">{content.heading}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">{content.intro}</p>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">{content.coverage}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to={getLocalizedPath(locale, "booking")} className="rounded-xl bg-[#0097b2] px-5 py-3 font-semibold text-white transition hover:bg-[#007f95]">{content.inquiryCta}</Link>
              <Link to={getLocalizedPath(locale, "contact")} className="rounded-xl border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-800 transition hover:border-cyan-700 hover:text-cyan-800">{content.contactCta}</Link>
            </div>
          </div>

          <section aria-labelledby="location-address-heading" className="self-center rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cyan-50 text-cyan-800">
              <MapPin className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 id="location-address-heading" className="mt-5 text-2xl font-semibold tracking-tight">{content.locationHeading}</h2>
            <p className="mt-2 font-medium text-cyan-800">{content.locationType}</p>
            <address className="mt-4 not-italic text-lg leading-8 text-slate-700">
              {content.streetAddress}<br />
              {content.postalAddress}<br />
              {content.country}
            </address>
            <a href={`mailto:${content.email}`} className="mt-5 inline-block font-medium text-cyan-800 underline underline-offset-4 hover:text-cyan-950">{content.email}</a>
          </section>
        </section>

        <section className="border-y border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
            <h2 className="text-3xl font-semibold tracking-tight">{content.servicesHeading}</h2>
            <p className="mt-3 max-w-3xl leading-7 text-slate-600">{content.servicesIntro}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {serviceKeys.map((key) => (
                <Link key={key} to={getLocalizedPath(locale, key)} className="rounded-2xl border border-slate-200 bg-[#f8f9f8] p-5 transition hover:border-cyan-300 hover:bg-cyan-50/50 focus:outline-none focus:ring-2 focus:ring-cyan-700">
                  <h3 className="text-lg font-semibold text-slate-900">{t(`nav.${key}`)}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{content.serviceDescriptions[key]}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <h2 className="text-3xl font-semibold tracking-tight">{content.processHeading}</h2>
          <ol className="mt-7 grid gap-4 md:grid-cols-3">
            {content.processSteps.map((step, index) => (
              <li key={step} className="rounded-2xl border border-slate-200 bg-white p-5">
                <span className="text-sm font-semibold tracking-[0.16em] text-cyan-800">{String(index + 1).padStart(2, "0")}</span>
                <p className="mt-3 font-medium leading-6 text-slate-800">{step}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="bg-[#0b2f39] text-white">
          <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-12 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
            <div>
              <h2 className="text-2xl font-semibold">{content.contactHeading}</h2>
              <p className="mt-2 max-w-2xl text-slate-200">{content.contactText}</p>
              <a href="tel:+436766300167" className="mt-3 inline-block font-medium text-cyan-100 underline underline-offset-4">+43 676 630 01 67</a>
            </div>
            <Link to={getLocalizedPath(locale, "contact")} className="inline-flex shrink-0 items-center justify-center rounded-xl bg-white px-5 py-3 font-semibold text-slate-900 transition hover:bg-cyan-50">{content.contactCta}</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
