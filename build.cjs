/* Build one offline HTML page from the LaTeX source.
   npm install (development only), then npm run build. */
const fs = require('node:fs');
const path = require('node:path');
const katex = require(process.env.KATEX_PATH || 'katex');
const file = name => path.join(__dirname, name);
const [markup, script] = fs.readFileSync(file('source.html'), 'utf8').split('<script id="lab-script">');
if (!script) throw Error('Missing lab script');
let count = 0;
function compile(text, inScript = false) {
  return text.replace(/\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]/g, (_, inline, block) => {
    const displayMode = block !== undefined;
    const tex = displayMode ? block : inline;
    const math = katex.renderToString(tex, { output: 'mathml', displayMode, throwOnError: true, strict: 'ignore' });
    count++;
    // Script-side math is embedded only in trusted static template literals.
    return inScript ? math.replace(/\\/g, '\\\\') : math;
  });
}
const result = compile(markup) + '<script id="lab-script">' + compile(script, true);
fs.writeFileSync(file('index.html'), result);
console.log('Rendered ' + count + ' LaTeX expressions to offline MathML.');
