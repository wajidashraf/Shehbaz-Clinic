import { render, screen, within } from "@testing-library/react";
import { createTranslator } from "next-intl";
import { describe, expect, it } from "vitest";
import { DoctorProfile } from "@/components/content/doctor-profile";
import { publicDentists } from "@/content/public-dentists";
import en from "@/messages/en.json";

const t = createTranslator({
  locale: "en",
  messages: en,
  namespace: "Dentists",
});

describe("DoctorProfile", () => {
  it.each(publicDentists)(
    "offers booking and the two other profiles for $slug",
    (doctor) => {
      render(<DoctorProfile doctor={doctor} locale="en" t={(key) => t(key)} />);
      const profile = screen.getAllByRole("article")[0]!;
      expect(
        within(profile).getByRole("heading", { name: doctor.name.en }),
      ).toBeVisible();
      expect(
        within(profile).getByRole("link", { name: "Book Appointment" }),
      ).toHaveAttribute("href", "/en/book");
      expect(
        within(profile).getByRole("link", { name: "Back to Dentists" }),
      ).toHaveAttribute("href", "/en/dentists");
      const sundayOnly = doctor.slug === "rana-muhammad-adnan";
      expect(
        within(profile).getByRole("heading", { name: "Clinic Availability" }),
      ).toBeVisible();
      expect(
        within(profile).getByText(sundayOnly ? "Sunday only" : "7 days a week"),
      ).toBeVisible();
      expect(within(profile).queryAllByText("10:00 AM – 5:00 PM")).toHaveLength(
        sundayOnly ? 1 : 0,
      );
      const other = screen.getByRole("region", {
        name: "Other Dental Specialists",
      });
      expect(within(other).getAllByRole("article")).toHaveLength(2);
      expect(
        within(other).queryByRole("heading", { name: doctor.name.en }),
      ).not.toBeInTheDocument();
      expect(
        screen.getByRole("region", { name: "Comprehensive Dental Care" }),
      ).toHaveTextContent("Explore services offered by Shahbaz Dental Clinic.");
    },
  );
});
