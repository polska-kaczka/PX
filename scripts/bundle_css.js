const fs = require('fs');
const path = require('path');

const cssFiles = [
  '_ds/px-kabel-design-system-4b5399ce-f631-4946-9ec5-5f66bc6e9b3e/tokens/fonts.css',
  '_ds/px-kabel-design-system-4b5399ce-f631-4946-9ec5-5f66bc6e9b3e/tokens/colors.css',
  '_ds/px-kabel-design-system-4b5399ce-f631-4946-9ec5-5f66bc6e9b3e/tokens/typography.css',
  '_ds/px-kabel-design-system-4b5399ce-f631-4946-9ec5-5f66bc6e9b3e/tokens/spacing.css',
  '_ds/px-kabel-design-system-4b5399ce-f631-4946-9ec5-5f66bc6e9b3e/tokens/radius.css',
  '_ds/px-kabel-design-system-4b5399ce-f631-4946-9ec5-5f66bc6e9b3e/tokens/elevation.css',
  '_ds/px-kabel-design-system-4b5399ce-f631-4946-9ec5-5f66bc6e9b3e/tokens/base.css',
  '_ds/px-kabel-design-system-4b5399ce-f631-4946-9ec5-5f66bc6e9b3e/styles.css',
  'custom/typography.css',
  'custom/animations.css',
  'custom/sections.css',
  'custom/header.css',
  'custom/responsive.css'
];

function minifyCss(content) {
  return content
    .replace(/\/\*[\s\S]*?\*\//g, '') // remove comments
    // NOTE: `+` and `~` are deliberately NOT in this character class.
    // CSS requires whitespace around `+`/`-` inside calc(); stripping it
    // produces calc(100%+6px), which the parser rejects outright.
    .replace(/\s*([{}:;,>])\s*/g, '$1') // remove spacing around symbols
    .replace(/;\}/g, '}') // remove trailing semicolons
    .replace(/\s+/g, ' ') // collapse whitespace
    .trim();
}

let combined = '';
for (const relPath of cssFiles) {
  const fullPath = path.join(__dirname, '..', relPath);
  if (fs.existsSync(fullPath)) {
    combined += '\n' + fs.readFileSync(fullPath, 'utf8');
  } else {
    console.warn('File not found:', relPath);
  }
}

const minified = minifyCss(combined);
const outPath = path.join(__dirname, '../custom/bundle.min.css');
fs.writeFileSync(outPath, minified, 'utf8');
console.log(`Successfully generated bundle.min.css (${(minified.length / 1024).toFixed(1)} KB)`);
