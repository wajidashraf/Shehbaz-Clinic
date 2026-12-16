import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound, permanentRedirect } from "next/navigation";
import { DoctorProfile } from "@/components/content/doctor-profile";
import {
  DentistBanner,
  dentistProfilePath,
} from "@/components/content/public-dentist-team";
import { buildDentistMetadata } from "@/config/seo";
import {
  featuredDentist,
  findPublicDentist,
  publicDentists,
} from "@/content/public-dentists";
import type { Locale } from "@/i18n/config";

type DoctorProfilePageProps = {
  params: Promise<{ doctorId: string; locale: Locale }>;
};

const previousSlugs = new Map([
  ["sobia-zulfiqar", featuredDentist.slug],
  ["sobia-ahmed", featuredDentist.slug],
  ["sobia-ahmad", featuredDentist.slug],
  ["amna-baig", "amna-rauf"],
]);

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...publicDentists.map((dentist) => dentist.slug),
    ...previousSlugs.keys(),
  ].map((doctorId) => ({ doctorId }));
}

export async function generateMetadata({
  params,
}: DoctorProfilePageProps): Promise<Metadata> {
  const { doctorId, locale } = await params;
  const doctor = findPublicDentist(doctorId);
  if (!doctor) return {};
  return buildDentistMetadata(
    locale,
    `/dentists/${doctor.slug}`,
    `${doctor.name[locale]} · ${doctor.designation[locale]}`,
    doctor.introduction[locale],
  );
}

export default async function DoctorProfilePage({
  params,
}: DoctorProfilePageProps) {
  const { doctorId, locale } = await params;
  const updatedSlug = previousSlugs.get(doctorId);
  if (updatedSlug) permanentRedirect(dentistProfilePath(locale, updatedSlug));
  const doctor = findPublicDentist(doctorId);
  if (!doctor) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("Dentists");

  return (
    <main id="main-content" className="bg-[var(--aqua-light)]">
      <DentistBanner dentist={doctor} locale={locale} t={t} />
      <DoctorProfile doctor={doctor} locale={locale} t={t} />
    </main>
  );
}
