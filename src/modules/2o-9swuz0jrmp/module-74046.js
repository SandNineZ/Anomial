// Recovered factory; IDs 74046. Original names not inferred.
// Bundle: out/_next/static/chunks/2o-9swuz0jrmp.js
(e, t, r) => {
  "use strict";

  Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    RedirectBoundary: function () {
      return h;
    },
    RedirectErrorBoundary: function () {
      return d;
    }
  };
  for (var a in n) Object.defineProperty(r, a, {
    enumerable: !0,
    get: n[a]
  });
  let l = e.r(56421),
    u = e.r(88752),
    o = l._(e.r(35356)),
    i = e.r(63538),
    c = e.r(84014),
    s = e.r(24231);
  function f({
    redirect: e,
    reset: t,
    redirectType: r
  }) {
    let n = (0, i.useRouter)();
    return (0, o.useEffect)(() => {
      o.default.startTransition(() => {
        "push" === r ? n.push(e, {}) : n.replace(e, {}), t();
      });
    }, [e, r, t, n]), null;
  }
  class d extends o.default.Component {
    constructor(e) {
      super(e), this.state = {
        redirect: null,
        redirectType: null
      };
    }
    static getDerivedStateFromError(e) {
      if ((0, s.isRedirectError)(e)) {
        let t = (0, c.getURLFromRedirectError)(e),
          r = (0, c.getRedirectTypeFromError)(e);
        return "handled" in e ? {
          redirect: null,
          redirectType: null
        } : {
          redirect: t,
          redirectType: r
        };
      }
      throw e;
    }
    render() {
      let {
        redirect: e,
        redirectType: t
      } = this.state;
      return null !== e && null !== t ? (0, u.jsx)(f, {
        redirect: e,
        redirectType: t,
        reset: () => this.setState({
          redirect: null
        })
      }) : this.props.children;
    }
  }
  function h({
    children: e
  }) {
    let t = (0, i.useRouter)();
    return (0, u.jsx)(d, {
      router: t,
      children: e
    });
  }
  ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default);
}
