import Image from "next/image";
import Link from "next/link";
import { FaTooth } from "react-icons/fa";
import {
  HiArrowLongLeft,
  HiArrowLongRight,
  HiCheck,
  HiOutlineAcademicCap,
  HiOutlineBuildingOffice2,
  HiOutlineCalendarDays,
  HiOutlineDocumentText,
} from "react-icons/hi2";
import { ButtonLink } from "@/components/ui/button-link";
import type { PublicDentist } from "@/content/public-dentists";
import type { Locale } from "@/i18n/config";
import type messages from "@/messages/en.json";

export type DentistTranslations = (
  key: keyof typeof messages.Dentists,
  values?: { name: string },
) => string;

type DentistCardProps = {
  dentist: PublicDentist;
  locale: Locale;
  t: DentistTranslations;
};

export function dentistProfilePath(locale: Locale, slug: string) {
  return `/${locale}/dentists/${slug}`;
}

export function DentistPortrait({
  person,
  locale,
  className,
  sizes,
}: {
  person: Pick<PublicDentist, "image" | "imageAlt">;
  locale: Locale;
  className: string;
  sizes: string;
}) {
  return (
    <div
      className={`relative isolate overflow-hidden rounded-xl bg-[var(--aqua)] ${className}`}
    >
      <Image
        alt={person.imageAlt[locale]}
        className="object-cover object-top"
        fill
        sizes={sizes}
        src={person.image}
      />
    </div>
  );
}

function Availability({
  availability,
  locale,
  t,
  stacked = false,
}: Pick<DentistCardProps, "locale" | "t"> & {
  availability: NonNullable<PublicDentist["availability"]>;
  stacked?: boolean;
}) {
  const hours = availability.hours?.[locale];

  return (
    <p className="flex items-center gap-2 rounded-xl bg-[var(--aqua)] px-3 py-2.5 text-sm font-extrabold text-[var(--primary-ink)]">
      <HiOutlineCalendarDays
        aria-hidden="true"
        className="size-5 shrink-0 text-[var(--teal-dark)]"
      />
      <span>
        {t(availability.days)}
        {hours &&
          (stacked ? (
            <span className="mt-0.5 block">{hours}</span>
          ) : (
            ` · ${hours}`
          ))}
      </span>
    </p>
  );
}

function Designation({ text }: { text: string }) {
  return (
    <p className="w-fit rounded-full bg-[var(--aqua)] px-3 py-1 text-sm leading-snug font-bold text-[var(--primary-ink)]">
      {text}
    </p>
  );
}

function Book({ locale, t }: Omit<DentistCardProps, "dentist">) {
  return (
    <ButtonLink
      className="w-full text-center"
      href={`/${locale}/book`}
      icon={<HiOutlineCalendarDays className="size-5" />}
      iconPosition="left"
    >
      {t("bookAppointment")}
    </ButtonLink>
  );
}

export function DentistTeamCard({
  dentist,
  locale,
  t,
  compact = false,
}: DentistCardProps & { compact?: boolean }) {
  const pairedCareItems = (dentist.pairedCareRows ?? 0) * 2;
  const careLayout = pairedCareItems
    ? "md:grid-cols-2 md:gap-x-3"
    : compact
      ? "md:flex md:flex-wrap md:gap-x-4"
      : "";

  return (
    <article className="flex h-full min-w-0 flex-col rounded-2xl border border-[var(--line)] bg-white p-4 shadow-[0_18px_32px_-25px_rgba(7,48,71,0.4)] sm:p-5">
      <div
        className={
          compact
            ? "grid grid-cols-[4rem_minmax(0,1fr)] items-start gap-x-3 gap-y-3 md:grid-cols-[clamp(5rem,28%,9rem)_minmax(0,1fr)] md:gap-x-5"
            : ""
        }
      >
        <DentistPortrait
          person={dentist}
          locale={locale}
          className={compact ? "aspect-square md:row-span-2" : "aspect-[16/10]"}
          sizes={
            compact
              ? "(min-width: 768px) 144px, 64px"
              : "(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          }
        />
        <div className={compact ? "contents md:block md:min-w-0" : "mt-4"}>
          <h3
            className={`text-lg leading-tight font-extrabold text-[var(--primary-ink)] sm:text-xl ${compact ? "min-w-0 self-center md:mb-2" : "mb-2"}`}
          >
            <bdi>{dentist.name[locale]}</bdi>
          </h3>
          <div className={compact ? "col-span-2" : undefined}>
            <Designation text={dentist.designation[locale]} />
            {dentist.qualifications && (
              <p className="mt-2.5 text-sm font-bold text-[var(--muted-text)]">
                <bdi>{dentist.qualifications[locale]}</bdi>
              </p>
            )}
          </div>
        </div>
        {dentist.areasOfCare?.length ? (
          <ul
            aria-label={t("focusAreas")}
            className={`grid gap-y-1.5 text-sm leading-relaxed text-[var(--primary-ink)] ${compact ? "col-span-2 md:col-span-1 md:col-start-2" : "mt-3"} ${careLayout}`}
            role="list"
          >
            {dentist.areasOfCare.map((area, index) => (
              <li
                className={`flex items-start gap-2 ${pairedCareItems && index >= pairedCareItems ? "md:col-span-full" : ""}`}
                key={area.en}
              >
                <HiCheck
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-[var(--teal-dark)]"
                />
                <span>{area[locale]}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      <div className="mt-auto pt-4">
        {dentist.availability && (
          <div className="mb-3">
            <Availability
              availability={dentist.availability}
              locale={locale}
              t={t}
            />
          </div>
        )}
        <div
          className={
            compact ? "grid grid-cols-1 gap-2 sm:grid-cols-2" : "grid gap-2"
          }
        >
          <Book locale={locale} t={t} />
          <ButtonLink
            className="w-full text-center"
            href={dentistProfilePath(locale, dentist.slug)}
            variant="secondary"
          >
            {t("viewProfile")}
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}

export function DentistSpotlight({
  dentist,
  locale,
  t,
  profile = false,
}: DentistCardProps & { profile?: boolean }) {
  const Heading = profile ? "h2" : "h3";
  const areasOfCare = dentist.areasOfCare ?? [];
  const availability = dentist.availability;
  const showSideBySide = areasOfCare.length > 0 && Boolean(availability);

  return (
    <article className="grid min-w-0 gap-6 rounded-[1.5rem] bg-[var(--primary-ink)] p-5 text-white shadow-[0_24px_48px_-29px_rgba(7,48,71,0.7)] sm:gap-8 sm:p-8 lg:grid-cols-[minmax(0,0.58fr)_minmax(0,1fr)] lg:items-center lg:p-9">
      <DentistPortrait
        person={dentist}
        locale={locale}
        className="aspect-[4/3] w-full lg:aspect-[5/6]"
        sizes="(min-width: 1024px) 420px, 100vw"
      />
      <div className="min-w-0">
        <Heading className="mb-3 text-3xl leading-tight font-extrabold tracking-tight text-balance sm:text-4xl lg:text-5xl">
          <bdi>{dentist.name[locale]}</bdi>
        </Heading>
        <Designation text={dentist.designation[locale]} />
        {(dentist.qualifications || dentist.registrationNumber) && (
          <dl className="mt-4 flex flex-wrap gap-x-5 gap-y-2.5 text-sm font-semibold text-white/95">
            {dentist.qualifications && (
              <div>
                <dt className="sr-only">{t("education")}</dt>
                <dd className="flex items-start gap-2.5">
                  <HiOutlineAcademicCap
                    aria-hidden="true"
                    className="size-5 shrink-0 text-[var(--aqua)]"
                  />
                  <bdi>{dentist.qualifications[locale]}</bdi>
                </dd>
              </div>
            )}
            {dentist.registrationNumber && (
              <div className="flex flex-wrap items-start gap-x-1.5 gap-y-1">
                <dt className="flex items-start gap-2.5">
                  <HiOutlineDocumentText
                    aria-hidden="true"
                    className="size-5 shrink-0 text-[var(--aqua)]"
                  />
                  {t("registration")}
                </dt>
                <dd>
                  <bdi>{dentist.registrationNumber}</bdi>
                </dd>
              </div>
            )}
          </dl>
        )}
        {dentist.experience && (
          <div className="mt-3 flex items-start gap-2.5">
            <HiOutlineBuildingOffice2
              aria-hidden="true"
              className="size-5 shrink-0 text-[var(--aqua)]"
            />
            <div>
              <h3 className="mb-0.5 text-sm font-extrabold">
                {t("experience")}
              </h3>
              <p className="text-sm leading-relaxed text-white/90">
                {dentist.experience[locale]}
              </p>
            </div>
          </div>
        )}
        <p className="mt-4 border-t border-white/20 pt-4 text-base leading-relaxed text-white/90">
          {dentist.introduction[locale]}
        </p>
        {(areasOfCare.length > 0 || availability) && (
          <div
            className={`mt-5 grid gap-5 ${showSideBySide ? "sm:grid-cols-2" : ""}`}
          >
            {areasOfCare.length > 0 && (
              <div>
                <h3 className="flex items-center gap-2.5 text-base font-extrabold">
                  <FaTooth
                    aria-hidden="true"
                    className="size-4 shrink-0 text-[var(--aqua)]"
                  />
                  {t("focusAreas")}
                </h3>
                <ul
                  className="mt-2 space-y-1.5 text-sm leading-relaxed text-white/90"
                  role="list"
                >
                  {areasOfCare.map((area) => (
                    <li className="flex items-start gap-2.5" key={area.en}>
                      <HiCheck
                        aria-hidden="true"
                        className="mt-0.5 size-4 shrink-0 text-[var(--line-strong)]"
                      />
                      <span>{area[locale]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {availability && (
              <div
                className={
                  showSideBySide
                    ? "border-t border-white/20 pt-4 sm:border-s sm:border-t-0 sm:ps-5 sm:pt-0"
                    : ""
                }
              >
                <h3 className="mb-2 flex items-center gap-2.5 text-base font-extrabold">
                  <HiOutlineCalendarDays
                    aria-hidden="true"
                    className="size-5 shrink-0 text-[var(--aqua)]"
                  />
                  {t("availability")}
                </h3>
                <Availability
                  availability={availability}
                  locale={locale}
                  t={t}
                  stacked
                />
              </div>
            )}
          </div>
        )}
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <Book locale={locale} t={t} />
          <Link
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-white/70 px-4 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-white/10 motion-reduce:transition-none"
            href={
              profile
                ? `/${locale}/dentists`
                : dentistProfilePath(locale, dentist.slug)
            }
          >
            {profile && (
              <HiArrowLongLeft
                aria-hidden="true"
                className="size-5 shrink-0 rtl:rotate-180"
              />
            )}
            {profile ? t("backToDirectory") : t("viewProfile")}
          </Link>
        </div>
      </div>
    </article>
  );
}

export function OtherDentalSpecialists({
  dentists,
  locale,
  t,
}: Omit<DentistCardProps, "dentist"> & { dentists: readonly PublicDentist[] }) {
  return (
    <section
      className="mt-9 sm:mt-12"
      aria-labelledby="other-dental-specialists"
    >
      <h2 className="mb-5 flex items-center gap-4 text-2xl leading-tight font-extrabold tracking-tight text-[var(--primary-ink)] after:h-px after:flex-1 after:bg-[var(--line-strong)] sm:text-3xl">
        <span id="other-dental-specialists">{t("otherSpecialists")}</span>
      </h2>
      <div className="grid gap-4 md:grid-cols-2">
        {dentists.map((dentist) => (
          <DentistTeamCard
            compact
            dentist={dentist}
            key={dentist.slug}
            locale={locale}
            t={t}
          />
        ))}
      </div>
      <div className="mt-5 text-center">
        <Link
          className="inline-flex min-h-11 items-center gap-2 rounded-lg px-2 font-extrabold text-[var(--teal-dark)] underline-offset-4 hover:underline"
          href={`/${locale}/dentists`}
        >
          {t("viewAllDentists")}
          <HiArrowLongRight
            aria-hidden="true"
            className="size-5 rtl:rotate-180"
          />
        </Link>
      </div>
    </section>
  );
}

export function DentistBanner({
  dentist,
  locale,
  t,
}: Omit<DentistCardProps, "dentist"> & { dentist?: PublicDentist }) {
  return (
    <section className="border-b border-[var(--line)] bg-[var(--aqua-light)]">
      <div className="mx-auto grid max-w-7xl items-center gap-5 px-5 py-9 sm:px-6 sm:py-11 md:grid-cols-[minmax(0,1fr)_minmax(0,0.62fr)] lg:px-8">
        <div>
          <p className="text-xs font-extrabold tracking-[0.16em] text-[var(--teal-dark)] uppercase">
            {t("directory")}
          </p>
          {dentist ? (
            <div className="mt-3">
              <nav
                aria-label={locale === "ur" ? "صفحے کا راستہ" : "Breadcrumb"}
              >
                <ol className="flex flex-wrap items-center gap-x-2 text-sm font-bold">
                  <li>
                    <Link
                      className="rounded text-[var(--teal-dark)] underline-offset-4 hover:underline"
                      href={`/${locale}/dentists`}
                    >
                      {t("directory")}
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page">
                    <bdi>{dentist.name[locale]}</bdi>
                  </li>
                </ol>
              </nav>
              <h1 className="mt-2 text-3xl leading-tight font-extrabold tracking-tight text-balance text-[var(--teal-dark)] sm:text-5xl">
                <bdi>{dentist.name[locale]}</bdi>
              </h1>
            </div>
          ) : (
            <h1 className="mt-3 text-4xl leading-tight font-extrabold tracking-tight text-balance text-[var(--primary-ink)] sm:text-5xl">
              {t("directoryTitle")}{" "}
              <span className="text-[var(--teal-dark)]">
                {t("directoryAccent")}
              </span>
            </h1>
          )}
          <p className="mt-3 max-w-xl leading-7 text-[var(--muted-text)]">
            {dentist
              ? t("profileDescription", {
                  name: `\u2068${dentist.name[locale]}\u2069`,
                })
              : t("directoryDescription")}
          </p>
        </div>
        <div className="relative hidden aspect-[5/2] overflow-hidden rounded-2xl bg-[var(--aqua)] md:block">
          <Image
            alt=""
            fill
            sizes="(min-width: 768px) 38vw, 1px"
            className="object-cover object-center"
            src="/images/demo/dentalRoom.avif"
          />
        </div>
      </div>
    </section>
  );
}
