import {
  HiOutlineSparkles,
  HiOutlineShieldCheck,
  HiOutlineHeart,
  HiOutlinePlusCircle,
} from "react-icons/hi2";
import {
  DentistSpotlight,
  OtherDentalSpecialists,
  type DentistTranslations,
} from "@/components/content/public-dentist-team";
import { demoServices } from "@/content/demo-content";
import { publicDentists, type PublicDentist } from "@/content/public-dentists";
import type { Locale } from "@/i18n/config";

const highlightIcons = {
  "check-up": HiOutlineShieldCheck,
  cleaning: HiOutlineSparkles,
  filling: HiOutlinePlusCircle,
  "root-canal": HiOutlineHeart,
};

export function DoctorProfile({
  doctor,
  locale,
  t,
}: {
  doctor: PublicDentist;
  locale: Locale;
  t: DentistTranslations;
}) {
  return (
    <div
      className="mx-auto max-w-7xl px-5 pt-7 pb-12 sm:px-6 sm:pt-10 sm:pb-16 lg:px-8"
      data-testid="doctor-profile"
    >
      <DentistSpotlight dentist={doctor} locale={locale} profile t={t} />
      <section
        className="mt-6 rounded-2xl border border-[var(--line)] bg-white p-5 sm:p-7"
        aria-labelledby="dental-service-highlights"
      >
        <p className="text-xs font-extrabold tracking-[0.16em] text-[var(--teal-dark)] uppercase">
          {t("serviceHighlights")}
        </p>
        <h2
          id="dental-service-highlights"
          className="mt-2 text-2xl font-extrabold tracking-tight text-[var(--primary-ink)] sm:text-3xl"
        >
          {t("serviceHighlightsTitle")}
        </h2>
        <p className="mt-2 text-sm text-[var(--muted-text)]">
          {t("serviceHighlightsDescription")}
        </p>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {demoServices.map((service) => {
            const Icon =
              highlightIcons[service.id as keyof typeof highlightIcons];
            if (!Icon) return null;
            return (
              <li
                className="flex items-center gap-3 rounded-xl bg-[var(--aqua-light)] p-3 text-sm font-extrabold text-[var(--primary-ink)]"
                key={service.id}
              >
                <Icon
                  aria-hidden="true"
                  className="size-6 shrink-0 text-[var(--teal-dark)]"
                />
                {service.name[locale]}
              </li>
            );
          })}
        </ul>
      </section>
      <OtherDentalSpecialists
        dentists={publicDentists.filter(
          (dentist) => dentist.slug !== doctor.slug,
        )}
        locale={locale}
        t={t}
      />
    </div>
  );
}
