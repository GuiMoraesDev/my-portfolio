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

    await page.mouse.click(10, 10);

    await expect(page.getByTestId("terminal-dialog")).not.toBeVisible();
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

test.describe("Cria", () => {
  test.use({ locale: "en-US", timezoneId: "America/New_York" });

  const openBalloon = async (page: Page) => {
    await expect(page.getByTestId("cria")).toBeVisible();
    const balloon = page.getByTestId("cria-balloon");
    if (!(await balloon.isVisible())) await page.getByTestId("cria").click();
    return balloon;
  };

  test("greets by source and answers a hiring question", async ({ page }) => {
    await page.goto("/?from=linkedin");
    const balloon = await openBalloon(page);
    await expect(balloon).toContainText("LinkedIn");

    await balloon.getByText(enTranslations.cria.intents.hiring).click();
    await balloon.getByText(enTranslations.cria.questions.led.label).click();

    await expect(balloon).toContainText(
      enTranslations.cria.questions.led.answer,
    );
    await expect(balloon.locator('a[href^="mailto:"]')).toBeVisible();
  });

  test("hides everything custom in the standard version", async ({ page }) => {
    await page.goto("/?from=linkedin");
    await openBalloon(page);
    await expect(page.getByTestId("visitor-scene")).toBeVisible();

    await page.getByTestId("toggle-standard").click();

    await expect(page.getByTestId("visitor-scene")).toHaveCount(0);
  });
});

test.describe("Plum Hunt", () => {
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

    await expect(page.getByTestId("victory-dialog")).toBeVisible();
    await expect(page.getByTestId("fireworks")).toBeAttached();
    await expect(page.getByTestId("palette-color")).toHaveCount(10);
    await expect(page.getByTestId("copy-palette")).toBeVisible();
  });
});

test.describe("Page elements", () => {
  test("if the page has title", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveTitle(/Guilherme Moraes | Software engineer/);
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
