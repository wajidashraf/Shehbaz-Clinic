import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import {
  DentistBanner,
  DentistPortrait,
  DentistTeamCard,
} from "@/components/content/public-dentist-team";
import { buildDentistMetadata } from "@/config/seo";
import { findDemoDentist } from "@/content/demo-content";
import { clinicLeadership, publicDentists } from "@/content/public-dentists";
import type { Locale } from "@/i18n/config";

type DentistsPageProps = { params: Promise<{ locale: Locale }> };

const clinicOwner = findDemoDentist("manzoor-shahbaz");
const leadershipCards = [
  { id: "clinic-leadership", ...clinicLeadership },
  ...(clinicOwner
    ? [
        {
          id: "clinic-owner",
          name: clinicOwner.name,
          designation: clinicOwner.title,
          introduction: clinicOwner.biography,
          image: clinicOwner.image,
          imageAlt: clinicOwner.imageAlt,
        },
      ]
    : []),
];

export async function generateMetadata({
  params,
}: DentistsPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Dentists" });
  return buildDentistMetadata(
    locale,
    "/dentists",
    t("directory"),
    t("directoryDescription"),
  );
}

export default async function DentistsPage({ params }: DentistsPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Dentists");
  return (
    <main id="main-content" className="bg-[var(--aqua-light)]">
      <DentistBanner locale={locale} t={t} />
      <div className="mx-auto max-w-7xl px-5 pt-8 pb-12 sm:px-6 sm:pt-11 sm:pb-16 lg:px-8">
        <section aria-labelledby="dental-specialists">
          <h2
            id="dental-specialists"
            className="mb-6 text-center text-2xl font-extrabold tracking-tight text-[var(--primary-ink)] sm:text-3xl"
          >
            {t("specialists")}
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {publicDentists.map((dentist) => (
              <DentistTeamCard
                dentist={dentist}
                key={dentist.slug}
                locale={locale}
                t={t}
              />
            ))}
          </div>
        </section>
        {leadershipCards.map((leader) => (
          <section
            key={leader.id}
            id={leader.id}
            aria-labelledby={`${leader.id}-name`}
            className="mt-8 grid items-center gap-6 rounded-[1.5rem] bg-[var(--primary-ink)] p-5 text-white sm:mt-10 sm:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)] sm:p-8"
          >
            <DentistPortrait
              person={leader}
              locale={locale}
              className="aspect-[4/3] sm:aspect-[5/4]"
              sizes="(min-width: 1280px) 360px, (min-width: 640px) 33vw, 100vw"
            />
            <div>
              <p className="text-xs font-extrabold tracking-[0.16em] text-[var(--aqua)] uppercase">
                {t("clinicLeadership")}
              </p>
              <h2
                id={`${leader.id}-name`}
                className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl"
              >
                <bdi>{leader.name[locale]}</bdi>
              </h2>
              <p className="mt-3 w-fit rounded-full bg-[var(--aqua)] px-3 py-1 text-sm font-bold text-[var(--primary-ink)]">
                {leader.designation[locale]}
              </p>
              <p className="mt-4 max-w-xl leading-7 text-white/90">
                {leader.introduction[locale]}
              </p>
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
