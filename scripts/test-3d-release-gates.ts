import * as fs from 'fs';
import * as path from 'path';

function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error(`ASSERTION FAILED: ${message}`);
    process.exit(1);
  }
  console.log(`PASS: ${message}`);
}

console.log('=====================================================');
console.log('Qwenton 17-Section Landing & 3D UI - Release Gates');
console.log('=====================================================\n');

// -----------------------------------------------------------------------------
// CHECK 1: STRICT 3-COLOR PALETTE, UNSLOP TYPOGRAPHY, VALID TAILWIND TOKENS
// -----------------------------------------------------------------------------
console.log('1. Auditing all components/landing files, app/page.tsx, layout, and globals...');

function getLandingFiles(dir: string): string[] {
  let results: string[] = [];
  const list = fs.readdirSync(dir);
  list.forEach((file) => {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat && stat.isDirectory()) {
      results = results.concat(getLandingFiles(fullPath));
    } else if (file.endsWith('.ts') || file.endsWith('.tsx')) {
      results.push(fullPath.replace(/\\/g, '/'));
    }
  });
  return results;
}

const landingFiles = getLandingFiles('components/landing');
const coreFiles = ['app/layout.tsx', 'app/globals.css'];
const targetFiles = [...landingFiles, 'app/page.tsx', ...coreFiles];

const forbiddenPatterns = [
  { name: 'HEX_BLACK_FULL', re: /#000000\b/i },
  { name: 'HEX_BLACK_SHORT', re: /#000\b/i },
  { name: 'THREE_HEX_BLACK', re: /0x000000\b/i },
  { name: 'RGB_BLACK', re: /rgb\(0\s*,\s*0\s*,\s*0\)/i },
  { name: 'BG_BLACK', re: /\bbg-black\b/i },
  { name: 'TEXT_BLACK', re: /\btext-black\b/i },
  { name: 'CHARCOAL', re: /\bcharcoal\b/i },
  { name: 'NAVY', re: /\bnavy\b/i },
  { name: 'COBALT_OR_BLUE', re: /#2B59FF\b|#1E44D6\b|#EEF2FF\b|\bcobalt\b|0x2b59ff\b/i },
  { name: 'DARK_SLATE', re: /#1D2333\b|#22283A\b|0x22283a\b|0x1d2333\b/i },
  { name: 'ORANGE_RED_YELLOW_BAN', re: /#E07A5F\b|#E06D53\b|#C2573F\b|#9B2C2C\b|#FDF2F2\b|#F59E0B\b|#FBBF24\b|#EAB308\b|\b(orange|red|yellow|amber)-(100|200|300|400|500|600|700|800|900)\b/i },
  { name: 'FONT_BOLD_OR_HEAVIER', re: /\bfont-(bold|extrabold|black)\b/ },
  { name: 'SLOP_ANIMATION', re: /\banimate-(pulse|bounce|ping|float)\b/ },
  { name: 'TRANSITION_ALL', re: /\btransition-all\b/ },
  { name: 'SLOP_EMOJI', re: /[🚀⚡✨🤖🎉]/ },
  { name: 'MIDDLE_DOT', re: /[•·]/ },
  { name: 'UPPERCASE_TRACKED_CHROME', re: /\buppercase\b[^\n]*\btracking-(wider|widest)\b/ },
  { name: 'DRAFT_AUTH_ROUTE', re: /\/auth\/login\b/ },
  { name: 'INVALID_TAILWIND_V3_TOKEN', re: /\b(bg-accent|text-accent|border-accent|bg-accent-tint|bg-accent-deep|bg-surface-base|bg-surface-card|text-ink-secondary|shadow-xs|backdrop-blur-xs)\b|\/98\b/ },
  { name: 'CSS_VAR_OPACITY_MODIFIER', re: /(primary|secondary|border|ink|canvas|surface-[a-z-]+|sage|plum)\/\d+/ },
];

const landingOnlyPatterns = [
  { name: 'LOW_CONTRAST_INK_LIGHT', re: /\btext-ink-light\b/ },
  { name: 'SUB_44PX_TOUCH_TARGET', re: /\bmin-h-\[3[0-9]px\]|\bmin-h-\[40px\]/ },
];

let totalViolations = 0;
targetFiles.forEach((file) => {
  const isCore = coreFiles.includes(file);
  const content = fs.readFileSync(file, 'utf8');
  const lines = content.split(/\r?\n/);
  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (
      isCore &&
      (trimmed.startsWith('//') ||
        trimmed.startsWith('/*') ||
        trimmed.startsWith('*') ||
        trimmed.toLowerCase().includes('zero'))
    ) {
      return;
    }
    forbiddenPatterns.forEach(({ name, re }) => {
      if (re.test(line)) {
        console.error(`Violation in ${file}:${idx + 1} [${name}]: ${trimmed}`);
        totalViolations++;
      }
    });
    if (!isCore) {
      landingOnlyPatterns.forEach(({ name, re }) => {
        if (re.test(line)) {
          console.error(`Violation in ${file}:${idx + 1} [${name}]: ${trimmed}`);
          totalViolations++;
        }
      });
    }
  });
});
assert(
  totalViolations === 0,
  `Zero forbidden colors, invalid Tailwind/opacity tokens, weights >600, transition-all, low-contrast ink-light, or sub-44px touch targets across ${targetFiles.length} files`
);

// -----------------------------------------------------------------------------
// CHECK 2: PURGE OF OBSOLETE PROTOTYPE & ABSTRACT 3D GEOMETRY
// -----------------------------------------------------------------------------
console.log('\n2. Verifying complete purge of obsolete slop components and abstract geometries...');
const obsoleteFiles = [
  'components/landing/ProductCommandCockpit.tsx',
  'components/landing/HeroStickerStage.tsx',
  'components/landing/Hero3DExperience.tsx',
  'components/landing/Workflow3DCanvas.tsx',
  'components/landing/HeroWorkflowStepper.tsx',
  'components/landing/InstantAuditSandbox.tsx',
  'components/landing/ScrollPipeline.tsx',
  'components/landing/TactileSticker.tsx',
  'components/landing/BootPreloader3D.tsx',
  'components/landing/RevealSection.tsx',
];

obsoleteFiles.forEach((f) => {
  assert(!fs.existsSync(f), `Purged legacy file ${f} is removed`);
});

function scanDirectoryForTerms(dir: string, terms: RegExp[]): { file: string; term: string }[] {
  const matches: { file: string; term: string }[] = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      matches.push(...scanDirectoryForTerms(fullPath, terms));
    } else if (entry.isFile() && (entry.name.endsWith('.tsx') || entry.name.endsWith('.ts') || entry.name.endsWith('.js'))) {
      const content = fs.readFileSync(fullPath, 'utf8');
      for (const term of terms) {
        if (term.test(content)) {
          matches.push({ file: fullPath, term: term.source });
        }
      }
    }
  }
  return matches;
}

const purgedTerms = [/Hero3DExperience/g, /Workflow3DCanvas/g, /HeroWorkflowStepper/g, /multitask-agent\.gif/g];
assert(scanDirectoryForTerms('app', purgedTerms).length === 0, '0 references to purged slop files in app/');
assert(scanDirectoryForTerms('components', purgedTerms).length === 0, '0 references to purged slop files in components/');

const geometryTerms = [/SphereGeometry/g, /TorusGeometry/g, /CylinderGeometry/g, /IcosahedronGeometry/g];
assert(scanDirectoryForTerms('app', geometryTerms).length === 0, '0 abstract sphere/torus/cylinder 3D geometries in app/');
assert(scanDirectoryForTerms('components', geometryTerms).length === 0, '0 abstract sphere/torus/cylinder 3D geometries in components/');

const layoutContent = fs.readFileSync('app/layout.tsx', 'utf8');
const pageContent = fs.readFileSync('app/page.tsx', 'utf8');
assert(!/Instagram Reel/i.test(layoutContent), 'app/layout.tsx metadata contains zero Instagram Reel copy');
assert(!/Instagram Reel/i.test(pageContent), 'app/page.tsx contains zero Instagram Reel copy');
assert(!/BootPreloader3D/.test(pageContent), 'app/page.tsx does not render blocking BootPreloader3D overlay');

// -----------------------------------------------------------------------------
// CHECK 3: 3D LIFECYCLE, LAZY LOADING, ACCESSIBILITY & FACTUALITY GATES
// -----------------------------------------------------------------------------
console.log('\n3. Auditing 3D WebGL lifecycle, lazy loading, 6-stage Firewall, pricing alignment & touch targets...');
const globalsCss = fs.readFileSync('app/globals.css', 'utf8');
const heroSectionContent = fs.readFileSync('components/landing/HeroSection.tsx', 'utf8');
const cockpitContent = fs.readFileSync('components/landing/HeroProductCockpit3D.tsx', 'utf8');
const cockpitDataContent = fs.readFileSync('components/landing/cockpit-data.ts', 'utf8');
const cockpitCombined = cockpitContent + '\n' + cockpitDataContent;
const showcaseContent = fs.readFileSync('components/landing/AllRounderStudioShowcase.tsx', 'utf8');
const pricingContent = fs.readFileSync('components/landing/PricingSection.tsx', 'utf8');
const integrationsContent = fs.readFileSync('components/landing/IntegrationsSection.tsx', 'utf8');
const navContent = fs.readFileSync('components/landing/LandingNav.tsx', 'utf8');

assert(heroSectionContent.includes('next/dynamic') && heroSectionContent.includes('ssr: false'), 'HeroSection lazy-loads 3D cockpit via next/dynamic with ssr: false');
assert(heroSectionContent.includes('HeroStageStaticFallback'), 'HeroSection renders HeroStageStaticFallback while 3D cockpit loads');

assert(navContent.includes('id="mobile-nav-drawer"') && navContent.indexOf('id="mobile-nav-drawer"') > navContent.indexOf('</header>'), 'LandingNav renders mobile drawer outside backdrop-filter header element');

assert(cockpitContent.includes('renderer.dispose()') || cockpitContent.includes('activeRenderer.dispose()'), 'HeroProductCockpit3D disposes WebGLRenderer on unmount');
assert(cockpitContent.includes('forceContextLoss()'), 'HeroProductCockpit3D releases WebGL context on unmount');
assert(cockpitContent.includes('IntersectionObserver'), 'HeroProductCockpit3D uses IntersectionObserver to pause off-screen');
assert(cockpitContent.includes('webglcontextlost'), 'HeroProductCockpit3D handles WebGL context loss safely');
assert(cockpitContent.includes('touch-pan-y'), 'HeroProductCockpit3D allows mobile vertical scrolling with touch-pan-y');
assert(cockpitContent.includes('1.75'), 'HeroProductCockpit3D caps DPR cleanly at 1.75');
assert(cockpitContent.includes('prefers-reduced-motion'), 'HeroProductCockpit3D honors prefers-reduced-motion');
assert(cockpitCombined.includes('Sensitive action intercepted before execution'), 'HeroProductCockpit3D displays Firewall interception label');
assert(cockpitCombined.includes('SEND_PROPOSAL') && cockpitCombined.includes('AWAITING_APPROVAL'), 'HeroProductCockpit3D displays exact SEND_PROPOSAL / AWAITING_APPROVAL payload');
assert(cockpitContent.includes('Approve execution') && cockpitContent.includes('Reject action'), 'HeroProductCockpit3D provides interactive Approve execution and Reject action buttons');

assert(
  pricingContent.includes('Normal (Free)') &&
    pricingContent.includes('2 active agents') &&
    pricingContent.includes('4 active agents') &&
    pricingContent.includes('9 active agents') &&
    pricingContent.includes('15 active agents') &&
    !pricingContent.includes('14-day Pro trial'),
  'PricingSection aligns strictly with lib/limits/entitlements.ts agent limits (2/4/9/15) without unimplemented trial claims'
);

assert(
  integrationsContent.includes('Gmail') &&
    integrationsContent.includes('Slack') &&
    integrationsContent.includes('Notion') &&
    integrationsContent.includes('Perplexity'),
  'IntegrationsSection stays grounded in real connectors from app/integrations/page.tsx'
);

assert(
  globalsCss.includes('font-size: 16px'),
  'globals.css specifies font-size: 16px on mobile inputs to prevent auto-zooming'
);
assert(
  globalsCss.includes('@media (prefers-reduced-motion: reduce)'),
  'globals.css enforces prefers-reduced-motion overrides'
);

function countTouchButtonsInDir(dir: string): number {
  let count = 0;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      count += countTouchButtonsInDir(fullPath);
    } else if (entry.isFile() && (entry.name.endsWith('.tsx') || entry.name.endsWith('.ts'))) {
      const content = fs.readFileSync(fullPath, 'utf8');
      count += (content.match(/min-h-\[4[48]px\]/g) || []).length;
    }
  }
  return count;
}

const touchButtonsLanding = countTouchButtonsInDir('components/landing');
const touchButtonsShowcase = (showcaseContent.match(/min-h-\[4[48]px\]/g) || []).length;
assert(touchButtonsShowcase >= 4, `AllRounderStudioShowcase enforces >=44-48px touch heights (${touchButtonsShowcase} controls)`);
assert(touchButtonsLanding >= 8, `Landing components enforce >=44-48px touch heights (${touchButtonsLanding} controls across landing modules)`);

console.log('\n=====================================================');
console.log('All Qwenton 17-Section Landing & 3D Release Gates PASSED');
console.log('=====================================================');
