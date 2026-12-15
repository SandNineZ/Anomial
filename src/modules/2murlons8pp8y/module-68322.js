// Recovered factory; IDs 68322. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
(e, t, r) => {
  "use strict";

  t.exports = function (e, t) {
    var r, i, n, a, o, s, l, u, f, h, c, d, p, m, y, g, b, v, x, w, _, S, M, E, A;
    r = e.state, i = e.next_in, E = e.input, n = i + (e.avail_in - 5), a = e.next_out, A = e.output, o = a - (t - e.avail_out), s = a + (e.avail_out - 257), l = r.dmax, u = r.wsize, f = r.whave, h = r.wnext, c = r.window, d = r.hold, p = r.bits, m = r.lencode, y = r.distcode, g = (1 << r.lenbits) - 1, b = (1 << r.distbits) - 1;
    t: do for (p < 15 && (d += E[i++] << p, p += 8, d += E[i++] << p, p += 8), v = m[d & g];;) {
      if (d >>>= x = v >>> 24, p -= x, 0 == (x = v >>> 16 & 255)) A[a++] = 65535 & v;else if (16 & x) for (w = 65535 & v, (x &= 15) && (p < x && (d += E[i++] << p, p += 8), w += d & (1 << x) - 1, d >>>= x, p -= x), p < 15 && (d += E[i++] << p, p += 8, d += E[i++] << p, p += 8), v = y[d & b];;) {
        if (d >>>= x = v >>> 24, p -= x, 16 & (x = v >>> 16 & 255)) {
          if (_ = 65535 & v, p < (x &= 15) && (d += E[i++] << p, (p += 8) < x && (d += E[i++] << p, p += 8)), (_ += d & (1 << x) - 1) > l) {
            e.msg = "invalid distance too far back", r.mode = 30;
            break t;
          }
          if (d >>>= x, p -= x, _ > (x = a - o)) {
            if ((x = _ - x) > f && r.sane) {
              e.msg = "invalid distance too far back", r.mode = 30;
              break t;
            }
            if (S = 0, M = c, 0 === h) {
              if (S += u - x, x < w) {
                w -= x;
                do A[a++] = c[S++]; while (--x);
                S = a - _, M = A;
              }
            } else if (h < x) {
              if (S += u + h - x, (x -= h) < w) {
                w -= x;
                do A[a++] = c[S++]; while (--x);
                if (S = 0, h < w) {
                  w -= x = h;
                  do A[a++] = c[S++]; while (--x);
                  S = a - _, M = A;
                }
              }
            } else if (S += h - x, x < w) {
              w -= x;
              do A[a++] = c[S++]; while (--x);
              S = a - _, M = A;
            }
            for (; w > 2;) A[a++] = M[S++], A[a++] = M[S++], A[a++] = M[S++], w -= 3;
            w && (A[a++] = M[S++], w > 1 && (A[a++] = M[S++]));
          } else {
            S = a - _;
            do A[a++] = A[S++], A[a++] = A[S++], A[a++] = A[S++], w -= 3; while (w > 2);
            w && (A[a++] = A[S++], w > 1 && (A[a++] = A[S++]));
          }
        } else if ((64 & x) == 0) {
          v = y[(65535 & v) + (d & (1 << x) - 1)];
          continue;
        } else {
          e.msg = "invalid distance code", r.mode = 30;
          break t;
        }
        break;
      } else if ((64 & x) == 0) {
        v = m[(65535 & v) + (d & (1 << x) - 1)];
        continue;
      } else if (32 & x) {
        r.mode = 12;
        break t;
      } else {
        e.msg = "invalid literal/length code", r.mode = 30;
        break t;
      }
      break;
    } while (i < n && a < s);
    i -= w = p >> 3, p -= w << 3, d &= (1 << p) - 1, e.next_in = i, e.next_out = a, e.avail_in = i < n ? 5 + (n - i) : 5 - (i - n), e.avail_out = a < s ? 257 + (s - a) : 257 - (a - s), r.hold = d, r.bits = p;
  };
}
