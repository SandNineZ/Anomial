// Recovered factory; IDs 82501. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
e => {
  "use strict";

  function t(e) {
    return /^instanceLayer(?:_[1-9]\d*)?$/.test(e);
  }
  function r(e) {
    return Object.keys(e).filter(t).sort((e, t) => {
      let r = e => "instanceLayer" === e ? 0 : Number(e.slice(14));
      return r(e) - r(t);
    });
  }
  function i(e) {
    return r(e.params).map(t => {
      let r = e.params[t]?.value;
      return "string" == typeof r ? r : "";
    });
  }
  e.s(["isParticleSourceParam", 0, t, "particleSourceIds", 0, function (e) {
    return [...new Set(r(e).map(t => e[t]).filter(e => "string" == typeof e && e.length > 0))];
  }, "particleSourceOptionsFor", 0, function (e, t, r, n) {
    let a = new Set(i(r).filter((e, t) => t !== n).filter(Boolean));
    return e.layers.filter(e => e.id !== t.id && "audio" !== e.props.type && !a.has(e.id));
  }, "particleSourceSlots", 0, i, "setParticleSourceSlots", 0, function (e, t) {
    for (let t of r(e.params)) delete e.params[t];
    for (let [r, i] of (t.length ? t : [""]).entries()) e.params[0 === r ? "instanceLayer" : `instanceLayer_${r}`] = {
      value: i,
      keyframes: []
    };
  }]);
}
