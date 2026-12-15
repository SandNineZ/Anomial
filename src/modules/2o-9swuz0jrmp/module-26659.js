// Recovered factory; IDs 26659. Original names not inferred.
// Bundle: out/_next/static/chunks/2o-9swuz0jrmp.js
(e, t, r) => {
  "use strict";

  Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    HTML_LIMITED_BOT_UA_RE: function () {
      return l.HTML_LIMITED_BOT_UA_RE;
    },
    HTML_LIMITED_BOT_UA_RE_STRING: function () {
      return o;
    },
    getBotType: function () {
      return s;
    },
    isBot: function () {
      return c;
    }
  };
  for (var a in n) Object.defineProperty(r, a, {
    enumerable: !0,
    get: n[a]
  });
  let l = e.r(60406),
    u = /Googlebot(?!-)|Googlebot$/i,
    o = l.HTML_LIMITED_BOT_UA_RE.source;
  function i(e) {
    return l.HTML_LIMITED_BOT_UA_RE.test(e);
  }
  function c(e) {
    return u.test(e) || i(e);
  }
  function s(e) {
    return u.test(e) ? "dom" : i(e) ? "html" : void 0;
  }
}
