import { expect, test } from "@playwright/test";

const localizedNames = {
  en: ["Dr. Sobia Zulfaqar", "Dr. Amna Rauf", "Dr. Rana Muhammad Adnan"],
  ur: ["ڈاکٹر صوبیہ ذوالفقار", "ڈاکٹر آمنہ رؤف", "ڈاکٹر رانا محمد عدنان"],
};
const slugs = ["sobia-zulfaqar", "amna-rauf", "rana-muhammad-adnan"];
const registrationNumbers = ["13365-D", "13463-D", "10972-D"];

for (const locale of ["en", "ur"] as const) {
  test(`${locale} visitors can browse and book from the dentist profiles`, async ({
    page,
  }) => {
    const urdu = locale === "ur";
    const names = localizedNames[locale];
    const directory = `/${locale}/dentists`;
    const profileAction = urdu ? "پروفائل دیکھیں" : "View Profile";
    const bookAction = urdu ? "اپائنٹمنٹ بک کریں" : "Book Appointment";
    const backAction = urdu
      ? "ڈینٹسٹس کی فہرست پر واپس جائیں"
      : "Back to Dentists";
    const direction = urdu ? "rtl" : "ltr";
    const sundayOnly = urdu ? "صرف اتوار" : "Sunday only";
    const sundayHours = urdu ? "صبح 10:00 تا شام 5:00" : "10:00 AM – 5:00 PM";
    const sundaySchedule = `${sundayOnly} · ${sundayHours}`;
    const daily = urdu ? "ہفتے کے ساتوں دن" : "7 days a week";
    const experienceDetails = urdu
      ? [
          /2012 سے پریکٹس/,
          /شریف میڈیکل اینڈ ڈینٹل کالج/,
          /کنگ ایڈورڈ میڈیکل یونیورسٹی/,
        ]
      : [
          /Practicing since 2012/,
          /Sharif Medical and Dental College/,
          /King Edward Medical University/,
        ];
    const sobiaRole = urdu
      ? "ڈینٹل سرجن اور کلینک انچارج"
      : "Dental Surgeon & Clinic In-Charge";
    const sobiaCare = urdu
      ? [
          "دانتوں کی عمومی نگہداشت",
          "دانتوں کا معائنہ",
          "دانتوں کے کراؤن",
          "دانتوں کی سفیدی",
          "بریسز اور شفاف الائنرز",
          "روٹ کینال کا علاج",
          "کمپوزٹ سے دانتوں کی بحالی",
          "روشنی سے سخت ہونے والی فلنگ (لیزر فلنگ)",
          "اسکیلنگ اور پالش",
        ]
      : [
          "General dental care",
          "Dental check-ups",
          "Dental crowns",
          "Teeth whitening",
          "Braces & clear aligners",
          "Root canal treatment (RCT)",
          "Composite restorations",
          "Light-cured fillings ( Laser filling )",
          "Scaling & polishing",
        ];
    const main = page.getByRole("main");
    const checkOverflow = () =>
      page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);

    await page.setViewportSize({ width: 375, height: 900 });
    await page.goto(`/${locale}`);
    await expect(page.locator("html")).toHaveAttribute("dir", direction);
    const featured = page.locator("#dentist");
    await expect(
      featured.getByRole("article").first().getByText(/2012/),
    ).toBeVisible();
    await expect(
      featured.getByRole("link", { name: profileAction }),
    ).toHaveCount(2);
    const amnaCard = featured
      .getByRole("article")
      .filter({ hasText: names[1]! });
    const adnanCard = featured
      .getByRole("article")
      .filter({ hasText: names[2]! });
    for (const width of [320, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await expect(
        amnaCard.getByText("BDS (Punjab) · RDS · FCPS Part I"),
      ).toBeVisible();
      await expect(
        amnaCard.getByRole("listitem").filter({
          hasText: urdu ? "دانتوں کی عمومی نگہداشت" : "General dental care",
        }),
      ).toBeVisible();
      await expect(adnanCard.getByRole("listitem")).toHaveText(
        urdu
          ? [
              "جبڑے کی ہڈی کے فریکچر کا علاج",
              "منہ اور جبڑے کی رسولیوں کا علاج",
              "ڈینٹل امپلانٹس",
              "جبڑے کی اصلاح کے طریقۂ علاج",
              "ٹرائی جیمینل نیورالجیا کا علاج",
            ]
          : [
              "Jaw fracture care",
              "Oral and jaw growths",
              "Dental implants",
              "Corrective jaw procedures",
              "Trigeminal neuralgia care",
            ],
      );
      await expect(adnanCard.getByText(sundaySchedule)).toBeVisible();
      await expect(amnaCard.getByText(daily)).toBeVisible();
      expect(await checkOverflow()).toBe(true);
    }
    await page.setViewportSize({ width: 375, height: 900 });
    await featured
      .getByRole("link", {
        name: urdu ? "تمام ڈینٹسٹ دیکھیں" : "View All Dentists",
      })
      .click();
    await expect(page).toHaveURL(new RegExp(`${directory}$`));
    await expect(main.getByRole("article")).toHaveCount(3);
    for (const name of names) {
      await expect(
        main.getByRole("heading", { name, exact: true }),
      ).toBeVisible();
    }
    await expect(
      main.getByRole("article").first().getByRole("img"),
    ).toHaveAttribute("src", /doctor-sobia-ahmed\.png/);
    const sobiaCard = main.getByRole("article").first();
    await expect(sobiaCard.getByText(sobiaRole, { exact: true })).toBeVisible();
    const sobiaCareItems = sobiaCard.getByRole("listitem");
    await expect(sobiaCareItems).toHaveText(sobiaCare);
    await expect(
      main.getByRole("article").nth(1).getByRole("listitem"),
    ).toHaveText(
      urdu
        ? ["دانتوں کی عمومی نگہداشت", "دانتوں کا معائنہ", "علاج کی منصوبہ بندی"]
        : ["General dental care", "Dental check-ups", "Treatment planning"],
    );
    const leadership = main.getByRole("region", {
      name: urdu ? "ڈاکٹر احمد مبین" : "Dr. Ahmed Mubeen",
    });
    await expect(leadership).toBeVisible();
    await expect(
      leadership.getByText(urdu ? "منیجنگ ڈائریکٹر" : "Managing Director", {
        exact: true,
      }),
    ).toBeVisible();
    await expect(leadership.getByRole("link")).toHaveCount(0);
    const owner = main.getByRole("region", {
      name: urdu ? "ڈاکٹر منظور شہباز" : "Dr. Manzoor Shahbaz",
    });
    await expect(owner).toBeVisible();
    await expect(
      owner.getByText(
        urdu ? "بانی، چیف ایگزیکٹو آفیسر اور مالک" : "Founder, CEO & Owner",
        { exact: true },
      ),
    ).toBeVisible();
    await expect(
      owner.getByText(
        urdu
          ? /1980 کی دہائی/
          : /established Shahbaz Dental Clinic in the 1980s/,
      ),
    ).toBeVisible();
    await expect(
      main.locator("#clinic-leadership + #clinic-owner"),
    ).toBeVisible();
    await expect(owner.getByRole("img")).toHaveAttribute("src", /shahbaz\.png/);
    await expect(main.getByText(sundaySchedule)).toBeVisible();
    await expect(main.getByText(daily)).toHaveCount(2);
    expect(await checkOverflow()).toBe(true);
    const grid = main.getByRole("article").first().locator("..");
    for (const [width, columns] of [
      [320, 1],
      [640, 2],
      [768, 2],
      [1440, 3],
    ] as const) {
      await page.setViewportSize({ width, height: 900 });
      expect(await checkOverflow()).toBe(true);
      const careRowTops = await sobiaCareItems.evaluateAll((items) =>
        items.map((item) => item.getBoundingClientRect().top),
      );
      if (width >= 768) {
        expect(careRowTops[0]).toBe(careRowTops[1]);
        expect(careRowTops[2]).toBe(careRowTops[3]);
        expect(new Set(careRowTops).size).toBe(7);
      } else {
        expect(new Set(careRowTops).size).toBe(sobiaCare.length);
      }
      expect(
        await grid.evaluate(
          (element) =>
            getComputedStyle(element).gridTemplateColumns.split(" ").length,
        ),
      ).toBe(columns);
    }
    await page.setViewportSize({ width: 375, height: 900 });

    for (const image of await main.getByRole("img").all()) {
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          image.evaluate(
            (element) => (element as HTMLImageElement).naturalWidth,
          ),
        )
        .toBeGreaterThan(0);
    }

    for (const [index, slug] of slugs.entries()) {
      await main
        .getByRole("article")
        .nth(index)
        .getByRole("link", { name: profileAction })
        .click();
      await expect(page).toHaveURL(new RegExp(`${directory}/${slug}$`));
      await expect(main.getByRole("heading", { level: 1 })).toHaveText(
        names[index]!,
      );
      const profile = main.getByRole("article").first();
      await expect(
        profile.getByRole("heading", {
          name: urdu ? "کلینک میں دستیابی" : "Clinic Availability",
        }),
      ).toBeVisible();
      await expect(
        profile.getByText(index === 2 ? sundayOnly : daily),
      ).toBeVisible();
      await expect(profile.getByText(sundayHours, { exact: true })).toHaveCount(
        index === 2 ? 1 : 0,
      );
      await expect(
        profile.getByText(registrationNumbers[index]!, { exact: true }),
      ).toBeVisible();
      await expect(
        profile.getByRole("heading", {
          name: urdu ? "پیشہ ورانہ تجربہ" : "Experience",
        }),
      ).toBeVisible();
      await expect(profile.getByText(experienceDetails[index]!)).toBeVisible();
      if (index === 0) {
        await expect(
          profile.getByText(sobiaRole, { exact: true }),
        ).toBeVisible();
        await expect(profile.getByRole("listitem")).toHaveText(sobiaCare);
      }
      const other = main.getByRole("region", {
        name: urdu ? "دیگر ڈینٹل ماہرین" : "Other Dental Specialists",
      });
      await expect(
        other.getByRole("link", { name: profileAction }),
      ).toHaveCount(2);
      await expect(
        other.getByRole("heading", { name: names[index]! }),
      ).toHaveCount(0);
      for (const card of await other.getByRole("article").all()) {
        const [portrait, name, role] = await Promise.all([
          card.getByRole("img").boundingBox(),
          card.getByRole("heading").boundingBox(),
          card.locator("p").first().boundingBox(),
        ]);
        expect(portrait).not.toBeNull();
        expect(name!.y).toBeLessThan(portrait!.y + portrait!.height);
        expect(role!.y).toBeGreaterThanOrEqual(portrait!.y + portrait!.height);
      }
      await expect(
        profile.getByRole("link", { name: bookAction }),
      ).toHaveAttribute("href", `/${locale}/book`);
      expect(await checkOverflow()).toBe(true);
      await page.getByRole("link", { name: backAction }).click();
    }

    await main
      .getByRole("article")
      .first()
      .getByRole("link", { name: profileAction })
      .click();
    const relatedProfile = main
      .getByRole("region", {
        name: urdu ? "دیگر ڈینٹل ماہرین" : "Other Dental Specialists",
      })
      .getByRole("link", { name: profileAction })
      .first();
    await relatedProfile.click();
    await expect(page).toHaveURL(new RegExp(`${directory}/amna-rauf$`));
    await main
      .getByRole("article")
      .first()
      .getByRole("link", { name: bookAction })
      .click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await expect(page).toHaveURL(new RegExp(`${directory}/amna-rauf$`));

    await page.goto(`${directory}/sobia-ahmed`);
    await expect(page).toHaveURL(new RegExp(`${directory}/sobia-zulfaqar$`));

    const unknown = await page.goto(`${directory}/unknown-dentist`);
    expect(unknown?.status()).toBe(404);
  });
}
