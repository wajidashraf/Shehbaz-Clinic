import { render, screen, within } from "@testing-library/react";
import { createTranslator } from "next-intl";
import { describe, expect, it } from "vitest";
import { FeaturedDoctorSection } from "@/components/content/featured-doctor-section";
import en from "@/messages/en.json";
import ur from "@/messages/ur.json";

describe("FeaturedDoctorSection", () => {
  it.each([
    ["en", en, "Meet Your Dentist", "View All Dentists"],
    ["ur", ur, "اپنے ڈینٹسٹ سے ملیں", "تمام ڈینٹسٹ دیکھیں"],
  ] as const)(
    "renders the original featured panel and the other dentist cards in %s",
    (locale, messages, heading, directory) => {
      const t = createTranslator({ locale, messages, namespace: "Dentists" });
      render(<FeaturedDoctorSection locale={locale} t={(key) => t(key)} />);

      const section = screen.getByRole("region", { name: heading });
      expect(section).toHaveAttribute("id", "dentist");
      expect(
        within(section).getByRole("link", { name: directory }),
      ).toHaveAttribute("href", `/${locale}/dentists`);
      const cards = within(section).getAllByRole("article");
      expect(cards).toHaveLength(3);
      const featuredCard = within(cards[0]!);
      expect(
        featuredCard.getByRole("heading", {
          name: locale === "ur" ? "ڈاکٹر صوبیہ ذوالفقار" : "Dr. Sobia Zulfaqar",
        }),
      ).toBeVisible();
      expect(featuredCard.getByRole("img")).toHaveAttribute(
        "src",
        expect.stringContaining("featureDoctor.avif"),
      );
      expect(
        featuredCard.getByText(/BDS \(Punjab\) · RDS · C-Ortho · C-Endo/),
      ).toBeVisible();
      expect(
        featuredCard.getByText(
          locale === "ur"
            ? "ڈینٹل سرجن اور کلینک انچارج"
            : "Dental Surgeon & Clinic In-Charge",
        ),
      ).toBeVisible();
      expect(featuredCard.getByText("PM&DC — 13365-D")).toBeVisible();
      expect(featuredCard.getByText(/2012/)).toBeVisible();
      expect(
        featuredCard.getByRole("link", {
          name: locale === "ur" ? "مشاورت بک کریں" : "Book Consultation",
        }),
      ).toHaveAttribute("href", `/${locale}/book`);
      expect(featuredCard.getAllByRole("link")).toHaveLength(1);
      expect(
        within(cards[1]!).getByRole("heading", {
          name: locale === "ur" ? "ڈاکٹر آمنہ رؤف" : "Dr. Amna Rauf",
        }),
      ).toBeVisible();
      expect(
        within(cards[2]!).getByRole("heading", {
          name:
            locale === "ur"
              ? "ڈاکٹر رانا محمد عدنان"
              : "Dr. Rana Muhammad Adnan",
        }),
      ).toBeVisible();
      expect(
        within(cards[2]!).getByText(
          locale === "ur"
            ? "صرف اتوار · صبح 10:00 تا شام 5:00"
            : "Sunday only · 10:00 AM – 5:00 PM",
        ),
      ).toBeVisible();
      expect(
        within(cards[1]!).getByText(messages.Dentists.daily),
      ).toBeVisible();
    },
  );
});
