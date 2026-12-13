import type { LocalizedText } from "@/content/demo-content";

export type PublicDentist = Readonly<{
  slug: string;
  name: LocalizedText;
  designation: LocalizedText;
  introduction: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  qualifications?: LocalizedText;
  registrationNumber?: string;
  areasOfCare?: readonly LocalizedText[];
  experience?: LocalizedText;
  availability?: Readonly<{
    days: "daily" | "sundayOnly";
    hours?: LocalizedText;
  }>;
}>;

export const sobiaPracticeStartYear = 2015;

export const featuredDentist: PublicDentist = {
  slug: "sobia-ahmed",
  name: { en: "Dr. Sobia Ahmed", ur: "ڈاکٹر صوبیہ احمد" },
  designation: { en: "Dental Surgeon", ur: "ڈینٹل سرجن" },
  introduction: {
    en: "Dr. Sobia Ahmed is a dental surgeon at Shahbaz Dental Clinic. You can request a visit through the clinic’s appointment form.",
    ur: "ڈاکٹر صوبیہ احمد شہباز ڈینٹل کلینک میں ڈینٹل سرجن ہیں۔ آپ کلینک کے اپائنٹمنٹ فارم کے ذریعے ملاقات کی درخواست کر سکتے ہیں۔",
  },
  image: "/images/dentists/doctor-sobia-ahmed.png",
  imageAlt: {
    en: "Illustrated portrait of Dr. Sobia Ahmed",
    ur: "ڈاکٹر صوبیہ احمد کا خاکہ",
  },
  qualifications: { en: "BDS (Punjab) · RDS", ur: "BDS (Punjab) · RDS" },
  registrationNumber: "13365-D",
  areasOfCare: [
    { en: "Braces", ur: "بریسز" },
    { en: "Aligners", ur: "الائنرز" },
    { en: "Root canal treatment", ur: "روٹ کینال کا علاج" },
  ],
  experience: {
    en: `Practicing since ${sobiaPracticeStartYear}. Former house surgeon at Punjab Dental Hospital, Lahore.`,
    ur: `${sobiaPracticeStartYear} سے پریکٹس کر رہی ہیں۔ پنجاب ڈینٹل ہسپتال، لاہور میں سابق ہاؤس سرجن۔`,
  },
  availability: { days: "daily" },
};

export const publicDentists: readonly PublicDentist[] = [
  featuredDentist,
  {
    slug: "amna-rauf",
    name: { en: "Dr. Amna Rauf", ur: "ڈاکٹر آمنہ رؤف" },
    designation: { en: "Dental Surgeon", ur: "ڈینٹل سرجن" },
    introduction: {
      en: "Dr. Amna Rauf is a dental surgeon on the team at Shahbaz Dental Clinic.",
      ur: "ڈاکٹر آمنہ رؤف شہباز ڈینٹل کلینک کی ٹیم میں ڈینٹل سرجن ہیں۔",
    },
    image: "/images/dentists/doctor-amna-rauf.png",
    imageAlt: {
      en: "Illustrated portrait of Dr. Amna Rauf",
      ur: "ڈاکٹر آمنہ رؤف کا خاکہ",
    },
    qualifications: {
      en: "BDS (Punjab) · RDS · FCPS Part I",
      ur: "BDS (Punjab) · RDS · FCPS Part I",
    },
    registrationNumber: "13463-D",
    areasOfCare: [
      { en: "General dental care", ur: "دانتوں کی عمومی نگہداشت" },
      { en: "Dental check-ups", ur: "دانتوں کا معائنہ" },
      { en: "Treatment planning", ur: "علاج کی منصوبہ بندی" },
    ],
    experience: {
      en: "Former house surgeon at Sharif Medical and Dental College, Lahore.",
      ur: "شریف میڈیکل اینڈ ڈینٹل کالج، لاہور میں سابق ہاؤس سرجن۔",
    },
    availability: { days: "daily" },
  },
  {
    slug: "rana-muhammad-adnan",
    name: { en: "Dr. Rana Muhammad Adnan", ur: "ڈاکٹر رانا محمد عدنان" },
    designation: {
      en: "Consultant Oral & Maxillofacial Surgeon",
      ur: "منہ، جبڑے اور چہرے کے کنسلٹنٹ سرجن",
    },
    introduction: {
      en: "Dr. Rana Muhammad Adnan is the clinic’s oral and maxillofacial surgeon. He sees patients at the clinic on Sundays.",
      ur: "ڈاکٹر رانا محمد عدنان کلینک میں منہ، جبڑے اور چہرے کے سرجن ہیں۔ وہ اتوار کو کلینک میں مریضوں کو دیکھتے ہیں۔",
    },
    image: "/images/dentists/doctor-rana-adnan.png",
    imageAlt: {
      en: "Illustrated portrait of Dr. Rana Muhammad Adnan",
      ur: "ڈاکٹر رانا محمد عدنان کا خاکہ",
    },
    qualifications: { en: "BDS · MDS", ur: "BDS · MDS" },
    registrationNumber: "10972-D",
    areasOfCare: [
      { en: "Jaw fracture care", ur: "جبڑے کی ہڈی کے فریکچر کا علاج" },
      { en: "Oral and jaw growths", ur: "منہ اور جبڑے کی رسولیوں کا علاج" },
      { en: "Dental implants", ur: "ڈینٹل امپلانٹس" },
      { en: "Corrective jaw procedures", ur: "جبڑے کی اصلاح کے طریقۂ علاج" },
      { en: "Trigeminal neuralgia care", ur: "ٹرائی جیمینل نیورالجیا کا علاج" },
    ],
    experience: {
      en: "Consultant in oral and maxillofacial surgery · King Edward Medical University and Mayo Hospital, Lahore",
      ur: "منہ، جبڑے اور چہرے کی سرجری کے کنسلٹنٹ · کنگ ایڈورڈ میڈیکل یونیورسٹی اور میو ہسپتال، لاہور",
    },
    availability: {
      days: "sundayOnly",
      hours: { en: "10:00 AM – 5:00 PM", ur: "صبح 10:00 تا شام 5:00" },
    },
  },
];

export const clinicLeadership = {
  name: { en: "Dr. Ahmed Shahbaz", ur: "ڈاکٹر احمد شہباز" },
  designation: { en: "Managing Director", ur: "منیجنگ ڈائریکٹر" },
  introduction: {
    en: "Dr. Ahmed Shahbaz leads Shahbaz Dental Clinic, with a focus on quality patient care and a welcoming experience for every visitor.",
    ur: "ڈاکٹر احمد شہباز کلینک کی قیادت کرتے ہیں اور معیاری نگہداشت اور ہر مریض کے لیے خوش آمدید کہنے والے ماحول پر توجہ دیتے ہیں۔",
  },
  image: "/images/dentists/Ahmad.png",
  imageAlt: {
    en: "Clinic leadership illustration",
    ur: "کلینک کی قیادت کا خاکہ",
  },
};

export function findPublicDentist(slug: string) {
  return publicDentists.find((dentist) => dentist.slug === slug);
}
