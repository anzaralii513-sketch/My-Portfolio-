import { chromium } from "playwright";

const OUT     = "C:/Users/ELITEC~1/AppData/Local/Temp/claude/c--Users-ELITE-COMPUTER-portfolio/36460f02-5691-4f57-9873-207a3b80a368/scratchpad";
const URL     = "http://localhost:3000";
const browser = await chromium.launch({ headless: true });

async function open(path, dark, width = 1280, height = 820) {
  const p = await browser.newPage();
  await p.setViewportSize({ width, height });
  if (dark) await p.emulateMedia({ colorScheme: "dark" });
  await p.goto(`${URL}${path}`, { waitUntil: "domcontentloaded", timeout: 30000 });
  await p.waitForTimeout(1400); // wait for loading screen to fade
  return p;
}

/* Scroll progress bar — scroll midway through homepage */
{
  const p = await open("/", true);
  await p.evaluate(() => window.scrollTo({ top: 1800 }));
  await p.waitForTimeout(400);
  await p.screenshot({ path: `${OUT}/p6-scroll-progress.png` });
  await p.close();
}

/* Resume light */
{
  const p = await open("/resume", false);
  await p.screenshot({ path: `${OUT}/p6-resume-light.png` });
  await p.close();
}

/* Blog index light */
{
  const p = await open("/blog", false);
  await p.screenshot({ path: `${OUT}/p6-blog-light.png` });
  await p.close();
}

/* Blog post dark — scroll into body */
{
  const p = await open("/blog/how-i-built-my-erp-system", true);
  await p.evaluate(() => window.scrollTo({ top: 600 }));
  await p.waitForTimeout(300);
  await p.screenshot({ path: `${OUT}/p6-post-body-dark.png` });
  await p.close();
}

await browser.close();
console.log("done");
