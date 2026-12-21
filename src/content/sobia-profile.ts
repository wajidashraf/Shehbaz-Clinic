import { sobiaName } from "@/modules/doctors/sobia-name";

export const sobiaPracticeStartYear = 2012;

export const sobiaProfile = {
  designation: {
    en: "Dental Surgeon & Clinic In-Charge",
    ur: "ڈینٹل سرجن اور کلینک انچارج",
  },
  qualifications: {
    en: "BDS (Punjab) · RDS · C-Ortho · C-Endo (Braces / Aligners)",
    ur: "BDS (Punjab) · RDS · C-Ortho · C-Endo (بریسز / الائنرز)",
  },
  registrationNumber: "13365-D",
  formerRole: {
    en: "Former House Surgeon at Punjab Dental Hospital, Lahore.",
    ur: "پنجاب ڈینٹل ہسپتال، لاہور میں سابق ہاؤس سرجن۔",
  },
  introduction: {
    en: `${sobiaName.en} is a dental surgeon and clinic in-charge at Shahbaz Dental Clinic. She provides orthodontic, endodontic, restorative, cosmetic, and preventive dental care.`,
    ur: `${sobiaName.ur} شہباز ڈینٹل کلینک میں ڈینٹل سرجن اور کلینک انچارج ہیں۔ وہ دانتوں کی ترتیب، جڑوں کے علاج، بحالی، خوبصورتی اور حفاظتی نگہداشت کی خدمات فراہم کرتی ہیں۔`,
  },
  areasOfCare: [
    { en: "General dental care", ur: "دانتوں کی عمومی نگہداشت" },
    { en: "Dental check-ups", ur: "دانتوں کا معائنہ" },
    { en: "Dental crowns", ur: "دانتوں کے کراؤن" },
    { en: "Teeth whitening", ur: "دانتوں کی سفیدی" },
    { en: "Braces & clear aligners", ur: "بریسز اور شفاف الائنرز" },
    { en: "Root canal treatment (RCT)", ur: "روٹ کینال کا علاج" },
    { en: "Composite restorations", ur: "کمپوزٹ سے دانتوں کی بحالی" },
    {
      en: "Light-cured fillings ( Laser filling )",
      ur: "روشنی سے سخت ہونے والی فلنگ (لیزر فلنگ)",
    },
    { en: "Scaling & polishing", ur: "اسکیلنگ اور پالش" },
  ],
} as const;
