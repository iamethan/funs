import fs from 'node:fs';

const [templatePath, cssPath, jsPath, outPath] = process.argv.slice(2);
if (!templatePath || !cssPath || !jsPath || !outPath) {
  console.error('Usage: node tools/inline.mjs <template.html> <styles.css> <bundle.js> <out.html>');
  process.exit(1);
}

const template = fs.readFileSync(templatePath, 'utf8');
const css = fs.readFileSync(cssPath, 'utf8');
// Escape </script so inline JS can never prematurely terminate the script tag
const js = fs.readFileSync(jsPath, 'utf8').replace(/<\/script/gi, '<\\/script');

const html = template
  .replace('/* __INLINE_CSS__ */', () => css)
  .replace('/* __INLINE_JS__ */', () => js);

fs.writeFileSync(outPath, html, 'utf8');
console.log(`Built standalone offline HTML: ${outPath} (${(Buffer.byteLength(html) / 1024).toFixed(1)} KB)`);
