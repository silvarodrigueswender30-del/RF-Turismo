import { execSync, spawn } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { chromium } from '../../../pousada-eliiy-zita-pedro/05-motion/anuncio-v2/motion-engine/node_modules/playwright-core/index.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE_DIR = path.resolve(__dirname, '..');
const PROJ_DIR = path.resolve(SITE_DIR, '..');
const QA_DIR = path.join(PROJ_DIR, '06-qa', 'screenshots-seo-geo');
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const EXPECTED_DOMAIN = 'https://rfpasseiosdelanchaubatuba.com.br';

fs.mkdirSync(QA_DIR, { recursive: true });

if (!process.argv.includes('--skip-build')) {
  console.log('1) Executando next build...');
  execSync('npm run build', { cwd: SITE_DIR, stdio: 'inherit' });
}

const PORT = 3459;
const BASE_URL = `http://127.0.0.1:${PORT}`;
console.log(`2) Iniciando next start em ${BASE_URL}...`);
const srv = spawn('npx.cmd', ['next', 'start', '-H', '127.0.0.1', '-p', String(PORT)], {
  cwd: SITE_DIR,
  stdio: 'pipe',
  shell: true,
});

async function waitForServer(url, timeoutMs = 25000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const r = await fetch(url);
      if (r.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`Timeout aguardando ${url}`);
}

const report = {
  date: new Date().toISOString(),
  domain: EXPECTED_DOMAIN,
  endpoints: {},
  seoGeo: {},
  viewports: {},
  consoleErrors: [],
  passed: true,
};

try {
  await waitForServer(BASE_URL);

  // 1. Verificar endpoints SEO / GEO
  for (const ep of ['/', '/robots.txt', '/sitemap.xml', '/llms.txt', '/llms-full.txt']) {
    const res = await fetch(`${BASE_URL}${ep}`);
    const body = await res.text();
    const hasLegacy = body.includes('rfturismoprojeto');
    const hasNewDomain = ep === '/' ? body.includes(EXPECTED_DOMAIN) : body.includes('rfpasseiosdelanchaubatuba.com.br');
    report.endpoints[ep] = {
      status: res.status,
      bytes: Buffer.byteLength(body, 'utf8'),
      hasLegacyDomain: hasLegacy,
      hasOfficialDomain: hasNewDomain,
    };
    if (res.status !== 200 || hasLegacy || !hasNewDomain) report.passed = false;
  }

  // 2. Playwright checks em 375 e 1440
  const browser = await chromium.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-gpu-sandbox'],
  });

  try {
    for (const vp of [
      { name: '1440', width: 1440, height: 900 },
      { name: '375', width: 375, height: 812 },
    ]) {
      const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
      page.on('console', (m) => {
        if (m.type() === 'error') report.consoleErrors.push(`${vp.name}: ${m.text()}`);
      });
      page.on('pageerror', (e) => report.consoleErrors.push(`${vp.name}: ${e.message}`));

      await page.goto(BASE_URL, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(800);

      if (vp.name === '1440') {
        report.seoGeo = await page.evaluate((expected) => {
          const lang = document.documentElement.lang;
          const title = document.title;
          const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href') || '';
          const ogUrl = document.querySelector('meta[property="og:url"]')?.getAttribute('content') || '';
          const geoRegion = document.querySelector('meta[name="geo.region"]')?.getAttribute('content') || '';
          const llmsLink = document.querySelector('link[href="/llms.txt"]')?.getAttribute('href') || '';
          const ldScripts = [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => {
            try { return JSON.parse(s.textContent || '{}'); } catch { return null; }
          });
          const graphTypes = ldScripts.flatMap((d) =>
            Array.isArray(d?.['@graph']) ? d['@graph'].flatMap((n) => (Array.isArray(n['@type']) ? n['@type'] : [n['@type']])) : []
          );
          const anchors = {
            frota: Boolean(document.getElementById('frota')),
            depoimentos: Boolean(document.getElementById('depoimentos')),
            servicos: Boolean(document.getElementById('servicos')),
            valores: Boolean(document.getElementById('valores')),
            faq: Boolean(document.getElementById('faq')),
            contato: Boolean(document.getElementById('contato')),
          };
          const mainCount = document.querySelectorAll('main').length;
          const legacyRefs = document.documentElement.outerHTML.includes('rfturismoprojeto');
          return {
            lang,
            title,
            canonical,
            canonicalOk: canonical === expected || canonical === `${expected}/`,
            ogUrl,
            geoRegion,
            llmsLink,
            graphTypes,
            anchors,
            mainCount,
            legacyRefs,
          };
        }, EXPECTED_DOMAIN);

        const s = report.seoGeo;
        if (
          s.lang !== 'pt-BR' ||
          !s.canonicalOk ||
          s.geoRegion !== 'BR-SP' ||
          s.llmsLink !== '/llms.txt' ||
          !s.graphTypes.includes('LocalBusiness') ||
          !s.graphTypes.includes('FAQPage') ||
          !s.anchors.frota ||
          !s.anchors.depoimentos ||
          s.mainCount !== 1 ||
          s.legacyRefs
        ) {
          report.passed = false;
        }
      }

      const overflowX = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 1
      );
      report.viewports[vp.name] = { overflowX };
      if (overflowX) report.passed = false;

      await page.screenshot({ path: path.join(QA_DIR, `hero-${vp.name}.png`) });
      await page.close();
    }
  } finally {
    await browser.close();
  }
} finally {
  try {
    execSync(`taskkill /PID ${srv.pid} /T /F`, { stdio: 'ignore' });
  } catch {}
}

if (report.consoleErrors.length > 0) report.passed = false;

const md = `# Auditoria SEO, GEO e Domínio — RF Turismo Ubatuba

- **Data:** ${report.date}
- **Domínio oficial:** \`${EXPECTED_DOMAIN}\`
- **Status:** ${report.passed ? 'APROVADO (0 pendências críticas)' : 'REPROVADO'}
- **Console errors:** ${report.consoleErrors.length}

\`\`\`json
${JSON.stringify(report, null, 2)}
\`\`\`
`;
fs.writeFileSync(path.join(PROJ_DIR, '06-qa', 'AUDITORIA-ULTIMA.md'), md, 'utf8');
console.log('AUDITORIA RESULTADO:', JSON.stringify(report));
if (!report.passed) process.exit(1);
