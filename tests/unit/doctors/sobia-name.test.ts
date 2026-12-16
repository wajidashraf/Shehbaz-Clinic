import { describe, expect, it } from "vitest";
import { correctStoredSobiaName } from "@/modules/doctors/sobia-name";

describe("correctStoredSobiaName", () => {
  it("corrects existing records identified by the current or legacy doctor ID", () => {
    expect(
      correctStoredSobiaName("sobia-zulfiqar", {
        en: "Portrait of Dr. Sobia Zulfiqar",
        ur: "Dr. Sobia Zulfiqar",
      }),
    ).toEqual({
      en: "Portrait of Dr. Sobia Zulfaqar",
      ur: "ڈاکٹر صوبیہ ذوالفقار",
    });

    expect(
      correctStoredSobiaName("sobia-ahmad", {
        en: "Dr. Sobia Ahmad",
        ur: "ڈاکٹر صوبیہ احمد کی تصویر",
      }),
    ).toEqual({
      en: "Dr. Sobia Zulfaqar",
      ur: "ڈاکٹر صوبیہ ذوالفقار کی تصویر",
    });
  });

  it("preserves text for other doctors", () => {
    const text = { en: "Dr. Amna Rauf", ur: "ڈاکٹر آمنہ رؤف" };
    expect(correctStoredSobiaName("amna-baig", text)).toEqual(text);
  });
});
