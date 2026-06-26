const { test, expect } = require("@playwright/test");
const fs = require("fs");
const path = require("path");

const demoDirectory = path.resolve("artifacts/demo");
const pause = (page, milliseconds = 1200) => page.waitForTimeout(milliseconds);

async function slowScrollTo(page, selector, duration = 1800) {
  const target = page.locator(selector);
  await expect(target).toBeVisible();

  await target.evaluate(
    (element, scrollDuration) =>
      new Promise((resolve) => {
        const startY = window.scrollY;
        const navigationHeight = 82;
        const targetY =
          element.getBoundingClientRect().top + window.scrollY - navigationHeight;
        const distance = targetY - startY;
        const startTime = performance.now();

        const easeInOutCubic = (progress) =>
          progress < 0.5
            ? 4 * progress * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 3) / 2;

        const animate = (currentTime) => {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / scrollDuration, 1);
          window.scrollTo(0, startY + distance * easeInOutCubic(progress));
          if (progress < 1) requestAnimationFrame(animate);
          else resolve();
        };

        requestAnimationFrame(animate);
      }),
    duration
  );
}

async function capture(page, name) {
  await page.screenshot({
    path: path.join(demoDirectory, `${name}.png`),
    fullPage: false,
  });
}

test("record a professional portfolio walkthrough", async ({ page }, testInfo) => {
  fs.mkdirSync(demoDirectory, { recursive: true });

  const browserErrors = [];
  const failedResources = [];
  page.on("console", (message) => {
    if (message.type() === "error") browserErrors.push(`console: ${message.text()}`);
  });
  page.on("pageerror", (error) => {
    browserErrors.push(`page: ${error.message}`);
  });
  page.on("requestfailed", (request) => {
    if (
      request.method() !== "HEAD" &&
      request.url().startsWith(testInfo.project.use.baseURL)
    ) {
      failedResources.push(
        `${request.method()} ${request.url()}: ${
          request.failure()?.errorText || "request failed"
        }`
      );
    }
  });
  page.on("response", (response) => {
    if (
      response.url().startsWith(testInfo.project.use.baseURL) &&
      response.status() >= 400
    ) {
      failedResources.push(`${response.status()} ${response.url()}`);
    }
  });

  const video = page.video();

  await page.goto("/?demo=1", { waitUntil: "networkidle" });
  await expect(page.locator("#home")).toBeVisible();
  await pause(page, 2600);
  await capture(page, "01-hero");

  await slowScrollTo(page, "#about", 1900);
  await pause(page, 1800);
  await capture(page, "02-about");

  await slowScrollTo(page, "#skills", 1900);
  await pause(page, 1900);
  await capture(page, "03-skills");

  await slowScrollTo(page, "#projects", 2100);
  await pause(page, 2000);
  await capture(page, "04-projects-all");

  const laravelFilter = page.getByRole("button", { name: "Laravel", exact: true });
  await laravelFilter.click();
  await pause(page, 1500);
  await capture(page, "05-projects-laravel");

  const ecommerceFilter = page.getByRole("button", {
    name: "E-commerce",
    exact: true,
  });
  await ecommerceFilter.click();
  await pause(page, 1500);

  const firstProjectDetails = page.locator(".project-card").first().getByRole("button", {
    name: /View details for/i,
  });
  await firstProjectDetails.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await pause(page, 1800);
  await capture(page, "06-project-case-study");

  await page.getByRole("button", { name: "Close project details" }).click();
  await pause(page, 900);

  await page.getByRole("button", { name: "All", exact: true }).click();
  await pause(page, 1000);

  await slowScrollTo(page, "#contact", 2200);
  await pause(page, 1800);

  await page.locator('input[name="from_name"]').fill("LinkedIn Demo Viewer");
  await page.locator('input[name="from_email"]').fill("demo@example.com");
  await page.locator('input[name="from_subject"]').fill("Portfolio collaboration");
  await page
    .locator('textarea[name="message"]')
    .fill("Your portfolio looks great. Let’s discuss a full-stack web project.");

  await page.getByRole("button", { name: "Send message" }).click();
  await expect(
    page.getByText("Demo mode: form completed without sending an email.")
  ).toBeVisible();
  await pause(page, 1800);
  await capture(page, "07-contact-demo");
  await expect(page.locator("form[data-demo-mode='true']")).toBeVisible();

  // The ?demo=1 guard allows the CTA interaction without calling EmailJS.
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "smooth" }));
  await pause(page, 2200);

  expect(
    browserErrors,
    `Browser errors were detected:\n${browserErrors.join("\n")}`
  ).toEqual([]);
  expect(
    failedResources,
    `Failed local resources were detected:\n${failedResources.join("\n")}`
  ).toEqual([]);

  await page.close();

  if (video) {
    const videoPath = path.join(demoDirectory, "omar-ramadan-portfolio-demo.webm");
    await video.saveAs(videoPath);
    testInfo.attachments.push({
      name: "portfolio-demo-video",
      path: videoPath,
      contentType: "video/webm",
    });
  }
});
