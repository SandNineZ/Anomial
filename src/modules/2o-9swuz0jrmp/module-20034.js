// Recovered factory; IDs 20034. Original names not inferred.
// Bundle: out/_next/static/chunks/2o-9swuz0jrmp.js
(e, t, r) => {
  "use strict";

  let n;
  e.i(5815), Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var a = {
    createFetch: function () {
      return w;
    },
    createFromNextReadableStream: function () {
      return j;
    },
    decodeBufferedStage: function () {
      return C;
    },
    decodeStageUntilBoundary: function () {
      return A;
    },
    fetchServerResponse: function () {
      return S;
    },
    processFetch: function () {
      return b;
    },
    resolveShellStageData: function () {
      return O;
    },
    resolveStaticStageData: function () {
      return T;
    }
  };
  for (var l in a) Object.defineProperty(r, l, {
    enumerable: !0,
    get: a[l]
  });
  let u = e.r(67411);
  e.r(9272);
  let o = e.r(7666),
    i = e.r(75910),
    c = e.r(80951),
    s = e.r(1080),
    f = e.r(5679),
    d = e.r(63968),
    h = e.r(43997),
    p = e.r(56145),
    y = e.r(30240),
    _ = e.r(21217),
    g = e.r(27139),
    v = e.r(62206),
    E = u.createFromReadableStream,
    R = u.createFromFetch;
  function m(e) {
    return (0, h.urlToUrlWithoutFlightMarker)(new URL(e, location.origin)).toString();
  }
  let P = !1;
  async function S(e, t) {
    let {
        flightRouterState: r,
        nextUrl: n
      } = t,
      a = {
        [i.RSC_HEADER]: "1",
        [i.NEXT_ROUTER_STATE_TREE_HEADER]: (0, f.prepareFlightRouterStateForRequest)(r, t.isHmrRefresh)
      };
    n && (a[i.NEXT_URL] = n);
    let l = e;
    try {
      (e = new URL(e)).pathname.endsWith("/") ? e.pathname += "index.txt" : e.pathname += ".txt";
      let r = await w(e, a, "auto", !0, t.signal),
        n = (0, h.urlToUrlWithoutFlightMarker)(new URL(r.url)),
        u = r.redirected ? n : l,
        o = r.headers.get("content-type") || "",
        c = !!r.headers.get("vary")?.includes(i.NEXT_URL),
        s = !!r.headers.get(i.NEXT_DID_POSTPONE_HEADER),
        d = o.startsWith(i.RSC_CONTENT_TYPE_HEADER);
      if (d || (d = o.startsWith("text/plain")), !d || !r.ok || !r.body) return e.hash && (n.hash = e.hash), m(n.toString());
      let p = r.flightResponsePromise;
      null === p && (p = j(r.body, a, {
        allowPartialStream: s
      }));
      let [g, E] = await Promise.all([p, r.cacheData]);
      if ((r.headers.get(_.NEXT_NAV_DEPLOYMENT_ID_HEADER) ?? g.b) !== (0, y.getNavigationBuildId)()) return m(r.url);
      let R = (0, f.normalizeFlightData)(g.f);
      if ("string" == typeof R) return m(R);
      let P = null !== E ? await T(E, g, a) : null;
      return {
        flightData: R,
        canonicalUrl: u,
        renderedSearch: g.q,
        couldBeIntercepted: c,
        supportsPerSegmentPrefetching: g.S,
        postponed: s,
        dynamicStaleTime: g.d ?? v.UnknownDynamicStaleTime,
        staticStageData: P,
        runtimePrefetchStream: g.p ?? null,
        responseHeaders: r.headers,
        debugInfo: p._debugInfo ?? null,
        revealAfter: g._revealAfter ?? null
      };
    } catch (e) {
      if (t.signal?.aborted) throw e;
      return P || console.error(`Failed to fetch RSC payload for ${l}. Falling back to browser navigation.`, e), l.toString();
    }
  }
  async function b(e) {
    return {
      response: e,
      cacheData: null
    };
  }
  async function T(e, t, r) {
    let {
      isResponsePartial: n,
      staticBodyClone: a
    } = e;
    if (a) {
      if (!n) return a.cancel(), {
        response: t,
        isResponsePartial: !1
      };
      if (void 0 !== t.l) {
        let e = await t.l;
        return {
          response: await A(a, e, r),
          isResponsePartial: !0
        };
      }
      a.cancel();
    }
    return null;
  }
  async function O(e, t, r) {
    let {
      shellBodyClone: n
    } = e;
    if (!n) return null;
    if (void 0 === t.a) return n.cancel(), null;
    let a = await t.a;
    return null === a ? (n.cancel(), null) : A(n, a, r);
  }
  async function A(e, t, r) {
    let {
      buffer: n
    } = await (0, g.createNonTaskyPrefetchResponseStream)(e, t);
    return C(n, r);
  }
  function C(e, t) {
    return j(new ReadableStream({
      start(t) {
        t.enqueue(e), t.close();
      }
    }), t, {
      allowPartialStream: !0
    });
  }
  async function w(e, t, r, n, a) {
    let l = (0, p.getDeploymentId)();
    l && (t["x-deployment-id"] = l);
    let u = {
        credentials: "same-origin",
        headers: t,
        priority: r || void 0,
        signal: a
      },
      c = new URL(e);
    await (0, d.setCacheBustingSearchParam)(c, t);
    let s = (0, o.fetch)(c, u).then(b),
      f = s.then(({
        response: e
      }) => e),
      h = n ? N(f, t) : null,
      y = await f,
      _ = y.redirected;
    for (let e = 0; e < 20 && y.redirected; e++) {
      let e = new URL(y.url, c);
      if (e.origin !== c.origin || e.searchParams.get(i.NEXT_RSC_UNION_QUERY) === c.searchParams.get(i.NEXT_RSC_UNION_QUERY)) break;
      c = new URL(e), await (0, d.setCacheBustingSearchParam)(c, t), f = (s = (0, o.fetch)(c, u).then(b)).then(({
        response: e
      }) => e), h = n ? N(f, t) : null, y = await f, _ = !0;
    }
    let g = new URL(y.url, c);
    return g.searchParams.delete(i.NEXT_RSC_UNION_QUERY), {
      url: g.href,
      redirected: _,
      ok: y.ok,
      headers: y.headers,
      body: y.body,
      status: y.status,
      flightResponsePromise: h,
      cacheData: s.then(({
        cacheData: e
      }) => e)
    };
  }
  function j(e, t, r) {
    return E(e, {
      callServer: c.callServer,
      findSourceMapURL: s.findSourceMapURL,
      debugChannel: n && n(t),
      unstable_allowPartialStream: r?.allowPartialStream
    });
  }
  function N(e, t) {
    return R(e, {
      callServer: c.callServer,
      findSourceMapURL: s.findSourceMapURL,
      debugChannel: n && n(t)
    });
  }
  "u" > typeof window && (window.addEventListener("pagehide", () => {
    P = !0;
  }), window.addEventListener("pageshow", () => {
    P = !1;
  })), ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default);
}
