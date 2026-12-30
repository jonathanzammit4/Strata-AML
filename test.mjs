import { questions } from "./practice.js";
import { plot, controls } from "./experiments.js";
import { equation } from "./equations.js";
import { chromium } from "playwright-core";
import { preview } from "vite";
import { lessons } from "./course.js";
import { python } from "./labs.js";
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
for (const l of lessons) {
  assert(python[l.id]);
  l.steps.forEach((s, i) => assert(equation(l.id, i)));
  if (controls[l.id])
    for (const index of [1, 2, 4])
      assert(
        !/NaN|="undefined"/.test(
          plot(
            l.id,
            controls[l.id].map((row) => row[index]),
          ).join(""),
        ),
      );
}
for (const [id, value] of Object.entries({
  metrics: 0.667,
  quality: "31.141 dB",
  means: 73.508,
  density: "3 / 2",
  attention: 2.575,
  multiple: 14,
  lstm: 0.233,
}))
  assert.equal(
    plot(
      id,
      controls[id].map((s) => s[4]),
    )[2],
    value,
  );
for (const code of Object.values(python))
  console.log(execFileSync("python3", ["-c", code]).toString());
const server = await preview({
  preview: { host: "127.0.0.1", port: 4175, strictPort: true },
});
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
try {
  for (const width of [1440, 375]) {
    const p = await browser.newPage({ viewport: { width, height: 900 } });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.setDefaultTimeout(5000);
    await p.goto("http://127.0.0.1:4175/");
    await p.waitForSelector("#explore");
    assert(
      !/[\u00e2\u00c3\u00c2\ufffd]|undefined/.test(
        await p.locator("aside").textContent(),
      ),
    );
    await p.evaluate(() => document.fonts.ready);
    assert.equal(await p.locator(".lesson").count(), lessons.length);
    assert(
      await p.evaluate(async () => {
        const image = new Image();
        image.src = document.querySelector("link[rel=icon]").href;
        await image.decode();
        return image.naturalWidth > 0;
      }),
    );
    await p.screenshot({ path: "/tmp/home" + width + ".png", fullPage: true });
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await p.click("#explore");
    for (let i = 0; i < 5; i++) {
      await p.locator("[data-topic]").nth(i).click();
      assert(await p.locator(".detail a").count());
    }
    await p.locator("[data-check]").nth(1).click();
    assert((await p.textContent("[role=status]")).startsWith("Correct"));
    await p.click("#resume");
    await p.waitForSelector("#lab");
    await p.screenshot({ path: "/tmp/strata" + width + ".png" });
    await p.click("#theme");
    await p.click("#search");
    await p.fill("dialog input", "residual");
    await p.click("[data-result=linear]");
    for (const l of lessons) {
      await p.goto("http://127.0.0.1:4175/#" + l.id + "/0");
      await p.getByText(l.lab, { exact: true }).waitFor();
      if (width === 1440 && l.id === "attention")
        await p.screenshot({ path: "/tmp/attention.png", fullPage: true });
      await p.locator("input[type=range]").first().press("ArrowRight");
      if (await p.locator("section button").count())
        await p.click("section button");
      await p.click("#reset");
      for (let j = 1; j <= 3; j++) {
        await p.locator("nav button").nth(j).click();
        await p
          .locator("nav .selected")
          .getByText(["", "Mathematics", "Python", "Quiz"][j])
          .waitFor();
        assert(
          await p.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        );
      }
      await p.fill("form input", String(questions[l.id][1]));
      await p.click("form button");
      assert((await p.textContent("form p")).startsWith("Correct"));
      await p.locator(".answer").nth(l.correct).click();
    }
    await p.reload();
    await p.waitForSelector("progress", { state: "attached" });
    assert.equal(
      await p.getAttribute("progress", "value"),
      String(lessons.length),
    );
    await p.goto("http://127.0.0.1:4175/#home");
    assert.equal(await p.getAttribute("#resume", "href"), "#blocks/0");
    await p.click("#resume");
    await p.waitForSelector("#lab");
    assert.deepEqual(errors, []);
  }
} finally {
  await browser.close();
  server.httpServer.close();
}
