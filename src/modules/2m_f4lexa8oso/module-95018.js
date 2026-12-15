// Recovered factory; IDs 95018. Original names not inferred.
// Bundle: out/_next/static/chunks/2m_f4lexa8oso.js
(e, t, r) => {
  function n(e, t, r, n) {
    return Math.round(e / r) + " " + n + (t >= 1.5 * r ? "s" : "");
  }
  t.exports = function (e, t) {
    t = t || {};
    var r,
      i,
      s,
      o,
      a = typeof e;
    if ("string" === a && e.length > 0) {
      var l = e;
      if (!((l = String(l)).length > 100)) {
        var u = /^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(l);
        if (u) {
          var c = parseFloat(u[1]);
          switch ((u[2] || "ms").toLowerCase()) {
            case "years":
            case "year":
            case "yrs":
            case "yr":
            case "y":
              return 315576e5 * c;
            case "weeks":
            case "week":
            case "w":
              return 6048e5 * c;
            case "days":
            case "day":
            case "d":
              return 864e5 * c;
            case "hours":
            case "hour":
            case "hrs":
            case "hr":
            case "h":
              return 36e5 * c;
            case "minutes":
            case "minute":
            case "mins":
            case "min":
            case "m":
              return 6e4 * c;
            case "seconds":
            case "second":
            case "secs":
            case "sec":
            case "s":
              return 1e3 * c;
            case "milliseconds":
            case "millisecond":
            case "msecs":
            case "msec":
            case "ms":
              return c;
            default:
              break;
          }
        }
      }
      return;
    }
    if ("number" === a && isFinite(e)) {
      return t.long ? (i = Math.abs(r = e)) >= 864e5 ? n(r, i, 864e5, "day") : i >= 36e5 ? n(r, i, 36e5, "hour") : i >= 6e4 ? n(r, i, 6e4, "minute") : i >= 1e3 ? n(r, i, 1e3, "second") : r + " ms" : (o = Math.abs(s = e)) >= 864e5 ? Math.round(s / 864e5) + "d" : o >= 36e5 ? Math.round(s / 36e5) + "h" : o >= 6e4 ? Math.round(s / 6e4) + "m" : o >= 1e3 ? Math.round(s / 1e3) + "s" : s + "ms";
    }
    throw Error("val is not a non-empty string or a valid number. val=" + JSON.stringify(e));
  };
}
