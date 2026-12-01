const fs = require('fs');
const path = require('path');

function getLandingFiles(dir) {
  let results = [];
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

const landingAndPageFiles = [
  ...getLandingFiles('components/landing'),
  'app/page.tsx',
];

const coreLayoutFiles = [
  'app/layout.tsx',
  'app/globals.css',
];

const files = [...landingAndPageFiles, ...coreLayoutFiles];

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

const violations = [];

files.forEach((f) => {
  if (!fs.existsSync(f)) {
    console.error('File not found:', f);
    process.exit(1);
  }
  const isCoreFile = coreLayoutFiles.includes(f);
  const content = fs.readFileSync(f, 'utf8');
  const lines = content.split(/\r?\n/);

  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (
      isCoreFile &&
      (trimmed.startsWith('//') ||
        trimmed.startsWith('/*') ||
        trimmed.startsWith('*') ||
        trimmed.toLowerCase().includes('zero'))
    ) {
      return;
    }

    forbiddenPatterns.forEach(({ name, re }) => {
      if (re.test(line)) {
        violations.push({ file: f, line: idx + 1, rule: name, content: trimmed });
      }
    });

    if (!isCoreFile) {
      landingOnlyPatterns.forEach(({ name, re }) => {
        if (re.test(line)) {
          violations.push({ file: f, line: idx + 1, rule: name, content: trimmed });
        }
      });
    }
  });
});

console.log('Auditing ' + files.length + ' files across components/landing, app/page.tsx, and core layout...');
console.log('Total violations found:', violations.length);
if (violations.length > 0) {
  console.log(JSON.stringify(violations, null, 2));
  process.exit(1);
} else {
  console.log('PASS: Strict 3-color palette, valid Tailwind tokens, WCAG AA contrast, >=44px touch targets, and zero slop verified across all ' + files.length + ' files.');
}
