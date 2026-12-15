// Recovered factory; IDs 10933. Original names not inferred.
// Bundle: out/_next/static/chunks/2o-9swuz0jrmp.js
(e, t, r) => {
  "use strict";

  e.i(5815), Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    ErrorBoundary: function () {
      return y;
    },
    ErrorBoundaryHandler: function () {
      return p;
    }
  };
  for (var a in n) Object.defineProperty(r, a, {
    enumerable: !0,
    get: n[a]
  });
  let l = e.r(56421),
    u = e.r(88752),
    o = l._(e.r(35356)),
    i = e.r(34054),
    c = e.r(16596);
  e.r(4699);
  let s = e.r(17132),
    f = e.r(26659),
    d = e.r(29729),
    h = "u" > typeof window && (0, f.isBot)(window.navigator.userAgent);
  class p extends o.default.Component {
    static {
      this.contextType = d.AppRouterContext;
    }
    constructor(e) {
      super(e), this.reset = () => {
        this.setState({
          error: null
        });
      }, this.retry = () => {
        (0, o.startTransition)(() => {
          this.context?.refresh(), this.reset();
        });
      }, this.state = {
        error: null,
        previousPathname: this.props.pathname
      };
    }
    static getDerivedStateFromError(e) {
      if ((0, c.isNextRouterError)(e)) throw e;
      return {
        error: {
          thrownValue: e
        }
      };
    }
    static getDerivedStateFromProps(e, t) {
      let {
        error: r
      } = t;
      return e.pathname !== t.previousPathname && t.error ? {
        error: null,
        previousPathname: e.pathname
      } : {
        error: t.error,
        previousPathname: e.pathname
      };
    }
    render() {
      if (this.state.error && !h) {
        let e = this.state.error.thrownValue;
        return (0, s.handleISRError)({
          error: e
        }), (0, u.jsxs)(u.Fragment, {
          children: [this.props.errorStyles, this.props.errorScripts, (0, u.jsx)(this.props.errorComponent, {
            error: e,
            reset: this.reset,
            retry: this.retry
          })]
        });
      }
      return this.props.children;
    }
  }
  function y({
    errorComponent: e,
    errorStyles: t,
    errorScripts: r,
    children: n
  }) {
    let a = (0, i.useUntrackedPathname)();
    return e ? (0, u.jsx)(p, {
      pathname: a,
      errorComponent: e,
      errorStyles: t,
      errorScripts: r,
      children: n
    }) : (0, u.jsx)(u.Fragment, {
      children: n
    });
  }
  ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default);
}
