// Recovered factory; IDs 40895. Original names not inferred.
// Bundle: out/_next/static/chunks/1h4azkfj0pqsm.js
t => {
  "use strict";

  var e = t.i(46228);
  self.onmessage = async t => {
    let {
      id: r,
      blob: a
    } = t.data;
    try {
      let t = await (0, e.decodeExr)(await a.arrayBuffer());
      self.postMessage({
        id: r,
        image: t
      }, {
        transfer: [t.data.buffer]
      });
    } catch (t) {
      self.postMessage({
        id: r,
        error: t instanceof Error ? t.message : "Failed to decode EXR."
      });
    }
  }, t.s([]);
}
