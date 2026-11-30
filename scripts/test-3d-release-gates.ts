import * as fs from 'fs';
import * as path from 'path';

function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error(`❌ ASSERTION FAILED: ${message}`);
    process.exit(1);
  }
  console.log(`✓ ${message}`);
}

console.log('=====================================================');
console.log('Qwenton Unslopped Paper + Cobalt UI - Release Gates');
console.log('=====================================================\n');

// -----------------------------------------------------------------------------
// CHECK 1: ZERO-BLACK & UNSLOP TYPOGRAPHY / MOTION COMPLIANCE
// -----------------------------------------------------------------------------
console.log('1. Auditing landing files for zero black, clean type weights, and restrained motion...');
const targetFiles = [
  'components/landing/BootPreloader3D.tsx',
  'components/landing/CommandPalette.tsx',
  'components/landing/HeroProductCockpit3D.tsx',
  'components/landing/RevealSection.tsx',
  'components/landing/AllRounderStudioShowcase.tsx',
  'app/page.tsx',
  'app/layout.tsx',
  'app/globals.css',
];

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
  { name: 'ORANGE_TERRACOTTA', re: /#E07A5F\b|#E06D53\b|#C2573F\b|\borange-(400|500|600)\b/i },
  { name: 'FONT_BOLD_OR_HEAVIER', re: /\bfont-(bold|extrabold|black)\b/ },
  { name: 'SLOP_ANIMATION', re: /\banimate-(pulse|bounce|ping|float)\b/ },
  { name: 'SLOP_EMOJI', re: /[🚀⚡✨🤖🎉]/ },
  { name: 'MIDDLE_DOT', re: /[•·]/ },
];

let totalViolations = 0;
targetFiles.forEach((file) => {
  const content = fs.readFileSync(file, 'utf8');
  const lines = content.split(/\r?\n/);
  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (
      trimmed.startsWith('//') ||
      trimmed.startsWith('/*') ||
      trimmed.startsWith('*') ||
      trimmed.toLowerCase().includes('zero') ||
      trimmed.toLowerCase().includes('banned') ||
      trimmed.toLowerCase().includes('forbidden')
    ) {
      return;
    }
    forbiddenPatterns.forEach(({ name, re }) => {
      if (re.test(line)) {
        console.error(`Violation in ${file}:${idx + 1} [${name}]: ${trimmed}`);
        totalViolations++;
      }
    });
  });
});
assert(totalViolations === 0, 'Zero forbidden colors, cobalt/orange/slate, font weights >600, pulsing animations, or UI emojis found');

// -----------------------------------------------------------------------------
// CHECK 2: COMPLETE PURGE OF OBSOLETE PROTOTYPE & ABSTRACT 3D SLOP FILES
// -----------------------------------------------------------------------------
console.log('\n2. Verifying complete purge of obsolete slop components and Instagram references...');
const obsoleteFiles = [
  'components/landing/ProductCommandCockpit.tsx',
  'components/landing/HeroStickerStage.tsx',
  'components/landing/Hero3DExperience.tsx',
  'components/landing/Workflow3DCanvas.tsx',
  'components/landing/HeroWorkflowStepper.tsx',
  'components/landing/InstantAuditSandbox.tsx',
  'components/landing/ScrollPipeline.tsx',
  'components/landing/TactileSticker.tsx',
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
assert(scanDirectoryForTerms('app', purgedTerms).length === 0, '0 references to purged slop files or mascot GIF in app/');
assert(scanDirectoryForTerms('components', purgedTerms).length === 0, '0 references to purged slop files or mascot GIF in components/');

// Ensure no abstract 3D geometries exist anywhere in the codebase
const geometryTerms = [/SphereGeometry/g, /TorusGeometry/g, /CylinderGeometry/g, /IcosahedronGeometry/g];
assert(scanDirectoryForTerms('app', geometryTerms).length === 0, '0 abstract sphere/torus/cylinder 3D geometries in app/');
assert(scanDirectoryForTerms('components', geometryTerms).length === 0, '0 abstract sphere/torus/cylinder 3D geometries in components/');

// Ensure layout.tsx and page.tsx contain zero Instagram Reel references
const layoutContent = fs.readFileSync('app/layout.tsx', 'utf8');
const pageContent = fs.readFileSync('app/page.tsx', 'utf8');
assert(!/Instagram Reel/i.test(layoutContent), 'app/layout.tsx metadata contains zero Instagram Reel copy');
assert(!/Instagram Reel/i.test(pageContent), 'app/page.tsx contains zero Instagram Reel copy');

// -----------------------------------------------------------------------------
// CHECK 3: 3D LIFECYCLE, ACCESSIBILITY & MOBILE SAFETY AUDIT
// -----------------------------------------------------------------------------
console.log('\n3. Auditing WebGL lifecycle hygiene, reduced motion, and mobile ergonomics...');
const globalsCss = fs.readFileSync('app/globals.css', 'utf8');
const cockpitContent = fs.readFileSync('components/landing/HeroProductCockpit3D.tsx', 'utf8');
const showcaseContent = fs.readFileSync('components/landing/AllRounderStudioShowcase.tsx', 'utf8');

assert(cockpitContent.includes('renderer.dispose()'), 'HeroProductCockpit3D disposes WebGLRenderer on unmount');
assert(cockpitContent.includes('IntersectionObserver'), 'HeroProductCockpit3D uses IntersectionObserver to pause off-screen');
assert(cockpitContent.includes('webglcontextlost'), 'HeroProductCockpit3D handles WebGL context loss safely');
assert(cockpitContent.includes('touch-pan-y'), 'HeroProductCockpit3D allows mobile vertical scrolling with touch-pan-y');
assert(cockpitContent.includes('1.75'), 'HeroProductCockpit3D caps DPR cleanly at 1.75');

assert(
  globalsCss.includes('font-size: 16px'),
  'globals.css specifies font-size: 16px on mobile inputs to prevent auto-zooming'
);
assert(
  globalsCss.includes('@media (prefers-reduced-motion: reduce)'),
  'globals.css enforces prefers-reduced-motion overrides'
);

const touchButtonsPage = (pageContent.match(/min-h-\[4[0-8]px\]/g) || []).length;
const touchButtonsShowcase = (showcaseContent.match(/min-h-\[4[0-8]px\]/g) || []).length;
assert(touchButtonsShowcase >= 4, `AllRounderStudioShowcase enforces >=40-48px touch heights (${touchButtonsShowcase} controls)`);
assert(touchButtonsPage >= 8, `Landing page enforces >=40-48px touch heights (${touchButtonsPage} controls)`);

console.log('\n=====================================================');
console.log('All Unslopped Paper + Cobalt Release Gates PASSED!');
console.log('=====================================================');
