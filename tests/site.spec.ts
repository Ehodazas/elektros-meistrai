import { test, expect, type Page } from "@playwright/test";

const PAGES = [
  "/",
  "/paslaugos/",
  "/paslaugos/elektros-instaliacija/",
  "/paslaugos/gedimu-diagnostika/",
  "/paslaugos/elektros-skydai/",
  "/paslaugos/apsvietimo-montavimas/",
  "/paslaugos/instaliacijos-renovacija/",
  "/kainos/",
  "/atlikti-darbai/",
  "/apie-mus/",
  "/kontaktai/",
  "/privatumo-politika/",
];

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  page.on("pageerror", (e) => errors.push(e.message));
  return errors;
}

/** Fast scroll to the bottom, like a quick fling. */
async function flingToBottom(page: Page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 700) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 25));
    }
    window.scrollTo(0, document.body.scrollHeight);
  });
  await page.waitForTimeout(900);
}

const isPhone = (page: Page) => (page.viewportSize()?.width ?? 1000) < 768;

for (const path of PAGES) {
  test(`@layout ${path}`, async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(path);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.getByText("Demonstracinė svetainė").first()).toBeAttached();

    await flingToBottom(page);

    // No horizontal scrolling.
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, "horizontal overflow (px)").toBeLessThanOrEqual(0);

    // Nothing left invisible after a fast scroll.
    expect(await page.locator("[data-reveal]:not(.is-visible)").count(), "unrevealed elements").toBe(0);

    // Every rendered image loads.
    await page.waitForFunction(
      () => [...document.images].filter((i) => i.offsetParent !== null).every((i) => i.complete),
      null,
      { timeout: 20_000 },
    );
    const broken = await page.evaluate(() =>
      [...document.images].filter((i) => i.offsetParent !== null && i.naturalWidth === 0).map((i) => i.currentSrc),
    );
    expect(broken, "broken images").toEqual([]);

    // Header items must not overlap each other.
    const overlaps = await page.evaluate(() => {
      const items = [...document.querySelectorAll("header .wrap > *, header nav li")]
        .map((e) => e.getBoundingClientRect())
        .filter((r) => r.width > 0 && r.height > 0);
      let n = 0;
      for (let i = 0; i < items.length; i++)
        for (let j = i + 1; j < items.length; j++) {
          const a = items[i], b = items[j];
          const contains = (p: DOMRect, q: DOMRect) => p.left <= q.left && p.right >= q.right && p.top <= q.top && p.bottom >= q.bottom;
          if (contains(a, b) || contains(b, a)) continue; // nav contains its own items
          if (a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1) n++;
        }
      return n;
    });
    expect(overlaps, "overlapping header elements").toBe(0);

    expect(errors, "console errors").toEqual([]);
  });
}

test("@cta first screen: one call button, area, hours, breakers and the price of every service", async ({ page }) => {
  await page.goto("/");
  const hero = page.locator("main section").first();
  const cta = hero.getByRole("link", { name: "Kviesti elektriką" });
  await expect(cta).toBeInViewport({ ratio: 1 });
  await expect(page.locator("div.fixed.bottom-0").first()).not.toBeInViewport();
  // The header and the sticky bar do not repeat the hero button.
  await expect(page.locator("body").getByRole("link", { name: "Kviesti elektriką" }).and(page.locator("header a"))).toHaveCount(0);
  await expect(hero.getByText("Vilnius ir Vilniaus rajonas")).toBeInViewport();
  await expect(hero.getByText(/8:00–18:00/)).toBeInViewport();
  const panel = page.getByRole("tabpanel");
  const vh = page.viewportSize()!.height;
  for (const tab of await page.getByRole("tab").all()) {
    await tab.click();
    for (const el of [tab, panel.getByRole("heading"), panel.getByText("€")]) {
      const box = (await el.boundingBox())!;
      expect(box.y + box.height, await tab.innerText()).toBeLessThanOrEqual(vh);
    }
  }
  // The whole hero, down to its last link, fits a phone screen with the browser bars showing.
  if (isPhone(page)) {
    const last = (await hero.getByRole("link", { name: "Apšvietimas, laidų keitimas" }).boundingBox())!;
    expect(last.y + last.height, "hero bottom").toBeLessThanOrEqual(640);
  }
  expect(await page.evaluate(() => scrollY)).toBe(0);
});

test("@cta sticky bar appears on home after the hero", async ({ page }) => {
  test.skip(!isPhone(page), "phones only");
  await page.goto("/");
  await page.waitForFunction(() => (window as Window & { __appReady?: boolean }).__appReady);
  await page.evaluate(() => scrollTo(0, 900));
  await expect(page.locator("div.fixed.bottom-0").getByRole("link", { name: "Kviesti elektriką" })).toBeInViewport();
});

test("@cta phone CTA reachable on phones", async ({ page }) => {
  test.skip(!isPhone(page), "phones only");
  await page.goto("/paslaugos/");
  await page.mouse.wheel(0, 1500);
  const bar = page.locator("div.fixed.bottom-0");
  await expect(bar.getByRole("link", { name: /Telefonas|Skambinti/ })).toBeVisible();
  await expect(bar.getByRole("link", { name: "Kviesti elektriką" })).toBeVisible();
});

test("@nav all internal links resolve", async ({ page, request }) => {
  test.skip(page.viewportSize()!.width !== 1366, "run once");
  const hrefs = new Set<string>();
  for (const p of PAGES) {
    await page.goto(p);
    for (const h of await page.locator('a[href^="/"]').evaluateAll((as) => as.map((a) => a.getAttribute("href")!))) {
      hrefs.add(h.split("#")[0].split("?")[0] || "/");
    }
  }
  for (const h of hrefs) {
    const res = await request.get(h);
    expect(res.status(), h).toBe(200);
  }
  const tel = await page.locator('a[href^="tel:"]').evaluateAll((as) => as.map((a) => a.getAttribute("href")));
  for (const t of tel) expect(t).toMatch(/^tel:(\+370\d{8}|112)$/);
});

test("@nav mobile menu opens, focuses, navigates and closes", async ({ page }) => {
  test.skip(page.viewportSize()!.width >= 1024, "mobile/tablet only");
  await page.goto("/");
  await page.getByRole("button", { name: "Atidaryti meniu" }).click();
  const menu = page.locator("#mobile-menu");
  await expect(menu).toBeVisible();
  await expect(menu.getByRole("link", { name: "Pagrindinis" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(page.getByRole("button", { name: "Atidaryti meniu" })).toBeFocused();
  await page.getByRole("button", { name: "Atidaryti meniu" }).click();
  await menu.getByRole("link", { name: "Kainos" }).click();
  await expect(page).toHaveURL(/\/kainos/);
  await expect(page.locator("h1")).toHaveText("Kiek kainuoja elektros darbai");
  await expect(menu).toBeHidden();
});

test("@form inquiry form validation and demo mode", async ({ page }) => {
  await page.goto("/kontaktai/");
  const form = page.getByRole("form", { name: "Užklausos forma" });
  await form.getByRole("button", { name: /Patikrinti užklausą|Siųsti užklausą/ }).click();
  await expect(form.getByText("Įrašykite savo vardą.")).toBeVisible();
  await expect(form.getByText("Įrašykite telefono numerį.")).toBeVisible();
  await expect(form.locator('[name="vardas"]')).toBeFocused();

  await form.locator('[name="vardas"]').fill("Jonas");
  await form.locator('[name="telefonas"]').fill("123");
  await form.locator('[name="telefonas"]').blur();
  await expect(form.getByText(/Patikrinkite numerį/)).toBeVisible();

  await form.locator('[name="telefonas"]').fill("+370 612 34567");
  await form.locator('[name="miestas"]').fill("Vilnius");
  await form.locator('[name="paslauga"]').selectOption("Apšvietimo montavimas");
  await form.locator('[name="objektas"]').selectOption("Butas");
  await form.locator('[name="aprasymas"]').fill("Reikia sumontuoti tris šviestuvus svetainėje.");
  await form.getByRole("checkbox").check();
  await page.waitForTimeout(2600); // anti-spam minimum fill time
  await form.getByRole("button", { name: /Patikrinti užklausą|Siųsti užklausą/ }).click();
  await expect(page.getByRole("status").filter({ hasText: "nebuvo išsiųsta" })).toBeVisible();
  await expect(page.getByText("Užklausą gavome")).toHaveCount(0);
});

test("@assistant problem choice pre-fills the inquiry form", async ({ page }) => {
  await page.goto("/#problema");
  const box = page.locator("#problema");
  await box.getByText("Kaista arba kibirkščiuoja elektros lizdas").click();
  await box.getByRole("button", { name: "Toliau" }).click();
  await expect(box.getByRole("alert")).toContainText("112");
  await expect(box.locator('a[href="tel:112"]')).toHaveCount(2); // left column + assistant
  await box.getByRole("button", { name: "Aprašyti užklausą" }).click();
  await box.getByText("Namas", { exact: true }).click();
  await box.getByLabel("Miestas ar rajonas").fill("Trakai");
  await box.getByLabel("Trumpas aprašymas").fill("Virtuvėje kaista lizdas prie kaitlentės.");
  await box.getByRole("button", { name: "Pereiti į užklausos formą" }).click();
  await expect(page).toHaveURL(/kontaktai\?.*problema=lizdas/);
  const form = page.getByRole("form", { name: "Užklausos forma" });
  await expect(form.locator('[name="paslauga"]')).toHaveValue("Gedimų šalinimas");
  await expect(form.locator('[name="objektas"]')).toHaveValue("Namas");
  await expect(form.locator('[name="miestas"]')).toHaveValue("Trakai");
  await expect(form.locator('[name="aprasymas"]')).toHaveValue("Virtuvėje kaista lizdas prie kaitlentės.");
  await expect(form.getByText("Pasirinkta problema")).toBeVisible();
});

test("@board breakers switch the information strip without moving the page", async ({ page }) => {
  await page.goto("/");
  const board = page.getByRole("tablist", { name: "Paslaugos" });
  await expect(board.getByRole("tab")).toHaveCount(3);
  await expect(board.getByRole("tab", { name: "Instaliacija" })).toHaveAttribute("aria-selected", "true");
  await board.getByRole("tab", { name: "Skydai" }).click();
  await expect(page.getByRole("tabpanel")).toHaveCount(1);
  await expect(page.getByRole("tabpanel").getByRole("heading")).toHaveText("Elektros skydų montavimas");

  // The strip keeps its height and everything below stays put, whichever service is on.
  const board2 = page.locator(".board");
  const heights = new Set<number>();
  for (const tab of await board.getByRole("tab").all()) {
    await tab.click();
    heights.add(Math.round((await board2.boundingBox())!.height));
  }
  expect([...heights]).toHaveLength(1);
  await board.getByRole("tab", { name: "Skydai" }).click();

  // Labels fit on their breakers.
  const clipped = await board.locator(".breaker-label").evaluateAll((els) => els.filter((e) => e.scrollWidth > e.clientWidth + 1).length);
  expect(clipped).toBe(0);

  // Keyboard: arrows move and switch.
  await page.keyboard.press("ArrowLeft");
  await expect(board.getByRole("tab", { name: "Gedimai" })).toBeFocused();
  await expect(page.getByRole("tabpanel").getByRole("heading")).toHaveText("Elektros gedimų šalinimas");
  await page.getByRole("tabpanel").getByRole("link", { name: "Plačiau apie paslaugą" }).click();
  await expect(page).toHaveURL(/paslaugos\/gedimu-diagnostika/);
});

test("@prices price row opens the form with the service selected", async ({ page }) => {
  await page.goto("/kainos/");
  await expect(page.getByText("DEMO.").first()).toBeVisible();
  await page.getByRole("link", { name: /Užklausti: Buto skydo keitimas/ }).click();
  await expect(page.getByRole("form", { name: "Užklausos forma" }).locator('[name="paslauga"]')).toHaveValue("Elektros skydų montavimas");
});

test("@motion reduced motion shows everything without animation", async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  await page.goto("/");
  await page.waitForTimeout(300);
  const invisible = await page.evaluate(() =>
    [...document.querySelectorAll("[data-reveal], .rise")].filter((e) => getComputedStyle(e).opacity !== "1").length,
  );
  expect(invisible).toBe(0);
  expect(await page.locator("animateMotion").count()).toBe(0);
  await ctx.close();
});

test("@motion hero enters in sequence within ~1 s", async ({ page }) => {
  test.skip(page.viewportSize()!.width !== 1366, "run once");
  await page.goto("/");
  const ends = await page.evaluate(() =>
    [...document.querySelectorAll(".rise")].map((e) => {
      const cs = getComputedStyle(e);
      return parseFloat(cs.animationDelay) + parseFloat(cs.animationDuration);
    }),
  );
  expect(Math.max(...ends)).toBeGreaterThanOrEqual(0.5);
  expect(Math.max(...ends)).toBeLessThanOrEqual(1.0);
});

test("@cta every primary button says the same and opens the inquiry form", async ({ page }) => {
  test.skip(page.viewportSize()!.width !== 1366, "run once");
  for (const p of PAGES) {
    await page.goto(p);
    const links = await page.locator('a.btn[href*="#uzklausa"]').evaluateAll((as) => as.map((a) => a.textContent!.trim()));
    expect([...new Set(links)], p).toEqual(["Kviesti elektriką"]);
  }
});

test("@safety the same 112 advice wherever faults are discussed", async ({ page }) => {
  test.skip(page.viewportSize()!.width !== 390, "run once");
  for (const p of ["/", "/paslaugos/gedimu-diagnostika/", "/kontaktai/"]) {
    await page.goto(p);
    const main = page.locator("main");
    await expect(main.getByText(/Nelieskite kaistančio ar kibirkščiuojančio lizdo/).first(), p).toBeVisible();
    await expect(main.getByText(/Matote dūmus ar ugnį\? Išeikite iš patalpų ir skambinkite/).first(), p).toBeVisible();
    await expect(main.locator('a[href="tel:112"]').first(), p).toBeVisible();
  }
});

test("@form what people enter before the app starts is kept", async ({ page }) => {
  test.skip(![390, 1366].includes(page.viewportSize()!.width), "one phone, one desktop");
  // Hold back the app script, as on a slow connection.
  let release = () => {};
  const gate = new Promise<void>((r) => { release = r; });
  await page.route("**/assets/*.js", async (r) => { await gate; await r.continue(); });
  await page.goto("/", { waitUntil: "commit" });
  const box = page.locator("#problema");
  await box.getByText("Jaučiamas degėsių kvapas").click();
  release();
  await box.getByRole("button", { name: "Toliau" }).click();
  await expect(box.getByRole("alert")).toContainText("112");

  const gate2 = new Promise<void>((r) => { release = r; });
  await page.unroute("**/assets/*.js");
  await page.route("**/assets/*.js", async (r) => { await gate2; await r.continue(); });
  await page.goto("/kontaktai/", { waitUntil: "commit" });
  const form = page.getByRole("form", { name: "Užklausos forma" });
  await form.locator('[name="vardas"]').fill("Jonas");
  release();
  await page.waitForFunction(() => (window as Window & { __appReady?: boolean }).__appReady);
  await form.getByRole("button", { name: /Patikrinti užklausą|Siųsti užklausą/ }).click();
  await expect(form.getByText("Įrašykite telefono numerį.")).toBeVisible();
  await expect(form.getByText("Įrašykite savo vardą.")).toHaveCount(0);
  await expect(form.locator('[name="vardas"]')).toHaveValue("Jonas");
});
