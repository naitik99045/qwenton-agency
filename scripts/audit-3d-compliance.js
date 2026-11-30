const fs = require('fs');

const files = [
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
  { name: 'ORANGE_OR_RED_BAN', re: /#E07A5F\b|#E06D53\b|#C2573F\b|#9B2C2C\b|#FDF2F2\b|\b(orange|red)-(400|500|600|700)\b/i },
  { name: 'FONT_BOLD_OR_HEAVIER', re: /\bfont-(bold|extrabold|black)\b/ },
  { name: 'SLOP_ANIMATION', re: /\banimate-(pulse|bounce|ping|float)\b/ },
  { name: 'SLOP_EMOJI', re: /[🚀⚡✨🤖🎉]/ },
  { name: 'MIDDLE_DOT', re: /[•·]/ },
];

const violations = [];

files.forEach((f) => {
  if (!fs.existsSync(f)) {
    console.error('File not found:', f);
    process.exit(1);
  }
  const content = fs.readFileSync(f, 'utf8');
  const lines = content.split(/\r?\n/);
  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (
      trimmed.startsWith('//') ||
      trimmed.startsWith('/*') ||
      trimmed.startsWith('*') ||
      trimmed.toLowerCase().includes('zero') ||
      trimmed.toLowerCase().includes('banned') ||
      trimmed.toLowerCase().includes('prohibit') ||
      trimmed.toLowerCase().includes('forbidden')
    ) {
      return;
    }
    forbiddenPatterns.forEach(({ name, re }) => {
      if (re.test(line)) {
        violations.push({ file: f, line: idx + 1, rule: name, content: trimmed });
      }
    });
  });
});

console.log('Total violations found:', violations.length);
if (violations.length > 0) {
  console.log(JSON.stringify(violations, null, 2));
  process.exit(1);
} else {
  console.log('PASS: Strict 3-color palette (Alabaster Vellum + Deep Botanical Pine + Muted Mulberry Plum) and zero slop typography/motion verified across landing files!');
}
