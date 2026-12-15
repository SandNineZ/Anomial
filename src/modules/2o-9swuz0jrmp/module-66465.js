// Recovered factory; IDs 66465. Original names not inferred.
// Bundle: out/_next/static/chunks/2o-9swuz0jrmp.js
(e, t, r) => {
  "use strict";

  let n;
  e.i(5815), Object.defineProperty(r, "__esModule", {
    value: !0
  }), Object.defineProperty(r, "serverActionReducer", {
    enumerable: !0,
    get: function () {
      return F;
    }
  });
  let a = e.r(80951),
    l = e.r(1080),
    u = e.r(75910),
    o = e.r(4736),
    i = e.r(7666),
    c = e.r(67411),
    s = e.r(27772),
    f = e.r(43782),
    d = e.r(32216),
    h = e.r(21411),
    p = e.r(5679),
    y = e.r(84014),
    _ = e.r(55504),
    g = e.r(27487),
    v = e.r(26644),
    E = e.r(27139),
    R = e.r(42318),
    m = e.r(56145),
    P = e.r(30240),
    S = e.r(21217),
    b = e.r(25126),
    T = e.r(48683),
    O = e.r(7801),
    A = e.r(83682),
    C = e.r(71421),
    w = e.r(20034),
    j = e.r(62206),
    N = c.createFromFetch;
  async function M(e, t, r) {
    let s,
      d,
      h,
      y,
      _,
      {
        actionId: g,
        actionArgs: E
      } = r,
      R = (0, c.createTemporaryReferenceSet)(),
      b = (0, v.extractInfoFromServerReferenceId)(g),
      T = (0, v.omitUnusedArgs)(E, b),
      A = await (0, c.encodeReply)(T, {
        temporaryReferences: R
      }),
      C = {
        Accept: u.RSC_CONTENT_TYPE_HEADER,
        [u.ACTION_HEADER]: g,
        [u.NEXT_ROUTER_STATE_TREE_HEADER]: (0, p.prepareFlightRouterStateForRequest)(e.tree)
      },
      j = (0, m.getDeploymentId)();
    j && (C["x-deployment-id"] = j), t && (C[u.NEXT_URL] = t);
    try {
      s = await (0, i.fetch)(e.canonicalUrl, {
        method: "POST",
        headers: C,
        body: A
      });
    } catch (e) {
      throw e;
    }
    if ("1" === s.headers.get(u.NEXT_ACTION_NOT_FOUND_HEADER)) throw Object.defineProperty(new o.UnrecognizedActionError(`Server Action "${g}" was not found on the server. 
Read more: https://nextjs.org/docs/messages/failed-to-find-server-action`), "__NEXT_ERROR_CODE", {
      value: "E715",
      enumerable: !1,
      configurable: !0
    });
    let M = s.headers.get("x-action-redirect"),
      [F, I] = M?.split(";") || [];
    switch (I) {
      case "push":
        d = "push";
        break;
      case "replace":
        d = "replace";
        break;
      default:
        d = void 0;
    }
    let D = !!s.headers.get(u.NEXT_IS_PRERENDER_HEADER),
      x = O.ActionDidNotRevalidate;
    try {
      let e = s.headers.get("x-action-revalidated");
      if (e) {
        let t = JSON.parse(e);
        (t === O.ActionDidRevalidateStaticAndDynamic || t === O.ActionDidRevalidateDynamicOnly) && (x = t);
      }
    } catch {}
    let U = F ? (0, f.assignLocation)(F, new URL(e.canonicalUrl, window.location.href)) : void 0,
      L = s.headers.get("content-type"),
      k = !!(L && L.startsWith(u.RSC_CONTENT_TYPE_HEADER));
    if (!k && !U) throw Object.defineProperty(Error(s.status >= 400 && "text/plain" === L ? await s.text() : "An unexpected response was received from the server."), "__NEXT_ERROR_CODE", {
      value: "E394",
      enumerable: !1,
      configurable: !0
    });
    let H = !1;
    if (k) {
      let e = U ? (0, w.processFetch)(s).then(({
          response: e
        }) => e) : Promise.resolve(s),
        t = await N(e, {
          callServer: a.callServer,
          findSourceMapURL: l.findSourceMapURL,
          temporaryReferences: R,
          debugChannel: n && n(C)
        });
      h = U ? void 0 : t.a, H = t.i;
      let r = s.headers.get(S.NEXT_NAV_DEPLOYMENT_ID_HEADER) ?? t.b;
      if (void 0 !== r && r !== (0, P.getNavigationBuildId)()) ;else {
        let e = (0, p.normalizeFlightData)(t.f);
        "" !== e && (y = e, _ = t.q);
      }
    } else h = void 0, y = void 0, _ = void 0;
    return {
      actionResult: h,
      actionFlightData: y,
      actionFlightDataRenderedSearch: _,
      redirectLocation: U,
      redirectType: d,
      revalidationKind: x,
      isPrerender: D,
      couldBeIntercepted: H
    };
  }
  function F(e, t) {
    let {
        resolve: r,
        reject: n
      } = t,
      a = (e.previousNextUrl || e.nextUrl) && (0, h.hasInterceptionRouteInCurrentTree)(e.tree) ? e.previousNextUrl || e.nextUrl : null;
    return M(e, a, t).then(async ({
      revalidationKind: l,
      actionResult: u,
      actionFlightData: o,
      actionFlightDataRenderedSearch: i,
      redirectLocation: c,
      redirectType: f,
      isPrerender: h,
      couldBeIntercepted: p
    }) => {
      l !== O.ActionDidNotRevalidate && ((0, j.invalidateBfCache)(), t.didRevalidate = !0, l === O.ActionDidRevalidateStaticAndDynamic && (0, E.invalidateEntirePrefetchCache)(a, e.tree), (0, R.startRevalidationCooldown)());
      let y = f || "push";
      if (void 0 !== c) {
        if ((0, A.isExternalURL)(c)) return n(I(c.href, y)), (0, b.completeHardNavigation)(e, c, y);else {
          let e = (0, d.createHrefFromUrl)(c, !1);
          n(I((0, g.hasBasePath)(e) ? (0, _.removeBasePath)(e) : e, y));
        }
      } else r(u);
      if (void 0 === c && l === O.ActionDidNotRevalidate && void 0 === o) return e;
      if (void 0 === o && void 0 !== c) return (0, b.completeHardNavigation)(e, c, y);
      if ("string" == typeof o) return (0, b.completeHardNavigation)(e, new URL(o, location.origin), y);
      let v = new URL(e.canonicalUrl, location.origin),
        m = e.renderedSearch,
        P = void 0 !== c ? c : v,
        S = e.tree,
        w = s.ScrollBehavior.Default,
        N = l === O.ActionDidNotRevalidate ? C.FreshnessPolicy.Default : C.FreshnessPolicy.RefreshAll;
      if (void 0 !== o && void 0 !== i) {
        let t = (0, d.createHrefFromUrl)(P),
          r = Date.now(),
          n = (0, b.convertServerPatchToFullTree)(r, S, o, i, j.UnknownDynamicStaleTime),
          l = n.metadataVaryPath;
        null !== l && (0, T.discoverKnownRoute)(r, P.pathname, P.search, a, null, n.routeTree, l, p, t, h, !1);
        let u = (0, C.getCurrentNavigationLock)();
        return (0, b.navigateToKnownRoute)(r, e, P, t, n, v, m, e.cache, S, N, a, w, y, u, E.segmentCacheMap, null, null, void 0);
      }
      return (0, b.navigate)(e, P, v, m, e.cache, S, a, N, w, y);
    }, t => (n(t), e));
  }
  function I(e, t) {
    let r = (0, y.getRedirectError)(e, t);
    return r.handled = !0, r;
  }
  ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default);
}
