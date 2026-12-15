// Recovered factory; IDs 11197. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
e => {
  "use strict";

  let t = {
      1569: [65152, 0, 0, 0],
      1570: [65153, 65154, 0, 0],
      1571: [65155, 65156, 0, 0],
      1572: [65157, 65158, 0, 0],
      1573: [65159, 65160, 0, 0],
      1574: [65161, 65162, 65163, 65164],
      1575: [65165, 65166, 0, 0],
      1576: [65167, 65168, 65169, 65170],
      1577: [65171, 65172, 0, 0],
      1578: [65173, 65174, 65175, 65176],
      1579: [65177, 65178, 65179, 65180],
      1580: [65181, 65182, 65183, 65184],
      1581: [65185, 65186, 65187, 65188],
      1582: [65189, 65190, 65191, 65192],
      1583: [65193, 65194, 0, 0],
      1584: [65195, 65196, 0, 0],
      1585: [65197, 65198, 0, 0],
      1586: [65199, 65200, 0, 0],
      1587: [65201, 65202, 65203, 65204],
      1588: [65205, 65206, 65207, 65208],
      1589: [65209, 65210, 65211, 65212],
      1590: [65213, 65214, 65215, 65216],
      1591: [65217, 65218, 65219, 65220],
      1592: [65221, 65222, 65223, 65224],
      1593: [65225, 65226, 65227, 65228],
      1594: [65229, 65230, 65231, 65232],
      1601: [65233, 65234, 65235, 65236],
      1602: [65237, 65238, 65239, 65240],
      1603: [65241, 65242, 65243, 65244],
      1604: [65245, 65246, 65247, 65248],
      1605: [65249, 65250, 65251, 65252],
      1606: [65253, 65254, 65255, 65256],
      1607: [65257, 65258, 65259, 65260],
      1608: [65261, 65262, 0, 0],
      1609: [65263, 65264, 0, 0],
      1610: [65265, 65266, 65267, 65268],
      1662: [64342, 64343, 64344, 64345],
      1670: [64378, 64379, 64380, 64381],
      1688: [64394, 64395, 0, 0],
      1705: [64398, 64399, 64400, 64401],
      1711: [64402, 64403, 64404, 64405],
      1740: [64508, 64509, 64510, 64511],
      1746: [64430, 64431, 0, 0],
      1722: [64414, 64415, 0, 0],
      1657: [64358, 64359, 64360, 64361],
      1672: [64392, 64393, 0, 0],
      1681: [64396, 64397, 0, 0],
      1726: [64426, 64427, 64428, 64429],
      1729: [64422, 64423, 64424, 64425]
    },
    r = {
      1570: [65269, 65270],
      1571: [65271, 65272],
      1573: [65273, 65274],
      1575: [65275, 65276]
    },
    i = /[\u064b-\u065f\u0670\u06d6-\u06dc\u06df-\u06e4\u06e7\u06e8\u06ea-\u06ed\u08d3-\u08ff\u0610-\u061a]/,
    n = /[\u0620-\u064a\u066e-\u06d3\u06d5\u06ee\u06ef\u06fa-\u06fc\u06ff\u0750-\u077f\u08a0-\u08d2\ufb50-\ufdff\ufe70-\ufefc\u0640\u200d]/;
  function a(e) {
    if (1600 === e || 8205 === e) return !0;
    let r = t[e];
    return !!r && 0 !== r[2];
  }
  let o = /[\u0600-\u06ff\u0750-\u077f\u08a0-\u08ff\ufb50-\ufdff\ufe70-\ufeff]/,
    s = new Map();
  function l(e) {
    let o = s.get(e);
    if (void 0 !== o) return o;
    let l = function (e) {
      let o = e.length,
        s = t => i.test(e[t]),
        l = e => {
          for (let t = e - 1; t >= 0; t--) if (!s(t)) return t;
          return -1;
        },
        u = e => {
          for (let t = e + 1; t < o; t++) if (!s(t)) return t;
          return -1;
        },
        f = [],
        h = 0;
      for (; h < o;) {
        let i;
        if (s(h) && f.length > 0) {
          let t = f[f.length - 1];
          t.glyph += e[h], t.end = h + 1, h++;
          continue;
        }
        let c = e.codePointAt(h);
        if (8205 === c) {
          f.push({
            start: h,
            end: h + 1,
            glyph: ""
          }), h++;
          continue;
        }
        let d = t[c];
        if (!d && 1600 !== c) {
          if (n.test(e[h])) return null;
          f.push({
            start: h,
            end: h + 1,
            glyph: e[h]
          }), h++;
          continue;
        }
        let p = l(h),
          m = p >= 0 && a(e.codePointAt(p));
        if (1604 === c) {
          let t = u(h),
            i = r[t >= 0 ? e.codePointAt(t) : -1];
          if (i) {
            let r = String.fromCharCode(m ? i[1] : i[0]),
              n = t + 1,
              a = "";
            for (let r = h + 1; r < t; r++) a += e[r];
            for (; n < o && s(n);) a += e[n], n++;
            f.push({
              start: h,
              end: n,
              glyph: r + a
            }), h = n;
            continue;
          }
        }
        if (1600 === c) {
          f.push({
            start: h,
            end: h + 1,
            glyph: e[h]
          }), h++;
          continue;
        }
        let y = u(h),
          g = y >= 0 && function (e) {
            if (1600 === e || 8205 === e) return !0;
            let r = t[e];
            return !!r && 0 !== r[1];
          }(e.codePointAt(y)) && a(c);
        i = m && g ? d[3] || d[1] || d[0] : m ? d[1] || d[0] : g && d[2] || d[0], f.push({
          start: h,
          end: h + 1,
          glyph: String.fromCharCode(i)
        }), h++;
      }
      return f;
    }(e);
    return s.size > 4e3 && s.clear(), s.set(e, l), l;
  }
  e.s(["arabicRunFlags", 0, function (e, t = !1) {
    let r = e.length,
      i = Array(r);
    for (let t = 0; t < r; t++) {
      let r = e[t];
      i[t] = !!o.test(r) || !/[\p{L}\p{N}]/u.test(r) && null;
    }
    let n = t;
    for (let e of i) if (null !== e) {
      n = e;
      break;
    }
    let a = n,
      s = Array(r);
    for (let e = 0; e < r; e++) null === i[e] ? s[e] = a : (s[e] = i[e], a = s[e]);
    return s;
  }, "clustersOf", 0, l, "formsForRange", 0, function (e, t, r) {
    let i = "";
    for (let n of e) n.start >= t && n.start < r && (i += n.glyph);
    return i;
  }, "hasArabic", 0, function (e) {
    return o.test(e);
  }, "toForms", 0, function (e) {
    if (!o.test(e)) return e;
    let t = l(e);
    if (!t) return null;
    let r = "";
    for (let e of t) r += e.glyph;
    return r;
  }]);
}
