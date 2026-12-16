import { canonicalDoctorId } from "./legacy-doctor-id";
import type { DoctorLocalizedText } from "./doctor.types";

export const sobiaDoctorId = "sobia-zulfiqar";

export const sobiaName: DoctorLocalizedText = {
  en: "Dr. Sobia Zulfaqar",
  ur: "ڈاکٹر صوبیہ ذوالفقار",
};

const englishName =
  /(?:\bDr\.?\s+)?\bSobia\s+(?:Ahmad|Ahmed|Zulfiqar|Zulfaqar)\b/gi;
const urduName = /(?:ڈاکٹر\s+)?صوبیہ\s+(?:احمد|ذو\s?الفقار)/g;

export function correctStoredSobiaName(
  doctorId: string,
  text: DoctorLocalizedText,
): DoctorLocalizedText {
  if (canonicalDoctorId(doctorId) !== sobiaDoctorId) return { ...text };

  return {
    en: (text?.en ?? "").replace(englishName, sobiaName.en),
    ur: (text?.ur ?? "")
      .replace(urduName, sobiaName.ur)
      .replace(englishName, sobiaName.ur),
  };
}
