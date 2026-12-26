// Optional stylesheet regeneration. Run with PostCSS 8, Autoprefixer 10 and Tailwind 3 installed.
const fs = require('node:fs');
const postcss = require('postcss');
const tw = require('tailwindcss');
process.chdir(__dirname);
const read = name => fs.readFileSync(name, 'utf8');
const css = [read('styles/templates.css'),read('styles/preview.css'),'@tailwind base; @tailwind components; @tailwind utilities;'].join('\n');
postcss([tw({content:['./**/*.{jsx,js}']}),require('autoprefixer')]).process(css,{from:undefined}).then(({root})=>{
  root.walkRules(rule=>{
    if (rule.parent.name?.endsWith('keyframes')) return;
    rule.selectors=rule.selectors.map(s=>{
      if (['html',':host','body',':root'].includes(s)) return '.m3-site';
      if (s==='*') return '.m3-site, .m3-site *';
      return ':where(.m3-site) '+s;
    });
  });
  fs.writeFileSync('module.css',root.toString());
});
