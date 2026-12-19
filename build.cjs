/* npm install, then npm run build. The delivered HTML has no required CDN. */
const fs = require('node:fs'), path = require('node:path'), zlib = require('node:zlib');
const katex = require(process.env.KATEX_PATH || 'katex');
const dist = path.dirname(require.resolve(process.env.KATEX_PATH || 'katex'));
const local = name => fs.readFileSync(path.join(__dirname, name), 'utf8');
const asset = name => fs.readFileSync(path.join(dist, name));
const [markup, script] = local('source.html').split('<script id="lab-script">');
if (!script) throw Error('Missing lab script');
let count = 0;
function compile(text, inScript = false) {
  return text.replace(/\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]/g, (_, inline, block) => {
    const displayMode = block !== undefined;
    // Preserve accessible MathML if scripting is disabled. Hydrate it with
    // bundled fonts in the browser. Quiz strings and templates render directly.
    const math = katex.renderToString(block ?? inline, {
      output: inScript ? 'htmlAndMathml' : 'mathml', displayMode, throwOnError: true, strict:'error'
    });
    count++;
    return inScript ? math.replace(/\\/g, '\\\\') : math;
  });
}
const css = asset('katex.min.css').toString().replace(/@font-face\{[^}]*\}/g, face => {
  const file = face.match(/url\(([^)]+\.woff2)\)/)[1];
  if (!/_(AMS|Main|Math|Size[1-4])-(Regular|Italic)\./.test(file)) return '';
  return face.slice(0, face.indexOf('src:')) + 'src:url(data:font/woff2;base64,' +
    asset(file).toString('base64') + ') format("woff2");font-display:swap}';
});
const engine = local('vendor/skulpt.min.js').replace(/\/\/# sourceMappingURL=.*$/m,'') +
  '\n' + local('vendor/skulpt-modules.js') + '\n' + local('runner.js');
const inline = '<!--\nKaTeX\n' + asset('../LICENSE') + '\nSkulpt\n' + local('vendor/skulpt-license.txt') + '\n-->\n' +
  '<style>'+ css + '</style>\n<script>' + asset('katex.min.js') + '</script>\n' +
  '<script type="application/octet-stream" id="python-engine">' + zlib.gzipSync(engine,{level:9}).toString('base64') + '</script>\n' +
  '<script id="challenges" type="application/json">' + JSON.stringify(JSON.parse(local('labs.json'))).replace(/</g,'\\u003c') + '</script>';
const result = compile(markup).replace('<!-- assets -->',()=>inline) + '<script id="lab-script">' + compile(script.slice(0,script.indexOf('// Interactive supplements')),true) + script.slice(script.indexOf('// Interactive supplements'));
fs.writeFileSync(path.join(__dirname,'index.html'), result);
console.log('Built ' + count + ' LaTeX expressions and a local Python worker in ' + Buffer.byteLength(result) + ' bytes.');
