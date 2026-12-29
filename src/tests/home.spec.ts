import { test, expect, type Page } from "@playwright/test";

import enTranslations from "../i18n/locales/en.json";
import ptTranslations from "../i18n/locales/pt.json";

const clickLanguageSwitcher = (page: Page) =>
  page.getByTestId("language-switcher").click();

const interpolate = (template: string, vars: Record<string, string>) =>
  Object.entries(vars).reduce(
    (str, [key, val]) => str.split(`{${key}}`).join(val),
    template,
  );

const t = enTranslations.terminal;

test.describe("Locales", () => {
  test.describe("US locale user", () => {
    test.use({
      locale: "en-US",
    });

    test("if the HTML lang attribute is in english", async ({ page }) => {
      await page.goto("/");

      await expect(page.locator("html")).toHaveAttribute("lang", "en");
    });

    test("if the page text is in english for US located users", async ({
      page,
    }) => {
      await page.goto("/");

      await expect(page.getByTestId("my-title")).toHaveText(
        enTranslations.presentation.title,
      );
    });
  });

  test.describe("Brazil locale", () => {
    test.use({
      locale: "pt-BR",
    });

    test("if the HTML lang attribute is in brazilian portuguese", async ({
      page,
    }) => {
      await page.goto("/");

      await expect(page.locator("html")).toHaveAttribute("lang", "pt");
    });

    test("if the page text is in brazilian portuguese for Brazil located users", async ({
      page,
    }) => {
      await page.goto("/");

      await expect(page.getByTestId("my-title")).toHaveText(
        ptTranslations.presentation.title,
      );
    });
  });

  test.describe("Default locale", () => {
    test.use({
      locale: "zh-CN",
    });

    test("if the HTML lang attribute is in english", async ({ page }) => {
      await page.goto("/");

      await expect(page.locator("html")).toHaveAttribute("lang", "en");
    });

    test("if the page text is in english for non Brazil nor US located users", async ({
      page,
    }) => {
      await page.goto("/");

      await expect(page.getByTestId("my-title")).toHaveText(
        enTranslations.presentation.title,
      );
    });
  });
});

test.describe("Language switcher", () => {
  test.use({ locale: "en-US" });

  test("switches to Portuguese when clicked from English", async ({ page }) => {
    await page.goto("/");

    await clickLanguageSwitcher(page);

    await expect(page.locator("html")).toHaveAttribute("lang", "pt");
  });

  test("has a name in the page's language that includes its visible text", async ({
    page,
  }) => {
    await page.goto("/");
    const name = (translations: typeof enTranslations) =>
      `PT-BR EN ${translations.links["switch-language"]}`;
    const switcher = page.getByTestId("language-switcher");
    await expect(switcher).toHaveAccessibleName(name(enTranslations), {
      ignoreCase: true,
    });

    await clickLanguageSwitcher(page);
    await expect(switcher).toHaveAccessibleName(name(ptTranslations), {
      ignoreCase: true,
    });
  });

  test("keeps the address and the scroll position", async ({ page }) => {
    await page.goto("/?from=linkedin");
    await expect(page.getByTestId("cria")).toBeVisible();
    await page.evaluate(() =>
      window.scrollTo({ top: 900, behavior: "instant" }),
    );

    await page
      .getByTestId("language-switcher")
      .evaluate((button: HTMLElement) => button.click());
    await expect(page.locator("html")).toHaveAttribute("lang", "pt");

    await expect
      .poll(() => page.evaluate(() => Math.round(window.scrollY)))
      .toBe(900);
    await expect(page).toHaveURL(/\?from=linkedin$/);
  });

  test("switches back to English when clicked from Portuguese", async ({
    page,
  }) => {
    await page.goto("/");

    await clickLanguageSwitcher(page);
    await expect(page.locator("html")).toHaveAttribute("lang", "pt");

    await clickLanguageSwitcher(page);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
  });
});

test.describe("Terminal", () => {
  test("opens when the preview is clicked", async ({ page }) => {
    await page.goto("/");

    await page.getByTestId("terminal-open-button").click();

    await expect(page.getByTestId("terminal-dialog")).toBeVisible();
  });

  test("shows the welcome message on open", async ({ page }) => {
    await page.goto("/");

    await page.getByTestId("terminal-open-button").click();

    await expect(page.getByTestId("terminal-dialog")).toContainText(t.welcome);
  });

  test("closes when the close button is clicked", async ({ page }) => {
    await page.goto("/");

    await page.getByTestId("terminal-open-button").click();
    await page.getByTestId("terminal-close-button").click();

    await expect(page.getByTestId("terminal-dialog")).not.toBeVisible();
  });

  test("closes when the backdrop is clicked", async ({ page }) => {
    await page.goto("/");

    await page.getByTestId("terminal-open-button").click();
    await expect(page.getByTestId("terminal-dialog")).toBeVisible();

    await expect(async () => {
      await page.mouse.click(10, 10);
      await expect(page.getByTestId("terminal-dialog")).toBeHidden({
        timeout: 1_000,
      });
    }).toPass();
  });

  test("closes when the Escape key is pressed", async ({ page }) => {
    await page.goto("/");

    await page.getByTestId("terminal-open-button").click();
    await expect(page.getByTestId("terminal-dialog")).toBeVisible();

    await page.keyboard.press("Escape");

    await expect(page.getByTestId("terminal-dialog")).not.toBeVisible();
  });

  test("executes a command and shows output", async ({ page }) => {
    await page.goto("/");

    await page.getByTestId("terminal-open-button").click();
    await page.getByTestId("terminal-input").fill("whoami");
    await page.getByTestId("terminal-input").press("Enter");

    await expect(page.getByTestId("terminal-dialog")).toContainText(
      t.commands.whoami.line1,
    );
  });

  test("clears the input after submitting a command", async ({ page }) => {
    await page.goto("/");

    await page.getByTestId("terminal-open-button").click();
    await page.getByTestId("terminal-input").fill("help");
    await page.getByTestId("terminal-input").press("Enter");

    await expect(page.getByTestId("terminal-input")).toHaveValue("");
  });

  test("shows an error for an unknown command", async ({ page }) => {
    await page.goto("/");

    await page.getByTestId("terminal-open-button").click();
    await page.getByTestId("terminal-input").fill("badcmd");
    await page.getByTestId("terminal-input").press("Enter");

    await expect(page.getByTestId("terminal-dialog")).toContainText(
      interpolate(t.errors["not-found"], { prefix: "", cmd: "badcmd" }),
    );
  });

  test("suggests a similar command on typo", async ({ page }) => {
    await page.goto("/");

    await page.getByTestId("terminal-open-button").click();
    await page.getByTestId("terminal-input").fill("/hlep");
    await page.getByTestId("terminal-input").press("Enter");

    await expect(page.getByTestId("terminal-dialog")).toContainText(
      interpolate(t.errors["not-found-suggestion"], {
        prefix: "/",
        cmd: "hlep",
        suggestion: "help",
      }),
    );
  });

  test("restores the previous command when ArrowUp is pressed", async ({
    page,
  }) => {
    await page.goto("/");

    await page.getByTestId("terminal-open-button").click();
    await page.getByTestId("terminal-input").fill("whoami");
    await page.getByTestId("terminal-input").press("Enter");
    await page.getByTestId("terminal-input").press("ArrowUp");

    await expect(page.getByTestId("terminal-input")).toHaveValue("whoami");
  });
});

test.describe("Terminal accessibility", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.getByTestId("terminal-open-button").click();
    await expect(page.getByTestId("terminal-input")).toBeFocused();
  });

  test("completes a command with Tab and lets the keyboard leave", async ({
    page,
  }) => {
    const input = page.getByRole("combobox", { name: t["input-label"] });
    await input.pressSequentially("/he");
    await input.press("Tab");
    await expect(input).toHaveValue("/help");
    await expect(input).toBeFocused();

    await input.press("Shift+Tab");
    await expect(input).not.toBeFocused();
  });

  test("exposes the output and the selected suggestion", async ({ page }) => {
    const input = page.getByRole("combobox", { name: t["input-label"] });
    await expect(input).toHaveAttribute("aria-expanded", "false");
    await input.pressSequentially("/");
    await input.press("ArrowDown");
    const selected = page.getByRole("option", { selected: true });
    await expect(selected).toContainText("/help");
    await expect(input).toHaveAttribute(
      "aria-activedescendant",
      (await selected.getAttribute("id")) ?? "",
    );

    await input.fill("whoami");
    await input.press("Enter");
    await expect(
      page.getByRole("log", { name: t["output-label"] }),
    ).toContainText(t.commands.whoami.line1);
  });

  test("keeps the input visible while suggestions are open", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    const input = page.getByTestId("terminal-input");
    await input.fill("/");
    await input.press("ArrowUp");
    for (let i = 0; i < 6; i++) await input.press("ArrowDown");

    await expect(page.getByRole("option", { selected: true })).toBeInViewport({
      ratio: 1,
    });
    await input.click();
  });
});

test.describe("Cria", () => {
  test.use({ locale: "en-US", timezoneId: "America/New_York" });

  const openBalloon = async (page: Page) => {
    await expect(page.getByTestId("cria")).toBeVisible();
    const balloon = page.getByTestId("cria-balloon");
    if (!(await balloon.isVisible())) await page.getByTestId("cria").click();
    return balloon;
  };

  const chooseAnonymous = (page: Page) =>
    page.getByText(enTranslations.cria.tracking.anonymous).click();

  test("greets by source and answers a hiring question", async ({ page }) => {
    await page.goto("/?from=linkedin");
    const balloon = await openBalloon(page);
    await chooseAnonymous(page);
    await expect(balloon).toContainText("LinkedIn");

    await balloon.getByText(enTranslations.cria.intents.hiring).click();
    await balloon.getByText(enTranslations.cria.questions.led.label).click();

    await expect(balloon).toContainText(
      enTranslations.cria.questions.led.answer,
    );
    await expect(balloon.locator('a[href^="mailto:"]')).toBeVisible();
  });

  test("asks before tracking and lets visitors change their mind", async ({
    page,
  }) => {
    const { tracking, "see-how": seeHow } = enTranslations.cria;
    const requests: string[] = [];
    page.on("request", (request) => requests.push(request.url()));
    await page.goto("/");
    const balloon = await openBalloon(page);

    await expect(balloon).toContainText(tracking.ask);
    await chooseAnonymous(page);
    await expect(balloon).toBeFocused();
    await expect(balloon).toContainText(enTranslations.cria["what-brings-you"]);

    await page.reload();
    await openBalloon(page);
    await expect(balloon).not.toContainText(tracking.ask);

    await balloon.getByText(seeHow.open, { exact: true }).click();
    await expect(balloon).toContainText(seeHow.usage.anonymous);
    await page.getByTestId("tracking-off").click();
    await expect(page.getByTestId("tracking-off")).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(requests.filter((url) => url.includes("posthog"))).toEqual([]);
  });

  test("keeps keyboard focus on every step and after closing", async ({
    page,
  }) => {
    const { intents, questions, "see-how": seeHow } = enTranslations.cria;
    await page.goto("/");
    const balloon = await openBalloon(page);
    const choose = async (name: string) => {
      await balloon.getByRole("button", { name, exact: true }).press("Enter");
      await expect(balloon).toBeFocused();
    };

    await choose(seeHow.open);
    await choose(seeHow.back);
    await choose(enTranslations.cria.tracking.anonymous);
    await choose(intents.hiring);
    await choose(questions.led.label);
    await choose(enTranslations.cria["other-questions"]);
    await choose(enTranslations.cria["change-answer"]);

    await balloon
      .getByRole("button", { name: enTranslations.cria.close })
      .press("Enter");
    await expect(balloon).toHaveCount(0);
    await expect(page.getByTestId("cria")).toBeFocused();
  });

  test("lets the pointer reach an explanation and Escape close it", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "Phones have no hover");
    await page.goto("/?from=linkedin");
    await openBalloon(page);
    await chooseAnonymous(page);
    const tooltip = page.getByRole("tooltip");
    const guess = page.getByRole("button", {
      name: enTranslations.cria.intents.hiring,
    });

    await guess.hover();
    await expect(tooltip).toBeVisible();
    await tooltip.hover();
    await expect(tooltip).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(tooltip).toHaveCount(0);
  });

  test("folds at the contact links and opens again when asked", async ({
    page,
  }) => {
    await page.goto("/");
    const balloon = await openBalloon(page);
    const email = page.locator('footer a[href^="mailto:"]');

    await email.scrollIntoViewIfNeeded();
    await expect(balloon).toHaveCount(0);

    await page.getByTestId("cria").click();
    await expect(balloon).toBeVisible();

    await email.focus();
    await expect(balloon).toHaveCount(0);
  });

  test("hides everything custom in the standard version", async ({ page }) => {
    await page.goto("/?from=linkedin");
    await openBalloon(page);
    await chooseAnonymous(page);
    await expect(page.getByTestId("visitor-scene")).toBeVisible();

    await page.getByTestId("toggle-standard").click();

    await expect(page.getByTestId("visitor-scene")).toHaveCount(0);
  });
});

test.describe("Plum Hunt", () => {
  const runCommand = async ({
    page,
    command,
  }: {
    page: Page;
    command: string;
  }) => {
    await page.getByTestId("terminal-input").fill(command);
    await page.getByTestId("terminal-input").press("Enter");
  };

  const finishScene = async (page: Page) => {
    const scene = page.getByTestId("hunt-scene");
    await expect(scene).toBeVisible();
    await page.keyboard.press("Space");
    await expect(scene.locator("[data-skipped=true]")).toBeVisible();
    await page.keyboard.press("Space");
    await expect(scene).toHaveCount(0);
  };

  const answerQuestions = async ({
    page,
    isMobile,
  }: {
    page: Page;
    isMobile: boolean;
  }) => {
    for (const reply of ["object", "3", "false"]) {
      if (isMobile) await runCommand({ page, command: `answer ${reply}` });
      else {
        await page.evaluate(
          (value) =>
            (window as unknown as { answer: (value: string) => void }).answer(
              value,
            ),
          reply,
        );
      }
    }
  };

  test("can be won from start to finish", async ({ page, isMobile }) => {
    test.slow();
    const lastLine = page.getByTestId("terminal-line-output").last();
    await page.goto("/");
    await page.getByTestId("terminal-open-button").click();

    await runCommand({ page, command: "/plum" });
    await finishScene(page);

    await runCommand({ page, command: "cat .secret" });
    const scrambled = (await lastLine.innerText()).split(": ")[1];
    await runCommand({ page, command: `rot13 ${scrambled}` });
    await runCommand({
      page,
      command: `unlock ${await lastLine.innerText()}`,
    });
    await finishScene(page);

    await answerQuestions({ page, isMobile });
    await finishScene(page);

    await page.getByTestId("terminal-close-button").click();
    for (const relic of ["mug", "disk", "cartridge"]) {
      await page.getByTestId(`relic-${relic}`).click();
    }
    await expect(page.getByTestId("victory-dialog")).toBeVisible({
      timeout: 15_000,
    });
  });

  test("tells the story before the game starts", async ({ page }) => {
    await page.goto("/");
    await page.getByTestId("terminal-open-button").click();
    await page.getByTestId("terminal-input").fill("/plum");
    await page.keyboard.press("Enter");

    const scene = page.getByTestId("hunt-scene");
    await expect(scene).toContainText(enTranslations.hunt.scene.start);
    await page.keyboard.press("Space");
    await expect(scene.locator("[data-skipped=true]")).toBeVisible();
    await page.keyboard.press("Space");

    await expect(scene).toHaveCount(0);
    await expect(page.getByTestId("terminal-input")).toBeFocused();

    await page.getByTestId("terminal-input").fill("/plum reset");
    await page.keyboard.press("Enter");
    await expect(scene).toBeVisible();
  });

  test("brings the console questions to the terminal on phones", async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, "Desktop players answer in the browser console");
    await page.addInitScript(() =>
      localStorage.setItem(
        "plum-hunt",
        JSON.stringify({ isPlaying: true, pieces: 1 }),
      ),
    );
    await page.goto("/");
    await page.getByTestId("terminal-open-button").click();
    await page.getByTestId("terminal-input").fill("/plum");
    await page.keyboard.press("Enter");

    await expect(page.getByTestId("hunt-scene")).toContainText(
      enTranslations.hunt.scene.questions,
    );
    await expect(page.getByTestId("terminal-dialog")).toContainText(
      enTranslations.hunt.questions[0].ask,
    );
  });

  test("shows the hidden items and the prize once two pieces are found", async ({
    page,
  }) => {
    await page.addInitScript(() =>
      localStorage.setItem(
        "plum-hunt",
        JSON.stringify({ isPlaying: true, pieces: 2 }),
      ),
    );
    await page.goto("/");

    for (const relic of ["mug", "disk", "cartridge"]) {
      await page.getByTestId(`relic-${relic}`).click();
    }

    await expect(page.getByTestId("victory-dialog")).toBeVisible({
      timeout: 15_000,
    });
    await expect(page.getByTestId("fireworks")).toBeAttached();
    await expect(page.getByTestId("palette-color")).toHaveCount(10);
    await expect(page.getByTestId("copy-palette")).toBeVisible();
  });

  test("still shows the prize when the page reloads during the dance", async ({
    page,
  }) => {
    await page.goto("/");
    await page.evaluate(() =>
      localStorage.setItem(
        "plum-hunt",
        JSON.stringify({ isPlaying: true, pieces: 2 }),
      ),
    );
    await page.reload();

    for (const relic of ["mug", "disk", "cartridge"]) {
      await page.getByTestId(`relic-${relic}`).click();
    }
    await expect(page.locator("[data-dancing=true]")).toBeAttached();
    await page.reload();

    const prize = page.getByTestId("victory-dialog");
    await expect(prize).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(prize).toHaveCount(0);

    await page.reload();
    await expect(page.getByTestId("cria")).toBeVisible();
    await expect(prize).toHaveCount(0);
  });
});

test("Nothing but Cria floats over the text on narrow screens", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.getByTestId("cria")).toHaveText(
    new RegExp(enTranslations.cria.tease),
  );

  await page.locator("#experience").scrollIntoViewIfNeeded();
  await page.locator("#teammates").scrollIntoViewIfNeeded();

  await expect(page.getByTestId("terminal-open-button")).not.toBeInViewport();
  await expect(page.getByTestId("cria")).not.toHaveText(
    new RegExp(enTranslations.cria.tease),
  );
});

test("Text at 200% fits a phone without scrolling sideways", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.addStyleTag({ content: "html { font-size: 200% !important; }" });

  await expect
    .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
    .toBeLessThanOrEqual(390);
});

test.describe("Results race", () => {
  const runningLanes = (page: Page) =>
    page
      .getByTestId("race")
      .evaluate(
        (race) =>
          race
            .getAnimations({ subtree: true })
            .filter(({ playState }) => playState === "running").length,
      );

  test("starts in view, ends on the real proportions and runs again", async ({
    page,
  }) => {
    await page.goto("/");
    const race = page.getByTestId("race");
    await race.scrollIntoViewIfNeeded();
    await expect.poll(() => runningLanes(page)).toBeGreaterThan(0);
    await expect.poll(() => runningLanes(page), { timeout: 8_000 }).toBe(0);

    const widths = await race
      .locator(".race-lane")
      .evaluateAll((lanes) =>
        lanes.map((lane) => lane.getBoundingClientRect().width),
      );
    expect(widths[1] / widths[0]).toBeCloseTo(0.03, 2);

    await race.getByRole("button").click();
    await expect.poll(() => runningLanes(page)).toBeGreaterThan(0);
  });

  test("shows the final bars at once with reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.getByTestId("race").scrollIntoViewIfNeeded();

    expect(await runningLanes(page)).toBe(0);
    await expect(page.getByTestId("race").getByRole("button")).toBeHidden();
  });
});

test.describe("Motion", () => {
  const countEndless = (page: Page) =>
    page.evaluate(
      () =>
        document
          .getAnimations()
          .filter(
            ({ effect, playState }) =>
              playState === "running" &&
              effect?.getTiming().iterations === Infinity,
          ).length,
    );

  test("pauses and plays every endless animation", async ({ page }) => {
    await page.goto("/");
    const toggle = page.getByTestId("motion-toggle");
    expect(await countEndless(page)).toBeGreaterThan(0);

    await toggle.click();
    await expect(toggle).toHaveText(enTranslations.footer["play-motion"]);
    await expect.poll(() => countEndless(page)).toBe(0);

    await toggle.click();
    await expect.poll(() => countEndless(page)).toBeGreaterThan(0);
  });

  test("scrolls instantly and needs no pause with reduced motion", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");

    await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
    await expect(page.getByTestId("motion-toggle")).toBeHidden();
    expect(await countEndless(page)).toBe(0);
  });
});

test.describe("Page elements", () => {
  test("if the page loads without errors or sideways scroll", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", ({ message }) => errors.push(message));
    await page.goto("/");
    await expect(page.getByTestId("cria")).toBeVisible();

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });

  test("if the page has title", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveTitle(enTranslations.metadata.title);
  });

  test("if the page can be shared and indexed", async ({ page, request }) => {
    await page.goto("/?from=linkedin");

    const contentOf = (selector: string) =>
      page.locator(selector).first().getAttribute("content");
    const image = await contentOf('meta[property="og:image"]');

    expect(await contentOf('meta[name="twitter:card"]')).toBe(
      "summary_large_image",
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      /^https:\/\/www\.guimoraes\.dev\/?$/,
    );
    expect((await request.get(new URL(image!).pathname)).status()).toBe(200);
    expect((await request.get("/sitemap.xml")).status()).toBe(200);
  });

  test("if the page has the presentation section visible", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByTestId("presentation")).toBeVisible();
  });

  test("if the page has a header", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByTestId("header")).toBeVisible();
  });

  test("if the page has the presentation section in the viewport", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(page.getByTestId("presentation")).toBeInViewport();
  });
});
