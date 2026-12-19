// Each run lives in a fresh worker. Only plain text and numbers leave it.
self.onmessage = async ({data:{code,tests}}) => {
  let out = '';
  function write(s) {
    if (out.length + s.length > 12000) throw new Error('Output limit reached. Try fewer print calls.');
    out += s;
  }
  Sk.configure({
    output:write, __future__:Sk.python3, execLimit:3200,
    read(name) {
      if (!Object.hasOwn(Sk.builtinFiles.files,name)) throw Error('Module unavailable in this compact Python runtime.');
      return Sk.builtinFiles.files[name];
    }
  });
  try {
    const checks = '\n\n_rl_answers = [' + tests.map(t=>t[0]).join(', ') + ']\n';
    const mod = await Sk.misceval.asyncToPromise(()=>Sk.importMainWithBody('lab',false,code+checks,true));
    const results = mod.$d._rl_answers.v.map((v,i) => {
      const n = Sk.ffi.remapToJs(v);
      return {pass:typeof n==='number' && Math.abs(n-tests[i][1])<1e-7, value:String(n).slice(0,90)};
    });
    self.postMessage({out,results});
  } catch (e) {
    self.postMessage({out,error:String(e).slice(0,700)});
  }
};
