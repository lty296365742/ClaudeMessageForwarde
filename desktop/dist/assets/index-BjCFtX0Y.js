function lg(i, o) {
  for (var r = 0; r < o.length; r++) {
    const f = o[r];
    if (typeof f != "string" && !Array.isArray(f)) {
      for (const g in f)
        if (g !== "default" && !(g in i)) {
          const T = Object.getOwnPropertyDescriptor(f, g);
          T &&
            Object.defineProperty(
              i,
              g,
              T.get ? T : { enumerable: !0, get: () => f[g] },
            );
        }
    }
  }
  return Object.freeze(
    Object.defineProperty(i, Symbol.toStringTag, { value: "Module" }),
  );
}
(function () {
  const o = document.createElement("link").relList;
  if (o && o.supports && o.supports("modulepreload")) return;
  for (const g of document.querySelectorAll('link[rel="modulepreload"]')) f(g);
  new MutationObserver((g) => {
    for (const T of g)
      if (T.type === "childList")
        for (const z of T.addedNodes)
          z.tagName === "LINK" && z.rel === "modulepreload" && f(z);
  }).observe(document, { childList: !0, subtree: !0 });
  function r(g) {
    const T = {};
    return (
      g.integrity && (T.integrity = g.integrity),
      g.referrerPolicy && (T.referrerPolicy = g.referrerPolicy),
      g.crossOrigin === "use-credentials"
        ? (T.credentials = "include")
        : g.crossOrigin === "anonymous"
          ? (T.credentials = "omit")
          : (T.credentials = "same-origin"),
      T
    );
  }
  function f(g) {
    if (g.ep) return;
    g.ep = !0;
    const T = r(g);
    fetch(g.href, T);
  }
})();
function ag(i) {
  return i && i.__esModule && Object.prototype.hasOwnProperty.call(i, "default")
    ? i.default
    : i;
}
var xs = { exports: {} },
  Yn = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Hd;
function ng() {
  if (Hd) return Yn;
  Hd = 1;
  var i = Symbol.for("react.transitional.element"),
    o = Symbol.for("react.fragment");
  function r(f, g, T) {
    var z = null;
    if (
      (T !== void 0 && (z = "" + T),
      g.key !== void 0 && (z = "" + g.key),
      "key" in g)
    ) {
      T = {};
      for (var w in g) w !== "key" && (T[w] = g[w]);
    } else T = g;
    return (
      (g = T.ref),
      { $$typeof: i, type: f, key: z, ref: g !== void 0 ? g : null, props: T }
    );
  }
  return ((Yn.Fragment = o), (Yn.jsx = r), (Yn.jsxs = r), Yn);
}
var Bd;
function ug() {
  return (Bd || ((Bd = 1), (xs.exports = ng())), xs.exports);
}
var O = ug(),
  As = { exports: {} },
  ut = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Yd;
function ig() {
  if (Yd) return ut;
  Yd = 1;
  var i = Symbol.for("react.transitional.element"),
    o = Symbol.for("react.portal"),
    r = Symbol.for("react.fragment"),
    f = Symbol.for("react.strict_mode"),
    g = Symbol.for("react.profiler"),
    T = Symbol.for("react.consumer"),
    z = Symbol.for("react.context"),
    w = Symbol.for("react.forward_ref"),
    E = Symbol.for("react.suspense"),
    y = Symbol.for("react.memo"),
    U = Symbol.for("react.lazy"),
    C = Symbol.iterator;
  function V(d) {
    return d === null || typeof d != "object"
      ? null
      : ((d = (C && d[C]) || d["@@iterator"]),
        typeof d == "function" ? d : null);
  }
  var lt = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    rt = Object.assign,
    it = {};
  function nt(d, R, B) {
    ((this.props = d),
      (this.context = R),
      (this.refs = it),
      (this.updater = B || lt));
  }
  ((nt.prototype.isReactComponent = {}),
    (nt.prototype.setState = function (d, R) {
      if (typeof d != "object" && typeof d != "function" && d != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, d, R, "setState");
    }),
    (nt.prototype.forceUpdate = function (d) {
      this.updater.enqueueForceUpdate(this, d, "forceUpdate");
    }));
  function gt() {}
  gt.prototype = nt.prototype;
  function j(d, R, B) {
    ((this.props = d),
      (this.context = R),
      (this.refs = it),
      (this.updater = B || lt));
  }
  var at = (j.prototype = new gt());
  ((at.constructor = j), rt(at, nt.prototype), (at.isPureReactComponent = !0));
  var bt = Array.isArray,
    Y = { H: null, A: null, T: null, S: null, V: null },
    dt = Object.prototype.hasOwnProperty;
  function Et(d, R, B, H, J, P) {
    return (
      (B = P.ref),
      { $$typeof: i, type: d, key: R, ref: B !== void 0 ? B : null, props: P }
    );
  }
  function q(d, R) {
    return Et(d.type, R, void 0, void 0, void 0, d.props);
  }
  function xt(d) {
    return typeof d == "object" && d !== null && d.$$typeof === i;
  }
  function Z(d) {
    var R = { "=": "=0", ":": "=2" };
    return (
      "$" +
      d.replace(/[=:]/g, function (B) {
        return R[B];
      })
    );
  }
  var ct = /\/+/g;
  function $(d, R) {
    return typeof d == "object" && d !== null && d.key != null
      ? Z("" + d.key)
      : R.toString(36);
  }
  function Ut() {}
  function W(d) {
    switch (d.status) {
      case "fulfilled":
        return d.value;
      case "rejected":
        throw d.reason;
      default:
        switch (
          (typeof d.status == "string"
            ? d.then(Ut, Ut)
            : ((d.status = "pending"),
              d.then(
                function (R) {
                  d.status === "pending" &&
                    ((d.status = "fulfilled"), (d.value = R));
                },
                function (R) {
                  d.status === "pending" &&
                    ((d.status = "rejected"), (d.reason = R));
                },
              )),
          d.status)
        ) {
          case "fulfilled":
            return d.value;
          case "rejected":
            throw d.reason;
        }
    }
    throw d;
  }
  function mt(d, R, B, H, J) {
    var P = typeof d;
    (P === "undefined" || P === "boolean") && (d = null);
    var L = !1;
    if (d === null) L = !0;
    else
      switch (P) {
        case "bigint":
        case "string":
        case "number":
          L = !0;
          break;
        case "object":
          switch (d.$$typeof) {
            case i:
            case o:
              L = !0;
              break;
            case U:
              return ((L = d._init), mt(L(d._payload), R, B, H, J));
          }
      }
    if (L)
      return (
        (J = J(d)),
        (L = H === "" ? "." + $(d, 0) : H),
        bt(J)
          ? ((B = ""),
            L != null && (B = L.replace(ct, "$&/") + "/"),
            mt(J, R, B, "", function (Rt) {
              return Rt;
            }))
          : J != null &&
            (xt(J) &&
              (J = q(
                J,
                B +
                  (J.key == null || (d && d.key === J.key)
                    ? ""
                    : ("" + J.key).replace(ct, "$&/") + "/") +
                  L,
              )),
            R.push(J)),
        1
      );
    L = 0;
    var Lt = H === "" ? "." : H + ":";
    if (bt(d))
      for (var Mt = 0; Mt < d.length; Mt++)
        ((H = d[Mt]), (P = Lt + $(H, Mt)), (L += mt(H, R, B, P, J)));
    else if (((Mt = V(d)), typeof Mt == "function"))
      for (d = Mt.call(d), Mt = 0; !(H = d.next()).done;)
        ((H = H.value), (P = Lt + $(H, Mt++)), (L += mt(H, R, B, P, J)));
    else if (P === "object") {
      if (typeof d.then == "function") return mt(W(d), R, B, H, J);
      throw (
        (R = String(d)),
        Error(
          "Objects are not valid as a React child (found: " +
            (R === "[object Object]"
              ? "object with keys {" + Object.keys(d).join(", ") + "}"
              : R) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    }
    return L;
  }
  function A(d, R, B) {
    if (d == null) return d;
    var H = [],
      J = 0;
    return (
      mt(d, H, "", "", function (P) {
        return R.call(B, P, J++);
      }),
      H
    );
  }
  function D(d) {
    if (d._status === -1) {
      var R = d._result;
      ((R = R()),
        R.then(
          function (B) {
            (d._status === 0 || d._status === -1) &&
              ((d._status = 1), (d._result = B));
          },
          function (B) {
            (d._status === 0 || d._status === -1) &&
              ((d._status = 2), (d._result = B));
          },
        ),
        d._status === -1 && ((d._status = 0), (d._result = R)));
    }
    if (d._status === 1) return d._result.default;
    throw d._result;
  }
  var Q =
    typeof reportError == "function"
      ? reportError
      : function (d) {
          if (
            typeof window == "object" &&
            typeof window.ErrorEvent == "function"
          ) {
            var R = new window.ErrorEvent("error", {
              bubbles: !0,
              cancelable: !0,
              message:
                typeof d == "object" &&
                d !== null &&
                typeof d.message == "string"
                  ? String(d.message)
                  : String(d),
              error: d,
            });
            if (!window.dispatchEvent(R)) return;
          } else if (
            typeof process == "object" &&
            typeof process.emit == "function"
          ) {
            process.emit("uncaughtException", d);
            return;
          }
          console.error(d);
        };
  function vt() {}
  return (
    (ut.Children = {
      map: A,
      forEach: function (d, R, B) {
        A(
          d,
          function () {
            R.apply(this, arguments);
          },
          B,
        );
      },
      count: function (d) {
        var R = 0;
        return (
          A(d, function () {
            R++;
          }),
          R
        );
      },
      toArray: function (d) {
        return (
          A(d, function (R) {
            return R;
          }) || []
        );
      },
      only: function (d) {
        if (!xt(d))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return d;
      },
    }),
    (ut.Component = nt),
    (ut.Fragment = r),
    (ut.Profiler = g),
    (ut.PureComponent = j),
    (ut.StrictMode = f),
    (ut.Suspense = E),
    (ut.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Y),
    (ut.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (d) {
        return Y.H.useMemoCache(d);
      },
    }),
    (ut.cache = function (d) {
      return function () {
        return d.apply(null, arguments);
      };
    }),
    (ut.cloneElement = function (d, R, B) {
      if (d == null)
        throw Error(
          "The argument must be a React element, but you passed " + d + ".",
        );
      var H = rt({}, d.props),
        J = d.key,
        P = void 0;
      if (R != null)
        for (L in (R.ref !== void 0 && (P = void 0),
        R.key !== void 0 && (J = "" + R.key),
        R))
          !dt.call(R, L) ||
            L === "key" ||
            L === "__self" ||
            L === "__source" ||
            (L === "ref" && R.ref === void 0) ||
            (H[L] = R[L]);
      var L = arguments.length - 2;
      if (L === 1) H.children = B;
      else if (1 < L) {
        for (var Lt = Array(L), Mt = 0; Mt < L; Mt++)
          Lt[Mt] = arguments[Mt + 2];
        H.children = Lt;
      }
      return Et(d.type, J, void 0, void 0, P, H);
    }),
    (ut.createContext = function (d) {
      return (
        (d = {
          $$typeof: z,
          _currentValue: d,
          _currentValue2: d,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (d.Provider = d),
        (d.Consumer = { $$typeof: T, _context: d }),
        d
      );
    }),
    (ut.createElement = function (d, R, B) {
      var H,
        J = {},
        P = null;
      if (R != null)
        for (H in (R.key !== void 0 && (P = "" + R.key), R))
          dt.call(R, H) &&
            H !== "key" &&
            H !== "__self" &&
            H !== "__source" &&
            (J[H] = R[H]);
      var L = arguments.length - 2;
      if (L === 1) J.children = B;
      else if (1 < L) {
        for (var Lt = Array(L), Mt = 0; Mt < L; Mt++)
          Lt[Mt] = arguments[Mt + 2];
        J.children = Lt;
      }
      if (d && d.defaultProps)
        for (H in ((L = d.defaultProps), L)) J[H] === void 0 && (J[H] = L[H]);
      return Et(d, P, void 0, void 0, null, J);
    }),
    (ut.createRef = function () {
      return { current: null };
    }),
    (ut.forwardRef = function (d) {
      return { $$typeof: w, render: d };
    }),
    (ut.isValidElement = xt),
    (ut.lazy = function (d) {
      return { $$typeof: U, _payload: { _status: -1, _result: d }, _init: D };
    }),
    (ut.memo = function (d, R) {
      return { $$typeof: y, type: d, compare: R === void 0 ? null : R };
    }),
    (ut.startTransition = function (d) {
      var R = Y.T,
        B = {};
      Y.T = B;
      try {
        var H = d(),
          J = Y.S;
        (J !== null && J(B, H),
          typeof H == "object" &&
            H !== null &&
            typeof H.then == "function" &&
            H.then(vt, Q));
      } catch (P) {
        Q(P);
      } finally {
        Y.T = R;
      }
    }),
    (ut.unstable_useCacheRefresh = function () {
      return Y.H.useCacheRefresh();
    }),
    (ut.use = function (d) {
      return Y.H.use(d);
    }),
    (ut.useActionState = function (d, R, B) {
      return Y.H.useActionState(d, R, B);
    }),
    (ut.useCallback = function (d, R) {
      return Y.H.useCallback(d, R);
    }),
    (ut.useContext = function (d) {
      return Y.H.useContext(d);
    }),
    (ut.useDebugValue = function () {}),
    (ut.useDeferredValue = function (d, R) {
      return Y.H.useDeferredValue(d, R);
    }),
    (ut.useEffect = function (d, R, B) {
      var H = Y.H;
      if (typeof B == "function")
        throw Error(
          "useEffect CRUD overload is not enabled in this build of React.",
        );
      return H.useEffect(d, R);
    }),
    (ut.useId = function () {
      return Y.H.useId();
    }),
    (ut.useImperativeHandle = function (d, R, B) {
      return Y.H.useImperativeHandle(d, R, B);
    }),
    (ut.useInsertionEffect = function (d, R) {
      return Y.H.useInsertionEffect(d, R);
    }),
    (ut.useLayoutEffect = function (d, R) {
      return Y.H.useLayoutEffect(d, R);
    }),
    (ut.useMemo = function (d, R) {
      return Y.H.useMemo(d, R);
    }),
    (ut.useOptimistic = function (d, R) {
      return Y.H.useOptimistic(d, R);
    }),
    (ut.useReducer = function (d, R, B) {
      return Y.H.useReducer(d, R, B);
    }),
    (ut.useRef = function (d) {
      return Y.H.useRef(d);
    }),
    (ut.useState = function (d) {
      return Y.H.useState(d);
    }),
    (ut.useSyncExternalStore = function (d, R, B) {
      return Y.H.useSyncExternalStore(d, R, B);
    }),
    (ut.useTransition = function () {
      return Y.H.useTransition();
    }),
    (ut.version = "19.1.0"),
    ut
  );
}
var Gd;
function qs() {
  return (Gd || ((Gd = 1), (As.exports = ig())), As.exports);
}
var et = qs();
const cg = ag(et),
  sg = lg({ __proto__: null, default: cg }, [et]);
var Es = { exports: {} },
  Gn = {},
  Ts = { exports: {} },
  zs = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Qd;
function fg() {
  return (
    Qd ||
      ((Qd = 1),
      (function (i) {
        function o(A, D) {
          var Q = A.length;
          A.push(D);
          t: for (; 0 < Q;) {
            var vt = (Q - 1) >>> 1,
              d = A[vt];
            if (0 < g(d, D)) ((A[vt] = D), (A[Q] = d), (Q = vt));
            else break t;
          }
        }
        function r(A) {
          return A.length === 0 ? null : A[0];
        }
        function f(A) {
          if (A.length === 0) return null;
          var D = A[0],
            Q = A.pop();
          if (Q !== D) {
            A[0] = Q;
            t: for (var vt = 0, d = A.length, R = d >>> 1; vt < R;) {
              var B = 2 * (vt + 1) - 1,
                H = A[B],
                J = B + 1,
                P = A[J];
              if (0 > g(H, Q))
                J < d && 0 > g(P, H)
                  ? ((A[vt] = P), (A[J] = Q), (vt = J))
                  : ((A[vt] = H), (A[B] = Q), (vt = B));
              else if (J < d && 0 > g(P, Q))
                ((A[vt] = P), (A[J] = Q), (vt = J));
              else break t;
            }
          }
          return D;
        }
        function g(A, D) {
          var Q = A.sortIndex - D.sortIndex;
          return Q !== 0 ? Q : A.id - D.id;
        }
        if (
          ((i.unstable_now = void 0),
          typeof performance == "object" &&
            typeof performance.now == "function")
        ) {
          var T = performance;
          i.unstable_now = function () {
            return T.now();
          };
        } else {
          var z = Date,
            w = z.now();
          i.unstable_now = function () {
            return z.now() - w;
          };
        }
        var E = [],
          y = [],
          U = 1,
          C = null,
          V = 3,
          lt = !1,
          rt = !1,
          it = !1,
          nt = !1,
          gt = typeof setTimeout == "function" ? setTimeout : null,
          j = typeof clearTimeout == "function" ? clearTimeout : null,
          at = typeof setImmediate < "u" ? setImmediate : null;
        function bt(A) {
          for (var D = r(y); D !== null;) {
            if (D.callback === null) f(y);
            else if (D.startTime <= A)
              (f(y), (D.sortIndex = D.expirationTime), o(E, D));
            else break;
            D = r(y);
          }
        }
        function Y(A) {
          if (((it = !1), bt(A), !rt))
            if (r(E) !== null) ((rt = !0), dt || ((dt = !0), $()));
            else {
              var D = r(y);
              D !== null && mt(Y, D.startTime - A);
            }
        }
        var dt = !1,
          Et = -1,
          q = 5,
          xt = -1;
        function Z() {
          return nt ? !0 : !(i.unstable_now() - xt < q);
        }
        function ct() {
          if (((nt = !1), dt)) {
            var A = i.unstable_now();
            xt = A;
            var D = !0;
            try {
              t: {
                ((rt = !1), it && ((it = !1), j(Et), (Et = -1)), (lt = !0));
                var Q = V;
                try {
                  e: {
                    for (
                      bt(A), C = r(E);
                      C !== null && !(C.expirationTime > A && Z());
                    ) {
                      var vt = C.callback;
                      if (typeof vt == "function") {
                        ((C.callback = null), (V = C.priorityLevel));
                        var d = vt(C.expirationTime <= A);
                        if (((A = i.unstable_now()), typeof d == "function")) {
                          ((C.callback = d), bt(A), (D = !0));
                          break e;
                        }
                        (C === r(E) && f(E), bt(A));
                      } else f(E);
                      C = r(E);
                    }
                    if (C !== null) D = !0;
                    else {
                      var R = r(y);
                      (R !== null && mt(Y, R.startTime - A), (D = !1));
                    }
                  }
                  break t;
                } finally {
                  ((C = null), (V = Q), (lt = !1));
                }
                D = void 0;
              }
            } finally {
              D ? $() : (dt = !1);
            }
          }
        }
        var $;
        if (typeof at == "function")
          $ = function () {
            at(ct);
          };
        else if (typeof MessageChannel < "u") {
          var Ut = new MessageChannel(),
            W = Ut.port2;
          ((Ut.port1.onmessage = ct),
            ($ = function () {
              W.postMessage(null);
            }));
        } else
          $ = function () {
            gt(ct, 0);
          };
        function mt(A, D) {
          Et = gt(function () {
            A(i.unstable_now());
          }, D);
        }
        ((i.unstable_IdlePriority = 5),
          (i.unstable_ImmediatePriority = 1),
          (i.unstable_LowPriority = 4),
          (i.unstable_NormalPriority = 3),
          (i.unstable_Profiling = null),
          (i.unstable_UserBlockingPriority = 2),
          (i.unstable_cancelCallback = function (A) {
            A.callback = null;
          }),
          (i.unstable_forceFrameRate = function (A) {
            0 > A || 125 < A
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (q = 0 < A ? Math.floor(1e3 / A) : 5);
          }),
          (i.unstable_getCurrentPriorityLevel = function () {
            return V;
          }),
          (i.unstable_next = function (A) {
            switch (V) {
              case 1:
              case 2:
              case 3:
                var D = 3;
                break;
              default:
                D = V;
            }
            var Q = V;
            V = D;
            try {
              return A();
            } finally {
              V = Q;
            }
          }),
          (i.unstable_requestPaint = function () {
            nt = !0;
          }),
          (i.unstable_runWithPriority = function (A, D) {
            switch (A) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                A = 3;
            }
            var Q = V;
            V = A;
            try {
              return D();
            } finally {
              V = Q;
            }
          }),
          (i.unstable_scheduleCallback = function (A, D, Q) {
            var vt = i.unstable_now();
            switch (
              (typeof Q == "object" && Q !== null
                ? ((Q = Q.delay),
                  (Q = typeof Q == "number" && 0 < Q ? vt + Q : vt))
                : (Q = vt),
              A)
            ) {
              case 1:
                var d = -1;
                break;
              case 2:
                d = 250;
                break;
              case 5:
                d = 1073741823;
                break;
              case 4:
                d = 1e4;
                break;
              default:
                d = 5e3;
            }
            return (
              (d = Q + d),
              (A = {
                id: U++,
                callback: D,
                priorityLevel: A,
                startTime: Q,
                expirationTime: d,
                sortIndex: -1,
              }),
              Q > vt
                ? ((A.sortIndex = Q),
                  o(y, A),
                  r(E) === null &&
                    A === r(y) &&
                    (it ? (j(Et), (Et = -1)) : (it = !0), mt(Y, Q - vt)))
                : ((A.sortIndex = d),
                  o(E, A),
                  rt || lt || ((rt = !0), dt || ((dt = !0), $()))),
              A
            );
          }),
          (i.unstable_shouldYield = Z),
          (i.unstable_wrapCallback = function (A) {
            var D = V;
            return function () {
              var Q = V;
              V = D;
              try {
                return A.apply(this, arguments);
              } finally {
                V = Q;
              }
            };
          }));
      })(zs)),
    zs
  );
}
var Xd;
function og() {
  return (Xd || ((Xd = 1), (Ts.exports = fg())), Ts.exports);
}
var Os = { exports: {} },
  le = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Zd;
function rg() {
  if (Zd) return le;
  Zd = 1;
  var i = qs();
  function o(E) {
    var y = "https://react.dev/errors/" + E;
    if (1 < arguments.length) {
      y += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var U = 2; U < arguments.length; U++)
        y += "&args[]=" + encodeURIComponent(arguments[U]);
    }
    return (
      "Minified React error #" +
      E +
      "; visit " +
      y +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function r() {}
  var f = {
      d: {
        f: r,
        r: function () {
          throw Error(o(522));
        },
        D: r,
        C: r,
        L: r,
        m: r,
        X: r,
        S: r,
        M: r,
      },
      p: 0,
      findDOMNode: null,
    },
    g = Symbol.for("react.portal");
  function T(E, y, U) {
    var C =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: g,
      key: C == null ? null : "" + C,
      children: E,
      containerInfo: y,
      implementation: U,
    };
  }
  var z = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function w(E, y) {
    if (E === "font") return "";
    if (typeof y == "string") return y === "use-credentials" ? y : "";
  }
  return (
    (le.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = f),
    (le.createPortal = function (E, y) {
      var U =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!y || (y.nodeType !== 1 && y.nodeType !== 9 && y.nodeType !== 11))
        throw Error(o(299));
      return T(E, y, null, U);
    }),
    (le.flushSync = function (E) {
      var y = z.T,
        U = f.p;
      try {
        if (((z.T = null), (f.p = 2), E)) return E();
      } finally {
        ((z.T = y), (f.p = U), f.d.f());
      }
    }),
    (le.preconnect = function (E, y) {
      typeof E == "string" &&
        (y
          ? ((y = y.crossOrigin),
            (y =
              typeof y == "string"
                ? y === "use-credentials"
                  ? y
                  : ""
                : void 0))
          : (y = null),
        f.d.C(E, y));
    }),
    (le.prefetchDNS = function (E) {
      typeof E == "string" && f.d.D(E);
    }),
    (le.preinit = function (E, y) {
      if (typeof E == "string" && y && typeof y.as == "string") {
        var U = y.as,
          C = w(U, y.crossOrigin),
          V = typeof y.integrity == "string" ? y.integrity : void 0,
          lt = typeof y.fetchPriority == "string" ? y.fetchPriority : void 0;
        U === "style"
          ? f.d.S(E, typeof y.precedence == "string" ? y.precedence : void 0, {
              crossOrigin: C,
              integrity: V,
              fetchPriority: lt,
            })
          : U === "script" &&
            f.d.X(E, {
              crossOrigin: C,
              integrity: V,
              fetchPriority: lt,
              nonce: typeof y.nonce == "string" ? y.nonce : void 0,
            });
      }
    }),
    (le.preinitModule = function (E, y) {
      if (typeof E == "string")
        if (typeof y == "object" && y !== null) {
          if (y.as == null || y.as === "script") {
            var U = w(y.as, y.crossOrigin);
            f.d.M(E, {
              crossOrigin: U,
              integrity: typeof y.integrity == "string" ? y.integrity : void 0,
              nonce: typeof y.nonce == "string" ? y.nonce : void 0,
            });
          }
        } else y == null && f.d.M(E);
    }),
    (le.preload = function (E, y) {
      if (
        typeof E == "string" &&
        typeof y == "object" &&
        y !== null &&
        typeof y.as == "string"
      ) {
        var U = y.as,
          C = w(U, y.crossOrigin);
        f.d.L(E, U, {
          crossOrigin: C,
          integrity: typeof y.integrity == "string" ? y.integrity : void 0,
          nonce: typeof y.nonce == "string" ? y.nonce : void 0,
          type: typeof y.type == "string" ? y.type : void 0,
          fetchPriority:
            typeof y.fetchPriority == "string" ? y.fetchPriority : void 0,
          referrerPolicy:
            typeof y.referrerPolicy == "string" ? y.referrerPolicy : void 0,
          imageSrcSet:
            typeof y.imageSrcSet == "string" ? y.imageSrcSet : void 0,
          imageSizes: typeof y.imageSizes == "string" ? y.imageSizes : void 0,
          media: typeof y.media == "string" ? y.media : void 0,
        });
      }
    }),
    (le.preloadModule = function (E, y) {
      if (typeof E == "string")
        if (y) {
          var U = w(y.as, y.crossOrigin);
          f.d.m(E, {
            as: typeof y.as == "string" && y.as !== "script" ? y.as : void 0,
            crossOrigin: U,
            integrity: typeof y.integrity == "string" ? y.integrity : void 0,
          });
        } else f.d.m(E);
    }),
    (le.requestFormReset = function (E) {
      f.d.r(E);
    }),
    (le.unstable_batchedUpdates = function (E, y) {
      return E(y);
    }),
    (le.useFormState = function (E, y, U) {
      return z.H.useFormState(E, y, U);
    }),
    (le.useFormStatus = function () {
      return z.H.useHostTransitionStatus();
    }),
    (le.version = "19.1.0"),
    le
  );
}
var kd;
function nm() {
  if (kd) return Os.exports;
  kd = 1;
  function i() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (o) {
        console.error(o);
      }
  }
  return (i(), (Os.exports = rg()), Os.exports);
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Vd;
function dg() {
  if (Vd) return Gn;
  Vd = 1;
  var i = og(),
    o = qs(),
    r = nm();
  function f(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        e += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return (
      "Minified React error #" +
      t +
      "; visit " +
      e +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function g(t) {
    return !(!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11));
  }
  function T(t) {
    var e = t,
      l = t;
    if (t.alternate) for (; e.return;) e = e.return;
    else {
      t = e;
      do ((e = t), (e.flags & 4098) !== 0 && (l = e.return), (t = e.return));
      while (t);
    }
    return e.tag === 3 ? l : null;
  }
  function z(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (
        (e === null && ((t = t.alternate), t !== null && (e = t.memoizedState)),
        e !== null)
      )
        return e.dehydrated;
    }
    return null;
  }
  function w(t) {
    if (T(t) !== t) throw Error(f(188));
  }
  function E(t) {
    var e = t.alternate;
    if (!e) {
      if (((e = T(t)), e === null)) throw Error(f(188));
      return e !== t ? null : t;
    }
    for (var l = t, a = e; ;) {
      var n = l.return;
      if (n === null) break;
      var u = n.alternate;
      if (u === null) {
        if (((a = n.return), a !== null)) {
          l = a;
          continue;
        }
        break;
      }
      if (n.child === u.child) {
        for (u = n.child; u;) {
          if (u === l) return (w(n), t);
          if (u === a) return (w(n), e);
          u = u.sibling;
        }
        throw Error(f(188));
      }
      if (l.return !== a.return) ((l = n), (a = u));
      else {
        for (var c = !1, s = n.child; s;) {
          if (s === l) {
            ((c = !0), (l = n), (a = u));
            break;
          }
          if (s === a) {
            ((c = !0), (a = n), (l = u));
            break;
          }
          s = s.sibling;
        }
        if (!c) {
          for (s = u.child; s;) {
            if (s === l) {
              ((c = !0), (l = u), (a = n));
              break;
            }
            if (s === a) {
              ((c = !0), (a = u), (l = n));
              break;
            }
            s = s.sibling;
          }
          if (!c) throw Error(f(189));
        }
      }
      if (l.alternate !== a) throw Error(f(190));
    }
    if (l.tag !== 3) throw Error(f(188));
    return l.stateNode.current === l ? t : e;
  }
  function y(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null;) {
      if (((e = y(t)), e !== null)) return e;
      t = t.sibling;
    }
    return null;
  }
  var U = Object.assign,
    C = Symbol.for("react.element"),
    V = Symbol.for("react.transitional.element"),
    lt = Symbol.for("react.portal"),
    rt = Symbol.for("react.fragment"),
    it = Symbol.for("react.strict_mode"),
    nt = Symbol.for("react.profiler"),
    gt = Symbol.for("react.provider"),
    j = Symbol.for("react.consumer"),
    at = Symbol.for("react.context"),
    bt = Symbol.for("react.forward_ref"),
    Y = Symbol.for("react.suspense"),
    dt = Symbol.for("react.suspense_list"),
    Et = Symbol.for("react.memo"),
    q = Symbol.for("react.lazy"),
    xt = Symbol.for("react.activity"),
    Z = Symbol.for("react.memo_cache_sentinel"),
    ct = Symbol.iterator;
  function $(t) {
    return t === null || typeof t != "object"
      ? null
      : ((t = (ct && t[ct]) || t["@@iterator"]),
        typeof t == "function" ? t : null);
  }
  var Ut = Symbol.for("react.client.reference");
  function W(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === Ut ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case rt:
        return "Fragment";
      case nt:
        return "Profiler";
      case it:
        return "StrictMode";
      case Y:
        return "Suspense";
      case dt:
        return "SuspenseList";
      case xt:
        return "Activity";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case lt:
          return "Portal";
        case at:
          return (t.displayName || "Context") + ".Provider";
        case j:
          return (t._context.displayName || "Context") + ".Consumer";
        case bt:
          var e = t.render;
          return (
            (t = t.displayName),
            t ||
              ((t = e.displayName || e.name || ""),
              (t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")),
            t
          );
        case Et:
          return (
            (e = t.displayName || null),
            e !== null ? e : W(t.type) || "Memo"
          );
        case q:
          ((e = t._payload), (t = t._init));
          try {
            return W(t(e));
          } catch {}
      }
    return null;
  }
  var mt = Array.isArray,
    A = o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    D = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    Q = { pending: !1, data: null, method: null, action: null },
    vt = [],
    d = -1;
  function R(t) {
    return { current: t };
  }
  function B(t) {
    0 > d || ((t.current = vt[d]), (vt[d] = null), d--);
  }
  function H(t, e) {
    (d++, (vt[d] = t.current), (t.current = e));
  }
  var J = R(null),
    P = R(null),
    L = R(null),
    Lt = R(null);
  function Mt(t, e) {
    switch ((H(L, e), H(P, t), H(J, null), e.nodeType)) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? rd(t) : 0;
        break;
      default:
        if (((t = e.tagName), (e = e.namespaceURI)))
          ((e = rd(e)), (t = dd(e, t)));
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    (B(J), H(J, t));
  }
  function Rt() {
    (B(J), B(P), B(L));
  }
  function ta(t) {
    t.memoizedState !== null && H(Lt, t);
    var e = J.current,
      l = dd(e, t.type);
    e !== l && (H(P, t), H(J, l));
  }
  function Qe(t) {
    (P.current === t && (B(J), B(P)),
      Lt.current === t && (B(Lt), (jn._currentValue = Q)));
  }
  var il = Object.prototype.hasOwnProperty,
    jl = i.unstable_scheduleCallback,
    cl = i.unstable_cancelCallback,
    jm = i.unstable_shouldYield,
    qm = i.unstable_requestPaint,
    we = i.unstable_now,
    Cm = i.unstable_getCurrentPriorityLevel,
    Zs = i.unstable_ImmediatePriority,
    ks = i.unstable_UserBlockingPriority,
    Vn = i.unstable_NormalPriority,
    Hm = i.unstable_LowPriority,
    Vs = i.unstable_IdlePriority,
    Bm = i.log,
    Ym = i.unstable_setDisableYieldValue,
    Qa = null,
    oe = null;
  function sl(t) {
    if (
      (typeof Bm == "function" && Ym(t),
      oe && typeof oe.setStrictMode == "function")
    )
      try {
        oe.setStrictMode(Qa, t);
      } catch {}
  }
  var re = Math.clz32 ? Math.clz32 : Xm,
    Gm = Math.log,
    Qm = Math.LN2;
  function Xm(t) {
    return ((t >>>= 0), t === 0 ? 32 : (31 - ((Gm(t) / Qm) | 0)) | 0);
  }
  var Ln = 256,
    Kn = 4194304;
  function ql(t) {
    var e = t & 42;
    if (e !== 0) return e;
    switch (t & -t) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 4194048;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return t;
    }
  }
  function Jn(t, e, l) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var n = 0,
      u = t.suspendedLanes,
      c = t.pingedLanes;
    t = t.warmLanes;
    var s = a & 134217727;
    return (
      s !== 0
        ? ((a = s & ~u),
          a !== 0
            ? (n = ql(a))
            : ((c &= s),
              c !== 0
                ? (n = ql(c))
                : l || ((l = s & ~t), l !== 0 && (n = ql(l)))))
        : ((s = a & ~u),
          s !== 0
            ? (n = ql(s))
            : c !== 0
              ? (n = ql(c))
              : l || ((l = a & ~t), l !== 0 && (n = ql(l)))),
      n === 0
        ? 0
        : e !== 0 &&
            e !== n &&
            (e & u) === 0 &&
            ((u = n & -n),
            (l = e & -e),
            u >= l || (u === 32 && (l & 4194048) !== 0))
          ? e
          : n
    );
  }
  function Xa(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function Zm(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return e + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Ls() {
    var t = Ln;
    return ((Ln <<= 1), (Ln & 4194048) === 0 && (Ln = 256), t);
  }
  function Ks() {
    var t = Kn;
    return ((Kn <<= 1), (Kn & 62914560) === 0 && (Kn = 4194304), t);
  }
  function oi(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function Za(t, e) {
    ((t.pendingLanes |= e),
      e !== 268435456 &&
        ((t.suspendedLanes = 0), (t.pingedLanes = 0), (t.warmLanes = 0)));
  }
  function km(t, e, l, a, n, u) {
    var c = t.pendingLanes;
    ((t.pendingLanes = l),
      (t.suspendedLanes = 0),
      (t.pingedLanes = 0),
      (t.warmLanes = 0),
      (t.expiredLanes &= l),
      (t.entangledLanes &= l),
      (t.errorRecoveryDisabledLanes &= l),
      (t.shellSuspendCounter = 0));
    var s = t.entanglements,
      m = t.expirationTimes,
      p = t.hiddenUpdates;
    for (l = c & ~l; 0 < l;) {
      var _ = 31 - re(l),
        M = 1 << _;
      ((s[_] = 0), (m[_] = -1));
      var S = p[_];
      if (S !== null)
        for (p[_] = null, _ = 0; _ < S.length; _++) {
          var x = S[_];
          x !== null && (x.lane &= -536870913);
        }
      l &= ~M;
    }
    (a !== 0 && Js(t, a, 0),
      u !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(c & ~e)));
  }
  function Js(t, e, l) {
    ((t.pendingLanes |= e), (t.suspendedLanes &= ~e));
    var a = 31 - re(e);
    ((t.entangledLanes |= e),
      (t.entanglements[a] = t.entanglements[a] | 1073741824 | (l & 4194090)));
  }
  function $s(t, e) {
    var l = (t.entangledLanes |= e);
    for (t = t.entanglements; l;) {
      var a = 31 - re(l),
        n = 1 << a;
      ((n & e) | (t[a] & e) && (t[a] |= e), (l &= ~n));
    }
  }
  function ri(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function di(t) {
    return (
      (t &= -t),
      2 < t ? (8 < t ? ((t & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function Ws() {
    var t = D.p;
    return t !== 0 ? t : ((t = window.event), t === void 0 ? 32 : Dd(t.type));
  }
  function Vm(t, e) {
    var l = D.p;
    try {
      return ((D.p = t), e());
    } finally {
      D.p = l;
    }
  }
  var fl = Math.random().toString(36).slice(2),
    te = "__reactFiber$" + fl,
    ue = "__reactProps$" + fl,
    ea = "__reactContainer$" + fl,
    mi = "__reactEvents$" + fl,
    Lm = "__reactListeners$" + fl,
    Km = "__reactHandles$" + fl,
    Fs = "__reactResources$" + fl,
    ka = "__reactMarker$" + fl;
  function hi(t) {
    (delete t[te], delete t[ue], delete t[mi], delete t[Lm], delete t[Km]);
  }
  function la(t) {
    var e = t[te];
    if (e) return e;
    for (var l = t.parentNode; l;) {
      if ((e = l[ea] || l[te])) {
        if (
          ((l = e.alternate),
          e.child !== null || (l !== null && l.child !== null))
        )
          for (t = gd(t); t !== null;) {
            if ((l = t[te])) return l;
            t = gd(t);
          }
        return e;
      }
      ((t = l), (l = t.parentNode));
    }
    return null;
  }
  function aa(t) {
    if ((t = t[te] || t[ea])) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function Va(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(f(33));
  }
  function na(t) {
    var e = t[Fs];
    return (
      e ||
        (e = t[Fs] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      e
    );
  }
  function Kt(t) {
    t[ka] = !0;
  }
  var Is = new Set(),
    Ps = {};
  function Cl(t, e) {
    (ua(t, e), ua(t + "Capture", e));
  }
  function ua(t, e) {
    for (Ps[t] = e, t = 0; t < e.length; t++) Is.add(e[t]);
  }
  var Jm = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
    ),
    tf = {},
    ef = {};
  function $m(t) {
    return il.call(ef, t)
      ? !0
      : il.call(tf, t)
        ? !1
        : Jm.test(t)
          ? (ef[t] = !0)
          : ((tf[t] = !0), !1);
  }
  function $n(t, e, l) {
    if ($m(e))
      if (l === null) t.removeAttribute(e);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var a = e.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, "" + l);
      }
  }
  function Wn(t, e, l) {
    if (l === null) t.removeAttribute(e);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, "" + l);
    }
  }
  function Xe(t, e, l, a) {
    if (a === null) t.removeAttribute(l);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(l);
          return;
      }
      t.setAttributeNS(e, l, "" + a);
    }
  }
  var yi, lf;
  function ia(t) {
    if (yi === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        ((yi = (e && e[1]) || ""),
          (lf =
            -1 <
            l.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < l.stack.indexOf("@")
                ? "@unknown:0:0"
                : ""));
      }
    return (
      `
` +
      yi +
      t +
      lf
    );
  }
  var gi = !1;
  function vi(t, e) {
    if (!t || gi) return "";
    gi = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function () {
          try {
            if (e) {
              var M = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(M.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(M, []);
                } catch (x) {
                  var S = x;
                }
                Reflect.construct(t, [], M);
              } else {
                try {
                  M.call();
                } catch (x) {
                  S = x;
                }
                t.call(M.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (x) {
                S = x;
              }
              (M = t()) &&
                typeof M.catch == "function" &&
                M.catch(function () {});
            }
          } catch (x) {
            if (x && S && typeof x.stack == "string") return [x.stack, S.stack];
          }
          return [null, null];
        },
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var n = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name",
      );
      n &&
        n.configurable &&
        Object.defineProperty(a.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot",
        });
      var u = a.DetermineComponentFrameRoot(),
        c = u[0],
        s = u[1];
      if (c && s) {
        var m = c.split(`
`),
          p = s.split(`
`);
        for (
          n = a = 0;
          a < m.length && !m[a].includes("DetermineComponentFrameRoot");
        )
          a++;
        for (; n < p.length && !p[n].includes("DetermineComponentFrameRoot");)
          n++;
        if (a === m.length || n === p.length)
          for (
            a = m.length - 1, n = p.length - 1;
            1 <= a && 0 <= n && m[a] !== p[n];
          )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (m[a] !== p[n]) {
            if (a !== 1 || n !== 1)
              do
                if ((a--, n--, 0 > n || m[a] !== p[n])) {
                  var _ =
                    `
` + m[a].replace(" at new ", " at ");
                  return (
                    t.displayName &&
                      _.includes("<anonymous>") &&
                      (_ = _.replace("<anonymous>", t.displayName)),
                    _
                  );
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      ((gi = !1), (Error.prepareStackTrace = l));
    }
    return (l = t ? t.displayName || t.name : "") ? ia(l) : "";
  }
  function Wm(t) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return ia(t.type);
      case 16:
        return ia("Lazy");
      case 13:
        return ia("Suspense");
      case 19:
        return ia("SuspenseList");
      case 0:
      case 15:
        return vi(t.type, !1);
      case 11:
        return vi(t.type.render, !1);
      case 1:
        return vi(t.type, !0);
      case 31:
        return ia("Activity");
      default:
        return "";
    }
  }
  function af(t) {
    try {
      var e = "";
      do ((e += Wm(t)), (t = t.return));
      while (t);
      return e;
    } catch (l) {
      return (
        `
Error generating stack: ` +
        l.message +
        `
` +
        l.stack
      );
    }
  }
  function Se(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function nf(t) {
    var e = t.type;
    return (
      (t = t.nodeName) &&
      t.toLowerCase() === "input" &&
      (e === "checkbox" || e === "radio")
    );
  }
  function Fm(t) {
    var e = nf(t) ? "checked" : "value",
      l = Object.getOwnPropertyDescriptor(t.constructor.prototype, e),
      a = "" + t[e];
    if (
      !t.hasOwnProperty(e) &&
      typeof l < "u" &&
      typeof l.get == "function" &&
      typeof l.set == "function"
    ) {
      var n = l.get,
        u = l.set;
      return (
        Object.defineProperty(t, e, {
          configurable: !0,
          get: function () {
            return n.call(this);
          },
          set: function (c) {
            ((a = "" + c), u.call(this, c));
          },
        }),
        Object.defineProperty(t, e, { enumerable: l.enumerable }),
        {
          getValue: function () {
            return a;
          },
          setValue: function (c) {
            a = "" + c;
          },
          stopTracking: function () {
            ((t._valueTracker = null), delete t[e]);
          },
        }
      );
    }
  }
  function Fn(t) {
    t._valueTracker || (t._valueTracker = Fm(t));
  }
  function uf(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(),
      a = "";
    return (
      t && (a = nf(t) ? (t.checked ? "true" : "false") : t.value),
      (t = a),
      t !== l ? (e.setValue(t), !0) : !1
    );
  }
  function In(t) {
    if (
      ((t = t || (typeof document < "u" ? document : void 0)), typeof t > "u")
    )
      return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  var Im = /[\n"\\]/g;
  function xe(t) {
    return t.replace(Im, function (e) {
      return "\\" + e.charCodeAt(0).toString(16) + " ";
    });
  }
  function bi(t, e, l, a, n, u, c, s) {
    ((t.name = ""),
      c != null &&
      typeof c != "function" &&
      typeof c != "symbol" &&
      typeof c != "boolean"
        ? (t.type = c)
        : t.removeAttribute("type"),
      e != null
        ? c === "number"
          ? ((e === 0 && t.value === "") || t.value != e) &&
            (t.value = "" + Se(e))
          : t.value !== "" + Se(e) && (t.value = "" + Se(e))
        : (c !== "submit" && c !== "reset") || t.removeAttribute("value"),
      e != null
        ? pi(t, c, Se(e))
        : l != null
          ? pi(t, c, Se(l))
          : a != null && t.removeAttribute("value"),
      n == null && u != null && (t.defaultChecked = !!u),
      n != null &&
        (t.checked = n && typeof n != "function" && typeof n != "symbol"),
      s != null &&
      typeof s != "function" &&
      typeof s != "symbol" &&
      typeof s != "boolean"
        ? (t.name = "" + Se(s))
        : t.removeAttribute("name"));
  }
  function cf(t, e, l, a, n, u, c, s) {
    if (
      (u != null &&
        typeof u != "function" &&
        typeof u != "symbol" &&
        typeof u != "boolean" &&
        (t.type = u),
      e != null || l != null)
    ) {
      if (!((u !== "submit" && u !== "reset") || e != null)) return;
      ((l = l != null ? "" + Se(l) : ""),
        (e = e != null ? "" + Se(e) : l),
        s || e === t.value || (t.value = e),
        (t.defaultValue = e));
    }
    ((a = a ?? n),
      (a = typeof a != "function" && typeof a != "symbol" && !!a),
      (t.checked = s ? t.checked : !!a),
      (t.defaultChecked = !!a),
      c != null &&
        typeof c != "function" &&
        typeof c != "symbol" &&
        typeof c != "boolean" &&
        (t.name = c));
  }
  function pi(t, e, l) {
    (e === "number" && In(t.ownerDocument) === t) ||
      t.defaultValue === "" + l ||
      (t.defaultValue = "" + l);
  }
  function ca(t, e, l, a) {
    if (((t = t.options), e)) {
      e = {};
      for (var n = 0; n < l.length; n++) e["$" + l[n]] = !0;
      for (l = 0; l < t.length; l++)
        ((n = e.hasOwnProperty("$" + t[l].value)),
          t[l].selected !== n && (t[l].selected = n),
          n && a && (t[l].defaultSelected = !0));
    } else {
      for (l = "" + Se(l), e = null, n = 0; n < t.length; n++) {
        if (t[n].value === l) {
          ((t[n].selected = !0), a && (t[n].defaultSelected = !0));
          return;
        }
        e !== null || t[n].disabled || (e = t[n]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function sf(t, e, l) {
    if (
      e != null &&
      ((e = "" + Se(e)), e !== t.value && (t.value = e), l == null)
    ) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + Se(l) : "";
  }
  function ff(t, e, l, a) {
    if (e == null) {
      if (a != null) {
        if (l != null) throw Error(f(92));
        if (mt(a)) {
          if (1 < a.length) throw Error(f(93));
          a = a[0];
        }
        l = a;
      }
      (l == null && (l = ""), (e = l));
    }
    ((l = Se(e)),
      (t.defaultValue = l),
      (a = t.textContent),
      a === l && a !== "" && a !== null && (t.value = a));
  }
  function sa(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var Pm = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " ",
    ),
  );
  function of(t, e, l) {
    var a = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === ""
      ? a
        ? t.setProperty(e, "")
        : e === "float"
          ? (t.cssFloat = "")
          : (t[e] = "")
      : a
        ? t.setProperty(e, l)
        : typeof l != "number" || l === 0 || Pm.has(e)
          ? e === "float"
            ? (t.cssFloat = l)
            : (t[e] = ("" + l).trim())
          : (t[e] = l + "px");
  }
  function rf(t, e, l) {
    if (e != null && typeof e != "object") throw Error(f(62));
    if (((t = t.style), l != null)) {
      for (var a in l)
        !l.hasOwnProperty(a) ||
          (e != null && e.hasOwnProperty(a)) ||
          (a.indexOf("--") === 0
            ? t.setProperty(a, "")
            : a === "float"
              ? (t.cssFloat = "")
              : (t[a] = ""));
      for (var n in e)
        ((a = e[n]), e.hasOwnProperty(n) && l[n] !== a && of(t, n, a));
    } else for (var u in e) e.hasOwnProperty(u) && of(t, u, e[u]);
  }
  function Si(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var th = new Map([
      ["acceptCharset", "accept-charset"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
      ["crossOrigin", "crossorigin"],
      ["accentHeight", "accent-height"],
      ["alignmentBaseline", "alignment-baseline"],
      ["arabicForm", "arabic-form"],
      ["baselineShift", "baseline-shift"],
      ["capHeight", "cap-height"],
      ["clipPath", "clip-path"],
      ["clipRule", "clip-rule"],
      ["colorInterpolation", "color-interpolation"],
      ["colorInterpolationFilters", "color-interpolation-filters"],
      ["colorProfile", "color-profile"],
      ["colorRendering", "color-rendering"],
      ["dominantBaseline", "dominant-baseline"],
      ["enableBackground", "enable-background"],
      ["fillOpacity", "fill-opacity"],
      ["fillRule", "fill-rule"],
      ["floodColor", "flood-color"],
      ["floodOpacity", "flood-opacity"],
      ["fontFamily", "font-family"],
      ["fontSize", "font-size"],
      ["fontSizeAdjust", "font-size-adjust"],
      ["fontStretch", "font-stretch"],
      ["fontStyle", "font-style"],
      ["fontVariant", "font-variant"],
      ["fontWeight", "font-weight"],
      ["glyphName", "glyph-name"],
      ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
      ["glyphOrientationVertical", "glyph-orientation-vertical"],
      ["horizAdvX", "horiz-adv-x"],
      ["horizOriginX", "horiz-origin-x"],
      ["imageRendering", "image-rendering"],
      ["letterSpacing", "letter-spacing"],
      ["lightingColor", "lighting-color"],
      ["markerEnd", "marker-end"],
      ["markerMid", "marker-mid"],
      ["markerStart", "marker-start"],
      ["overlinePosition", "overline-position"],
      ["overlineThickness", "overline-thickness"],
      ["paintOrder", "paint-order"],
      ["panose-1", "panose-1"],
      ["pointerEvents", "pointer-events"],
      ["renderingIntent", "rendering-intent"],
      ["shapeRendering", "shape-rendering"],
      ["stopColor", "stop-color"],
      ["stopOpacity", "stop-opacity"],
      ["strikethroughPosition", "strikethrough-position"],
      ["strikethroughThickness", "strikethrough-thickness"],
      ["strokeDasharray", "stroke-dasharray"],
      ["strokeDashoffset", "stroke-dashoffset"],
      ["strokeLinecap", "stroke-linecap"],
      ["strokeLinejoin", "stroke-linejoin"],
      ["strokeMiterlimit", "stroke-miterlimit"],
      ["strokeOpacity", "stroke-opacity"],
      ["strokeWidth", "stroke-width"],
      ["textAnchor", "text-anchor"],
      ["textDecoration", "text-decoration"],
      ["textRendering", "text-rendering"],
      ["transformOrigin", "transform-origin"],
      ["underlinePosition", "underline-position"],
      ["underlineThickness", "underline-thickness"],
      ["unicodeBidi", "unicode-bidi"],
      ["unicodeRange", "unicode-range"],
      ["unitsPerEm", "units-per-em"],
      ["vAlphabetic", "v-alphabetic"],
      ["vHanging", "v-hanging"],
      ["vIdeographic", "v-ideographic"],
      ["vMathematical", "v-mathematical"],
      ["vectorEffect", "vector-effect"],
      ["vertAdvY", "vert-adv-y"],
      ["vertOriginX", "vert-origin-x"],
      ["vertOriginY", "vert-origin-y"],
      ["wordSpacing", "word-spacing"],
      ["writingMode", "writing-mode"],
      ["xmlnsXlink", "xmlns:xlink"],
      ["xHeight", "x-height"],
    ]),
    eh =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Pn(t) {
    return eh.test("" + t)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : t;
  }
  var xi = null;
  function Ai(t) {
    return (
      (t = t.target || t.srcElement || window),
      t.correspondingUseElement && (t = t.correspondingUseElement),
      t.nodeType === 3 ? t.parentNode : t
    );
  }
  var fa = null,
    oa = null;
  function df(t) {
    var e = aa(t);
    if (e && (t = e.stateNode)) {
      var l = t[ue] || null;
      t: switch (((t = e.stateNode), e.type)) {
        case "input":
          if (
            (bi(
              t,
              l.value,
              l.defaultValue,
              l.defaultValue,
              l.checked,
              l.defaultChecked,
              l.type,
              l.name,
            ),
            (e = l.name),
            l.type === "radio" && e != null)
          ) {
            for (l = t; l.parentNode;) l = l.parentNode;
            for (
              l = l.querySelectorAll(
                'input[name="' + xe("" + e) + '"][type="radio"]',
              ),
                e = 0;
              e < l.length;
              e++
            ) {
              var a = l[e];
              if (a !== t && a.form === t.form) {
                var n = a[ue] || null;
                if (!n) throw Error(f(90));
                bi(
                  a,
                  n.value,
                  n.defaultValue,
                  n.defaultValue,
                  n.checked,
                  n.defaultChecked,
                  n.type,
                  n.name,
                );
              }
            }
            for (e = 0; e < l.length; e++)
              ((a = l[e]), a.form === t.form && uf(a));
          }
          break t;
        case "textarea":
          sf(t, l.value, l.defaultValue);
          break t;
        case "select":
          ((e = l.value), e != null && ca(t, !!l.multiple, e, !1));
      }
    }
  }
  var Ei = !1;
  function mf(t, e, l) {
    if (Ei) return t(e, l);
    Ei = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (
        ((Ei = !1),
        (fa !== null || oa !== null) &&
          (Bu(), fa && ((e = fa), (t = oa), (oa = fa = null), df(e), t)))
      )
        for (e = 0; e < t.length; e++) df(t[e]);
    }
  }
  function La(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var a = l[ue] || null;
    if (a === null) return null;
    l = a[e];
    t: switch (e) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        ((a = !a.disabled) ||
          ((t = t.type),
          (a = !(
            t === "button" ||
            t === "input" ||
            t === "select" ||
            t === "textarea"
          ))),
          (t = !a));
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (l && typeof l != "function") throw Error(f(231, e, typeof l));
    return l;
  }
  var Ze = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    Ti = !1;
  if (Ze)
    try {
      var Ka = {};
      (Object.defineProperty(Ka, "passive", {
        get: function () {
          Ti = !0;
        },
      }),
        window.addEventListener("test", Ka, Ka),
        window.removeEventListener("test", Ka, Ka));
    } catch {
      Ti = !1;
    }
  var ol = null,
    zi = null,
    tu = null;
  function hf() {
    if (tu) return tu;
    var t,
      e = zi,
      l = e.length,
      a,
      n = "value" in ol ? ol.value : ol.textContent,
      u = n.length;
    for (t = 0; t < l && e[t] === n[t]; t++);
    var c = l - t;
    for (a = 1; a <= c && e[l - a] === n[u - a]; a++);
    return (tu = n.slice(t, 1 < a ? 1 - a : void 0));
  }
  function eu(t) {
    var e = t.keyCode;
    return (
      "charCode" in t
        ? ((t = t.charCode), t === 0 && e === 13 && (t = 13))
        : (t = e),
      t === 10 && (t = 13),
      32 <= t || t === 13 ? t : 0
    );
  }
  function lu() {
    return !0;
  }
  function yf() {
    return !1;
  }
  function ie(t) {
    function e(l, a, n, u, c) {
      ((this._reactName = l),
        (this._targetInst = n),
        (this.type = a),
        (this.nativeEvent = u),
        (this.target = c),
        (this.currentTarget = null));
      for (var s in t)
        t.hasOwnProperty(s) && ((l = t[s]), (this[s] = l ? l(u) : u[s]));
      return (
        (this.isDefaultPrevented = (
          u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1
        )
          ? lu
          : yf),
        (this.isPropagationStopped = yf),
        this
      );
    }
    return (
      U(e.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var l = this.nativeEvent;
          l &&
            (l.preventDefault
              ? l.preventDefault()
              : typeof l.returnValue != "unknown" && (l.returnValue = !1),
            (this.isDefaultPrevented = lu));
        },
        stopPropagation: function () {
          var l = this.nativeEvent;
          l &&
            (l.stopPropagation
              ? l.stopPropagation()
              : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0),
            (this.isPropagationStopped = lu));
        },
        persist: function () {},
        isPersistent: lu,
      }),
      e
    );
  }
  var Hl = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (t) {
        return t.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    au = ie(Hl),
    Ja = U({}, Hl, { view: 0, detail: 0 }),
    lh = ie(Ja),
    Oi,
    _i,
    $a,
    nu = U({}, Ja, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: Mi,
      button: 0,
      buttons: 0,
      relatedTarget: function (t) {
        return t.relatedTarget === void 0
          ? t.fromElement === t.srcElement
            ? t.toElement
            : t.fromElement
          : t.relatedTarget;
      },
      movementX: function (t) {
        return "movementX" in t
          ? t.movementX
          : (t !== $a &&
              ($a && t.type === "mousemove"
                ? ((Oi = t.screenX - $a.screenX), (_i = t.screenY - $a.screenY))
                : (_i = Oi = 0),
              ($a = t)),
            Oi);
      },
      movementY: function (t) {
        return "movementY" in t ? t.movementY : _i;
      },
    }),
    gf = ie(nu),
    ah = U({}, nu, { dataTransfer: 0 }),
    nh = ie(ah),
    uh = U({}, Ja, { relatedTarget: 0 }),
    Ni = ie(uh),
    ih = U({}, Hl, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    ch = ie(ih),
    sh = U({}, Hl, {
      clipboardData: function (t) {
        return "clipboardData" in t ? t.clipboardData : window.clipboardData;
      },
    }),
    fh = ie(sh),
    oh = U({}, Hl, { data: 0 }),
    vf = ie(oh),
    rh = {
      Esc: "Escape",
      Spacebar: " ",
      Left: "ArrowLeft",
      Up: "ArrowUp",
      Right: "ArrowRight",
      Down: "ArrowDown",
      Del: "Delete",
      Win: "OS",
      Menu: "ContextMenu",
      Apps: "ContextMenu",
      Scroll: "ScrollLock",
      MozPrintableKey: "Unidentified",
    },
    dh = {
      8: "Backspace",
      9: "Tab",
      12: "Clear",
      13: "Enter",
      16: "Shift",
      17: "Control",
      18: "Alt",
      19: "Pause",
      20: "CapsLock",
      27: "Escape",
      32: " ",
      33: "PageUp",
      34: "PageDown",
      35: "End",
      36: "Home",
      37: "ArrowLeft",
      38: "ArrowUp",
      39: "ArrowRight",
      40: "ArrowDown",
      45: "Insert",
      46: "Delete",
      112: "F1",
      113: "F2",
      114: "F3",
      115: "F4",
      116: "F5",
      117: "F6",
      118: "F7",
      119: "F8",
      120: "F9",
      121: "F10",
      122: "F11",
      123: "F12",
      144: "NumLock",
      145: "ScrollLock",
      224: "Meta",
    },
    mh = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function hh(t) {
    var e = this.nativeEvent;
    return e.getModifierState
      ? e.getModifierState(t)
      : (t = mh[t])
        ? !!e[t]
        : !1;
  }
  function Mi() {
    return hh;
  }
  var yh = U({}, Ja, {
      key: function (t) {
        if (t.key) {
          var e = rh[t.key] || t.key;
          if (e !== "Unidentified") return e;
        }
        return t.type === "keypress"
          ? ((t = eu(t)), t === 13 ? "Enter" : String.fromCharCode(t))
          : t.type === "keydown" || t.type === "keyup"
            ? dh[t.keyCode] || "Unidentified"
            : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: Mi,
      charCode: function (t) {
        return t.type === "keypress" ? eu(t) : 0;
      },
      keyCode: function (t) {
        return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
      },
      which: function (t) {
        return t.type === "keypress"
          ? eu(t)
          : t.type === "keydown" || t.type === "keyup"
            ? t.keyCode
            : 0;
      },
    }),
    gh = ie(yh),
    vh = U({}, nu, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    bf = ie(vh),
    bh = U({}, Ja, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Mi,
    }),
    ph = ie(bh),
    Sh = U({}, Hl, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    xh = ie(Sh),
    Ah = U({}, nu, {
      deltaX: function (t) {
        return "deltaX" in t
          ? t.deltaX
          : "wheelDeltaX" in t
            ? -t.wheelDeltaX
            : 0;
      },
      deltaY: function (t) {
        return "deltaY" in t
          ? t.deltaY
          : "wheelDeltaY" in t
            ? -t.wheelDeltaY
            : "wheelDelta" in t
              ? -t.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    Eh = ie(Ah),
    Th = U({}, Hl, { newState: 0, oldState: 0 }),
    zh = ie(Th),
    Oh = [9, 13, 27, 32],
    Ri = Ze && "CompositionEvent" in window,
    Wa = null;
  Ze && "documentMode" in document && (Wa = document.documentMode);
  var _h = Ze && "TextEvent" in window && !Wa,
    pf = Ze && (!Ri || (Wa && 8 < Wa && 11 >= Wa)),
    Sf = " ",
    xf = !1;
  function Af(t, e) {
    switch (t) {
      case "keyup":
        return Oh.indexOf(e.keyCode) !== -1;
      case "keydown":
        return e.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Ef(t) {
    return (
      (t = t.detail),
      typeof t == "object" && "data" in t ? t.data : null
    );
  }
  var ra = !1;
  function Nh(t, e) {
    switch (t) {
      case "compositionend":
        return Ef(e);
      case "keypress":
        return e.which !== 32 ? null : ((xf = !0), Sf);
      case "textInput":
        return ((t = e.data), t === Sf && xf ? null : t);
      default:
        return null;
    }
  }
  function Mh(t, e) {
    if (ra)
      return t === "compositionend" || (!Ri && Af(t, e))
        ? ((t = hf()), (tu = zi = ol = null), (ra = !1), t)
        : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || (e.ctrlKey && e.altKey)) {
          if (e.char && 1 < e.char.length) return e.char;
          if (e.which) return String.fromCharCode(e.which);
        }
        return null;
      case "compositionend":
        return pf && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var Rh = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0,
  };
  function Tf(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!Rh[t.type] : e === "textarea";
  }
  function zf(t, e, l, a) {
    (fa ? (oa ? oa.push(a) : (oa = [a])) : (fa = a),
      (e = ku(e, "onChange")),
      0 < e.length &&
        ((l = new au("onChange", "change", null, l, a)),
        t.push({ event: l, listeners: e })));
  }
  var Fa = null,
    Ia = null;
  function Dh(t) {
    id(t, 0);
  }
  function uu(t) {
    var e = Va(t);
    if (uf(e)) return t;
  }
  function Of(t, e) {
    if (t === "change") return e;
  }
  var _f = !1;
  if (Ze) {
    var Di;
    if (Ze) {
      var wi = "oninput" in document;
      if (!wi) {
        var Nf = document.createElement("div");
        (Nf.setAttribute("oninput", "return;"),
          (wi = typeof Nf.oninput == "function"));
      }
      Di = wi;
    } else Di = !1;
    _f = Di && (!document.documentMode || 9 < document.documentMode);
  }
  function Mf() {
    Fa && (Fa.detachEvent("onpropertychange", Rf), (Ia = Fa = null));
  }
  function Rf(t) {
    if (t.propertyName === "value" && uu(Ia)) {
      var e = [];
      (zf(e, Ia, t, Ai(t)), mf(Dh, e));
    }
  }
  function wh(t, e, l) {
    t === "focusin"
      ? (Mf(), (Fa = e), (Ia = l), Fa.attachEvent("onpropertychange", Rf))
      : t === "focusout" && Mf();
  }
  function Uh(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return uu(Ia);
  }
  function jh(t, e) {
    if (t === "click") return uu(e);
  }
  function qh(t, e) {
    if (t === "input" || t === "change") return uu(e);
  }
  function Ch(t, e) {
    return (t === e && (t !== 0 || 1 / t === 1 / e)) || (t !== t && e !== e);
  }
  var de = typeof Object.is == "function" ? Object.is : Ch;
  function Pa(t, e) {
    if (de(t, e)) return !0;
    if (
      typeof t != "object" ||
      t === null ||
      typeof e != "object" ||
      e === null
    )
      return !1;
    var l = Object.keys(t),
      a = Object.keys(e);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!il.call(e, n) || !de(t[n], e[n])) return !1;
    }
    return !0;
  }
  function Df(t) {
    for (; t && t.firstChild;) t = t.firstChild;
    return t;
  }
  function wf(t, e) {
    var l = Df(t);
    t = 0;
    for (var a; l;) {
      if (l.nodeType === 3) {
        if (((a = t + l.textContent.length), t <= e && a >= e))
          return { node: l, offset: e - t };
        t = a;
      }
      t: {
        for (; l;) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break t;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = Df(l);
    }
  }
  function Uf(t, e) {
    return t && e
      ? t === e
        ? !0
        : t && t.nodeType === 3
          ? !1
          : e && e.nodeType === 3
            ? Uf(t, e.parentNode)
            : "contains" in t
              ? t.contains(e)
              : t.compareDocumentPosition
                ? !!(t.compareDocumentPosition(e) & 16)
                : !1
      : !1;
  }
  function jf(t) {
    t =
      t != null &&
      t.ownerDocument != null &&
      t.ownerDocument.defaultView != null
        ? t.ownerDocument.defaultView
        : window;
    for (var e = In(t.document); e instanceof t.HTMLIFrameElement;) {
      try {
        var l = typeof e.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) t = e.contentWindow;
      else break;
      e = In(t.document);
    }
    return e;
  }
  function Ui(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return (
      e &&
      ((e === "input" &&
        (t.type === "text" ||
          t.type === "search" ||
          t.type === "tel" ||
          t.type === "url" ||
          t.type === "password")) ||
        e === "textarea" ||
        t.contentEditable === "true")
    );
  }
  var Hh = Ze && "documentMode" in document && 11 >= document.documentMode,
    da = null,
    ji = null,
    tn = null,
    qi = !1;
  function qf(t, e, l) {
    var a =
      l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    qi ||
      da == null ||
      da !== In(a) ||
      ((a = da),
      "selectionStart" in a && Ui(a)
        ? (a = { start: a.selectionStart, end: a.selectionEnd })
        : ((a = (
            (a.ownerDocument && a.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (a = {
            anchorNode: a.anchorNode,
            anchorOffset: a.anchorOffset,
            focusNode: a.focusNode,
            focusOffset: a.focusOffset,
          })),
      (tn && Pa(tn, a)) ||
        ((tn = a),
        (a = ku(ji, "onSelect")),
        0 < a.length &&
          ((e = new au("onSelect", "select", null, e, l)),
          t.push({ event: e, listeners: a }),
          (e.target = da))));
  }
  function Bl(t, e) {
    var l = {};
    return (
      (l[t.toLowerCase()] = e.toLowerCase()),
      (l["Webkit" + t] = "webkit" + e),
      (l["Moz" + t] = "moz" + e),
      l
    );
  }
  var ma = {
      animationend: Bl("Animation", "AnimationEnd"),
      animationiteration: Bl("Animation", "AnimationIteration"),
      animationstart: Bl("Animation", "AnimationStart"),
      transitionrun: Bl("Transition", "TransitionRun"),
      transitionstart: Bl("Transition", "TransitionStart"),
      transitioncancel: Bl("Transition", "TransitionCancel"),
      transitionend: Bl("Transition", "TransitionEnd"),
    },
    Ci = {},
    Cf = {};
  Ze &&
    ((Cf = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete ma.animationend.animation,
      delete ma.animationiteration.animation,
      delete ma.animationstart.animation),
    "TransitionEvent" in window || delete ma.transitionend.transition);
  function Yl(t) {
    if (Ci[t]) return Ci[t];
    if (!ma[t]) return t;
    var e = ma[t],
      l;
    for (l in e) if (e.hasOwnProperty(l) && l in Cf) return (Ci[t] = e[l]);
    return t;
  }
  var Hf = Yl("animationend"),
    Bf = Yl("animationiteration"),
    Yf = Yl("animationstart"),
    Bh = Yl("transitionrun"),
    Yh = Yl("transitionstart"),
    Gh = Yl("transitioncancel"),
    Gf = Yl("transitionend"),
    Qf = new Map(),
    Hi =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  Hi.push("scrollEnd");
  function Me(t, e) {
    (Qf.set(t, e), Cl(e, [t]));
  }
  var Xf = new WeakMap();
  function Ae(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = Xf.get(t);
      return l !== void 0
        ? l
        : ((e = { value: t, source: e, stack: af(e) }), Xf.set(t, e), e);
    }
    return { value: t, source: e, stack: af(e) };
  }
  var Ee = [],
    ha = 0,
    Bi = 0;
  function iu() {
    for (var t = ha, e = (Bi = ha = 0); e < t;) {
      var l = Ee[e];
      Ee[e++] = null;
      var a = Ee[e];
      Ee[e++] = null;
      var n = Ee[e];
      Ee[e++] = null;
      var u = Ee[e];
      if (((Ee[e++] = null), a !== null && n !== null)) {
        var c = a.pending;
        (c === null ? (n.next = n) : ((n.next = c.next), (c.next = n)),
          (a.pending = n));
      }
      u !== 0 && Zf(l, n, u);
    }
  }
  function cu(t, e, l, a) {
    ((Ee[ha++] = t),
      (Ee[ha++] = e),
      (Ee[ha++] = l),
      (Ee[ha++] = a),
      (Bi |= a),
      (t.lanes |= a),
      (t = t.alternate),
      t !== null && (t.lanes |= a));
  }
  function Yi(t, e, l, a) {
    return (cu(t, e, l, a), su(t));
  }
  function ya(t, e) {
    return (cu(t, null, null, e), su(t));
  }
  function Zf(t, e, l) {
    t.lanes |= l;
    var a = t.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, u = t.return; u !== null;)
      ((u.childLanes |= l),
        (a = u.alternate),
        a !== null && (a.childLanes |= l),
        u.tag === 22 &&
          ((t = u.stateNode), t === null || t._visibility & 1 || (n = !0)),
        (t = u),
        (u = u.return));
    return t.tag === 3
      ? ((u = t.stateNode),
        n &&
          e !== null &&
          ((n = 31 - re(l)),
          (t = u.hiddenUpdates),
          (a = t[n]),
          a === null ? (t[n] = [e]) : a.push(e),
          (e.lane = l | 536870912)),
        u)
      : null;
  }
  function su(t) {
    if (50 < On) throw ((On = 0), (Vc = null), Error(f(185)));
    for (var e = t.return; e !== null;) ((t = e), (e = t.return));
    return t.tag === 3 ? t.stateNode : null;
  }
  var ga = {};
  function Qh(t, e, l, a) {
    ((this.tag = t),
      (this.key = l),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.refCleanup = this.ref = null),
      (this.pendingProps = e),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = a),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function me(t, e, l, a) {
    return new Qh(t, e, l, a);
  }
  function Gi(t) {
    return ((t = t.prototype), !(!t || !t.isReactComponent));
  }
  function ke(t, e) {
    var l = t.alternate;
    return (
      l === null
        ? ((l = me(t.tag, e, t.key, t.mode)),
          (l.elementType = t.elementType),
          (l.type = t.type),
          (l.stateNode = t.stateNode),
          (l.alternate = t),
          (t.alternate = l))
        : ((l.pendingProps = e),
          (l.type = t.type),
          (l.flags = 0),
          (l.subtreeFlags = 0),
          (l.deletions = null)),
      (l.flags = t.flags & 65011712),
      (l.childLanes = t.childLanes),
      (l.lanes = t.lanes),
      (l.child = t.child),
      (l.memoizedProps = t.memoizedProps),
      (l.memoizedState = t.memoizedState),
      (l.updateQueue = t.updateQueue),
      (e = t.dependencies),
      (l.dependencies =
        e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }),
      (l.sibling = t.sibling),
      (l.index = t.index),
      (l.ref = t.ref),
      (l.refCleanup = t.refCleanup),
      l
    );
  }
  function kf(t, e) {
    t.flags &= 65011714;
    var l = t.alternate;
    return (
      l === null
        ? ((t.childLanes = 0),
          (t.lanes = e),
          (t.child = null),
          (t.subtreeFlags = 0),
          (t.memoizedProps = null),
          (t.memoizedState = null),
          (t.updateQueue = null),
          (t.dependencies = null),
          (t.stateNode = null))
        : ((t.childLanes = l.childLanes),
          (t.lanes = l.lanes),
          (t.child = l.child),
          (t.subtreeFlags = 0),
          (t.deletions = null),
          (t.memoizedProps = l.memoizedProps),
          (t.memoizedState = l.memoizedState),
          (t.updateQueue = l.updateQueue),
          (t.type = l.type),
          (e = l.dependencies),
          (t.dependencies =
            e === null
              ? null
              : { lanes: e.lanes, firstContext: e.firstContext })),
      t
    );
  }
  function fu(t, e, l, a, n, u) {
    var c = 0;
    if (((a = t), typeof t == "function")) Gi(t) && (c = 1);
    else if (typeof t == "string")
      c = Zy(t, l, J.current)
        ? 26
        : t === "html" || t === "head" || t === "body"
          ? 27
          : 5;
    else
      t: switch (t) {
        case xt:
          return (
            (t = me(31, l, e, n)),
            (t.elementType = xt),
            (t.lanes = u),
            t
          );
        case rt:
          return Gl(l.children, n, u, e);
        case it:
          ((c = 8), (n |= 24));
          break;
        case nt:
          return (
            (t = me(12, l, e, n | 2)),
            (t.elementType = nt),
            (t.lanes = u),
            t
          );
        case Y:
          return ((t = me(13, l, e, n)), (t.elementType = Y), (t.lanes = u), t);
        case dt:
          return (
            (t = me(19, l, e, n)),
            (t.elementType = dt),
            (t.lanes = u),
            t
          );
        default:
          if (typeof t == "object" && t !== null)
            switch (t.$$typeof) {
              case gt:
              case at:
                c = 10;
                break t;
              case j:
                c = 9;
                break t;
              case bt:
                c = 11;
                break t;
              case Et:
                c = 14;
                break t;
              case q:
                ((c = 16), (a = null));
                break t;
            }
          ((c = 29),
            (l = Error(f(130, t === null ? "null" : typeof t, ""))),
            (a = null));
      }
    return (
      (e = me(c, l, e, n)),
      (e.elementType = t),
      (e.type = a),
      (e.lanes = u),
      e
    );
  }
  function Gl(t, e, l, a) {
    return ((t = me(7, t, a, e)), (t.lanes = l), t);
  }
  function Qi(t, e, l) {
    return ((t = me(6, t, null, e)), (t.lanes = l), t);
  }
  function Xi(t, e, l) {
    return (
      (e = me(4, t.children !== null ? t.children : [], t.key, e)),
      (e.lanes = l),
      (e.stateNode = {
        containerInfo: t.containerInfo,
        pendingChildren: null,
        implementation: t.implementation,
      }),
      e
    );
  }
  var va = [],
    ba = 0,
    ou = null,
    ru = 0,
    Te = [],
    ze = 0,
    Ql = null,
    Ve = 1,
    Le = "";
  function Xl(t, e) {
    ((va[ba++] = ru), (va[ba++] = ou), (ou = t), (ru = e));
  }
  function Vf(t, e, l) {
    ((Te[ze++] = Ve), (Te[ze++] = Le), (Te[ze++] = Ql), (Ql = t));
    var a = Ve;
    t = Le;
    var n = 32 - re(a) - 1;
    ((a &= ~(1 << n)), (l += 1));
    var u = 32 - re(e) + n;
    if (30 < u) {
      var c = n - (n % 5);
      ((u = (a & ((1 << c) - 1)).toString(32)),
        (a >>= c),
        (n -= c),
        (Ve = (1 << (32 - re(e) + n)) | (l << n) | a),
        (Le = u + t));
    } else ((Ve = (1 << u) | (l << n) | a), (Le = t));
  }
  function Zi(t) {
    t.return !== null && (Xl(t, 1), Vf(t, 1, 0));
  }
  function ki(t) {
    for (; t === ou;)
      ((ou = va[--ba]), (va[ba] = null), (ru = va[--ba]), (va[ba] = null));
    for (; t === Ql;)
      ((Ql = Te[--ze]),
        (Te[ze] = null),
        (Le = Te[--ze]),
        (Te[ze] = null),
        (Ve = Te[--ze]),
        (Te[ze] = null));
  }
  var ne = null,
    Ct = null,
    At = !1,
    Zl = null,
    Ue = !1,
    Vi = Error(f(519));
  function kl(t) {
    var e = Error(f(418, ""));
    throw (an(Ae(e, t)), Vi);
  }
  function Lf(t) {
    var e = t.stateNode,
      l = t.type,
      a = t.memoizedProps;
    switch (((e[te] = t), (e[ue] = a), l)) {
      case "dialog":
        (yt("cancel", e), yt("close", e));
        break;
      case "iframe":
      case "object":
      case "embed":
        yt("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < Nn.length; l++) yt(Nn[l], e);
        break;
      case "source":
        yt("error", e);
        break;
      case "img":
      case "image":
      case "link":
        (yt("error", e), yt("load", e));
        break;
      case "details":
        yt("toggle", e);
        break;
      case "input":
        (yt("invalid", e),
          cf(
            e,
            a.value,
            a.defaultValue,
            a.checked,
            a.defaultChecked,
            a.type,
            a.name,
            !0,
          ),
          Fn(e));
        break;
      case "select":
        yt("invalid", e);
        break;
      case "textarea":
        (yt("invalid", e), ff(e, a.value, a.defaultValue, a.children), Fn(e));
    }
    ((l = a.children),
      (typeof l != "string" && typeof l != "number" && typeof l != "bigint") ||
      e.textContent === "" + l ||
      a.suppressHydrationWarning === !0 ||
      od(e.textContent, l)
        ? (a.popover != null && (yt("beforetoggle", e), yt("toggle", e)),
          a.onScroll != null && yt("scroll", e),
          a.onScrollEnd != null && yt("scrollend", e),
          a.onClick != null && (e.onclick = Vu),
          (e = !0))
        : (e = !1),
      e || kl(t));
  }
  function Kf(t) {
    for (ne = t.return; ne;)
      switch (ne.tag) {
        case 5:
        case 13:
          Ue = !1;
          return;
        case 27:
        case 3:
          Ue = !0;
          return;
        default:
          ne = ne.return;
      }
  }
  function en(t) {
    if (t !== ne) return !1;
    if (!At) return (Kf(t), (At = !0), !1);
    var e = t.tag,
      l;
    if (
      ((l = e !== 3 && e !== 27) &&
        ((l = e === 5) &&
          ((l = t.type),
          (l =
            !(l !== "form" && l !== "button") || cs(t.type, t.memoizedProps))),
        (l = !l)),
      l && Ct && kl(t),
      Kf(t),
      e === 13)
    ) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(f(317));
      t: {
        for (t = t.nextSibling, e = 0; t;) {
          if (t.nodeType === 8)
            if (((l = t.data), l === "/$")) {
              if (e === 0) {
                Ct = De(t.nextSibling);
                break t;
              }
              e--;
            } else (l !== "$" && l !== "$!" && l !== "$?") || e++;
          t = t.nextSibling;
        }
        Ct = null;
      }
    } else
      e === 27
        ? ((e = Ct), Ol(t.type) ? ((t = rs), (rs = null), (Ct = t)) : (Ct = e))
        : (Ct = ne ? De(t.stateNode.nextSibling) : null);
    return !0;
  }
  function ln() {
    ((Ct = ne = null), (At = !1));
  }
  function Jf() {
    var t = Zl;
    return (
      t !== null &&
        (fe === null ? (fe = t) : fe.push.apply(fe, t), (Zl = null)),
      t
    );
  }
  function an(t) {
    Zl === null ? (Zl = [t]) : Zl.push(t);
  }
  var Li = R(null),
    Vl = null,
    Ke = null;
  function rl(t, e, l) {
    (H(Li, e._currentValue), (e._currentValue = l));
  }
  function Je(t) {
    ((t._currentValue = Li.current), B(Li));
  }
  function Ki(t, e, l) {
    for (; t !== null;) {
      var a = t.alternate;
      if (
        ((t.childLanes & e) !== e
          ? ((t.childLanes |= e), a !== null && (a.childLanes |= e))
          : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e),
        t === l)
      )
        break;
      t = t.return;
    }
  }
  function Ji(t, e, l, a) {
    var n = t.child;
    for (n !== null && (n.return = t); n !== null;) {
      var u = n.dependencies;
      if (u !== null) {
        var c = n.child;
        u = u.firstContext;
        t: for (; u !== null;) {
          var s = u;
          u = n;
          for (var m = 0; m < e.length; m++)
            if (s.context === e[m]) {
              ((u.lanes |= l),
                (s = u.alternate),
                s !== null && (s.lanes |= l),
                Ki(u.return, l, t),
                a || (c = null));
              break t;
            }
          u = s.next;
        }
      } else if (n.tag === 18) {
        if (((c = n.return), c === null)) throw Error(f(341));
        ((c.lanes |= l),
          (u = c.alternate),
          u !== null && (u.lanes |= l),
          Ki(c, l, t),
          (c = null));
      } else c = n.child;
      if (c !== null) c.return = n;
      else
        for (c = n; c !== null;) {
          if (c === t) {
            c = null;
            break;
          }
          if (((n = c.sibling), n !== null)) {
            ((n.return = c.return), (c = n));
            break;
          }
          c = c.return;
        }
      n = c;
    }
  }
  function nn(t, e, l, a) {
    t = null;
    for (var n = e, u = !1; n !== null;) {
      if (!u) {
        if ((n.flags & 524288) !== 0) u = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var c = n.alternate;
        if (c === null) throw Error(f(387));
        if (((c = c.memoizedProps), c !== null)) {
          var s = n.type;
          de(n.pendingProps.value, c.value) ||
            (t !== null ? t.push(s) : (t = [s]));
        }
      } else if (n === Lt.current) {
        if (((c = n.alternate), c === null)) throw Error(f(387));
        c.memoizedState.memoizedState !== n.memoizedState.memoizedState &&
          (t !== null ? t.push(jn) : (t = [jn]));
      }
      n = n.return;
    }
    (t !== null && Ji(e, t, l, a), (e.flags |= 262144));
  }
  function du(t) {
    for (t = t.firstContext; t !== null;) {
      if (!de(t.context._currentValue, t.memoizedValue)) return !0;
      t = t.next;
    }
    return !1;
  }
  function Ll(t) {
    ((Vl = t),
      (Ke = null),
      (t = t.dependencies),
      t !== null && (t.firstContext = null));
  }
  function ee(t) {
    return $f(Vl, t);
  }
  function mu(t, e) {
    return (Vl === null && Ll(t), $f(t, e));
  }
  function $f(t, e) {
    var l = e._currentValue;
    if (((e = { context: e, memoizedValue: l, next: null }), Ke === null)) {
      if (t === null) throw Error(f(308));
      ((Ke = e),
        (t.dependencies = { lanes: 0, firstContext: e }),
        (t.flags |= 524288));
    } else Ke = Ke.next = e;
    return l;
  }
  var Xh =
      typeof AbortController < "u"
        ? AbortController
        : function () {
            var t = [],
              e = (this.signal = {
                aborted: !1,
                addEventListener: function (l, a) {
                  t.push(a);
                },
              });
            this.abort = function () {
              ((e.aborted = !0),
                t.forEach(function (l) {
                  return l();
                }));
            };
          },
    Zh = i.unstable_scheduleCallback,
    kh = i.unstable_NormalPriority,
    Xt = {
      $$typeof: at,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function $i() {
    return { controller: new Xh(), data: new Map(), refCount: 0 };
  }
  function un(t) {
    (t.refCount--,
      t.refCount === 0 &&
        Zh(kh, function () {
          t.controller.abort();
        }));
  }
  var cn = null,
    Wi = 0,
    pa = 0,
    Sa = null;
  function Vh(t, e) {
    if (cn === null) {
      var l = (cn = []);
      ((Wi = 0),
        (pa = Ic()),
        (Sa = {
          status: "pending",
          value: void 0,
          then: function (a) {
            l.push(a);
          },
        }));
    }
    return (Wi++, e.then(Wf, Wf), e);
  }
  function Wf() {
    if (--Wi === 0 && cn !== null) {
      Sa !== null && (Sa.status = "fulfilled");
      var t = cn;
      ((cn = null), (pa = 0), (Sa = null));
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function Lh(t, e) {
    var l = [],
      a = {
        status: "pending",
        value: null,
        reason: null,
        then: function (n) {
          l.push(n);
        },
      };
    return (
      t.then(
        function () {
          ((a.status = "fulfilled"), (a.value = e));
          for (var n = 0; n < l.length; n++) (0, l[n])(e);
        },
        function (n) {
          for (a.status = "rejected", a.reason = n, n = 0; n < l.length; n++)
            (0, l[n])(void 0);
        },
      ),
      a
    );
  }
  var Ff = A.S;
  A.S = function (t, e) {
    (typeof e == "object" &&
      e !== null &&
      typeof e.then == "function" &&
      Vh(t, e),
      Ff !== null && Ff(t, e));
  };
  var Kl = R(null);
  function Fi() {
    var t = Kl.current;
    return t !== null ? t : wt.pooledCache;
  }
  function hu(t, e) {
    e === null ? H(Kl, Kl.current) : H(Kl, e.pool);
  }
  function If() {
    var t = Fi();
    return t === null ? null : { parent: Xt._currentValue, pool: t };
  }
  var sn = Error(f(460)),
    Pf = Error(f(474)),
    yu = Error(f(542)),
    Ii = { then: function () {} };
  function to(t) {
    return ((t = t.status), t === "fulfilled" || t === "rejected");
  }
  function gu() {}
  function eo(t, e, l) {
    switch (
      ((l = t[l]),
      l === void 0 ? t.push(e) : l !== e && (e.then(gu, gu), (e = l)),
      e.status)
    ) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw ((t = e.reason), ao(t), t);
      default:
        if (typeof e.status == "string") e.then(gu, gu);
        else {
          if (((t = wt), t !== null && 100 < t.shellSuspendCounter))
            throw Error(f(482));
          ((t = e),
            (t.status = "pending"),
            t.then(
              function (a) {
                if (e.status === "pending") {
                  var n = e;
                  ((n.status = "fulfilled"), (n.value = a));
                }
              },
              function (a) {
                if (e.status === "pending") {
                  var n = e;
                  ((n.status = "rejected"), (n.reason = a));
                }
              },
            ));
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw ((t = e.reason), ao(t), t);
        }
        throw ((fn = e), sn);
    }
  }
  var fn = null;
  function lo() {
    if (fn === null) throw Error(f(459));
    var t = fn;
    return ((fn = null), t);
  }
  function ao(t) {
    if (t === sn || t === yu) throw Error(f(483));
  }
  var dl = !1;
  function Pi(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function tc(t, e) {
    ((t = t.updateQueue),
      e.updateQueue === t &&
        (e.updateQueue = {
          baseState: t.baseState,
          firstBaseUpdate: t.firstBaseUpdate,
          lastBaseUpdate: t.lastBaseUpdate,
          shared: t.shared,
          callbacks: null,
        }));
  }
  function ml(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function hl(t, e, l) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (((a = a.shared), (Tt & 2) !== 0)) {
      var n = a.pending;
      return (
        n === null ? (e.next = e) : ((e.next = n.next), (n.next = e)),
        (a.pending = e),
        (e = su(t)),
        Zf(t, null, l),
        e
      );
    }
    return (cu(t, a, e, l), su(t));
  }
  function on(t, e, l) {
    if (
      ((e = e.updateQueue), e !== null && ((e = e.shared), (l & 4194048) !== 0))
    ) {
      var a = e.lanes;
      ((a &= t.pendingLanes), (l |= a), (e.lanes = l), $s(t, l));
    }
  }
  function ec(t, e) {
    var l = t.updateQueue,
      a = t.alternate;
    if (a !== null && ((a = a.updateQueue), l === a)) {
      var n = null,
        u = null;
      if (((l = l.firstBaseUpdate), l !== null)) {
        do {
          var c = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null,
          };
          (u === null ? (n = u = c) : (u = u.next = c), (l = l.next));
        } while (l !== null);
        u === null ? (n = u = e) : (u = u.next = e);
      } else n = u = e;
      ((l = {
        baseState: a.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: u,
        shared: a.shared,
        callbacks: a.callbacks,
      }),
        (t.updateQueue = l));
      return;
    }
    ((t = l.lastBaseUpdate),
      t === null ? (l.firstBaseUpdate = e) : (t.next = e),
      (l.lastBaseUpdate = e));
  }
  var lc = !1;
  function rn() {
    if (lc) {
      var t = Sa;
      if (t !== null) throw t;
    }
  }
  function dn(t, e, l, a) {
    lc = !1;
    var n = t.updateQueue;
    dl = !1;
    var u = n.firstBaseUpdate,
      c = n.lastBaseUpdate,
      s = n.shared.pending;
    if (s !== null) {
      n.shared.pending = null;
      var m = s,
        p = m.next;
      ((m.next = null), c === null ? (u = p) : (c.next = p), (c = m));
      var _ = t.alternate;
      _ !== null &&
        ((_ = _.updateQueue),
        (s = _.lastBaseUpdate),
        s !== c &&
          (s === null ? (_.firstBaseUpdate = p) : (s.next = p),
          (_.lastBaseUpdate = m)));
    }
    if (u !== null) {
      var M = n.baseState;
      ((c = 0), (_ = p = m = null), (s = u));
      do {
        var S = s.lane & -536870913,
          x = S !== s.lane;
        if (x ? (pt & S) === S : (a & S) === S) {
          (S !== 0 && S === pa && (lc = !0),
            _ !== null &&
              (_ = _.next =
                {
                  lane: 0,
                  tag: s.tag,
                  payload: s.payload,
                  callback: null,
                  next: null,
                }));
          t: {
            var tt = t,
              F = s;
            S = e;
            var Nt = l;
            switch (F.tag) {
              case 1:
                if (((tt = F.payload), typeof tt == "function")) {
                  M = tt.call(Nt, M, S);
                  break t;
                }
                M = tt;
                break t;
              case 3:
                tt.flags = (tt.flags & -65537) | 128;
              case 0:
                if (
                  ((tt = F.payload),
                  (S = typeof tt == "function" ? tt.call(Nt, M, S) : tt),
                  S == null)
                )
                  break t;
                M = U({}, M, S);
                break t;
              case 2:
                dl = !0;
            }
          }
          ((S = s.callback),
            S !== null &&
              ((t.flags |= 64),
              x && (t.flags |= 8192),
              (x = n.callbacks),
              x === null ? (n.callbacks = [S]) : x.push(S)));
        } else
          ((x = {
            lane: S,
            tag: s.tag,
            payload: s.payload,
            callback: s.callback,
            next: null,
          }),
            _ === null ? ((p = _ = x), (m = M)) : (_ = _.next = x),
            (c |= S));
        if (((s = s.next), s === null)) {
          if (((s = n.shared.pending), s === null)) break;
          ((x = s),
            (s = x.next),
            (x.next = null),
            (n.lastBaseUpdate = x),
            (n.shared.pending = null));
        }
      } while (!0);
      (_ === null && (m = M),
        (n.baseState = m),
        (n.firstBaseUpdate = p),
        (n.lastBaseUpdate = _),
        u === null && (n.shared.lanes = 0),
        (Al |= c),
        (t.lanes = c),
        (t.memoizedState = M));
    }
  }
  function no(t, e) {
    if (typeof t != "function") throw Error(f(191, t));
    t.call(e);
  }
  function uo(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++) no(l[t], e);
  }
  var xa = R(null),
    vu = R(0);
  function io(t, e) {
    ((t = el), H(vu, t), H(xa, e), (el = t | e.baseLanes));
  }
  function ac() {
    (H(vu, el), H(xa, xa.current));
  }
  function nc() {
    ((el = vu.current), B(xa), B(vu));
  }
  var yl = 0,
    st = null,
    Ot = null,
    Gt = null,
    bu = !1,
    Aa = !1,
    Jl = !1,
    pu = 0,
    mn = 0,
    Ea = null,
    Kh = 0;
  function Bt() {
    throw Error(f(321));
  }
  function uc(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!de(t[l], e[l])) return !1;
    return !0;
  }
  function ic(t, e, l, a, n, u) {
    return (
      (yl = u),
      (st = e),
      (e.memoizedState = null),
      (e.updateQueue = null),
      (e.lanes = 0),
      (A.H = t === null || t.memoizedState === null ? ko : Vo),
      (Jl = !1),
      (u = l(a, n)),
      (Jl = !1),
      Aa && (u = so(e, l, a, n)),
      co(t),
      u
    );
  }
  function co(t) {
    A.H = zu;
    var e = Ot !== null && Ot.next !== null;
    if (((yl = 0), (Gt = Ot = st = null), (bu = !1), (mn = 0), (Ea = null), e))
      throw Error(f(300));
    t === null ||
      Jt ||
      ((t = t.dependencies), t !== null && du(t) && (Jt = !0));
  }
  function so(t, e, l, a) {
    st = t;
    var n = 0;
    do {
      if ((Aa && (Ea = null), (mn = 0), (Aa = !1), 25 <= n))
        throw Error(f(301));
      if (((n += 1), (Gt = Ot = null), t.updateQueue != null)) {
        var u = t.updateQueue;
        ((u.lastEffect = null),
          (u.events = null),
          (u.stores = null),
          u.memoCache != null && (u.memoCache.index = 0));
      }
      ((A.H = ty), (u = e(l, a)));
    } while (Aa);
    return u;
  }
  function Jh() {
    var t = A.H,
      e = t.useState()[0];
    return (
      (e = typeof e.then == "function" ? hn(e) : e),
      (t = t.useState()[0]),
      (Ot !== null ? Ot.memoizedState : null) !== t && (st.flags |= 1024),
      e
    );
  }
  function cc() {
    var t = pu !== 0;
    return ((pu = 0), t);
  }
  function sc(t, e, l) {
    ((e.updateQueue = t.updateQueue), (e.flags &= -2053), (t.lanes &= ~l));
  }
  function fc(t) {
    if (bu) {
      for (t = t.memoizedState; t !== null;) {
        var e = t.queue;
        (e !== null && (e.pending = null), (t = t.next));
      }
      bu = !1;
    }
    ((yl = 0), (Gt = Ot = st = null), (Aa = !1), (mn = pu = 0), (Ea = null));
  }
  function ce() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return (Gt === null ? (st.memoizedState = Gt = t) : (Gt = Gt.next = t), Gt);
  }
  function Qt() {
    if (Ot === null) {
      var t = st.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Ot.next;
    var e = Gt === null ? st.memoizedState : Gt.next;
    if (e !== null) ((Gt = e), (Ot = t));
    else {
      if (t === null)
        throw st.alternate === null ? Error(f(467)) : Error(f(310));
      ((Ot = t),
        (t = {
          memoizedState: Ot.memoizedState,
          baseState: Ot.baseState,
          baseQueue: Ot.baseQueue,
          queue: Ot.queue,
          next: null,
        }),
        Gt === null ? (st.memoizedState = Gt = t) : (Gt = Gt.next = t));
    }
    return Gt;
  }
  function oc() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function hn(t) {
    var e = mn;
    return (
      (mn += 1),
      Ea === null && (Ea = []),
      (t = eo(Ea, t, e)),
      (e = st),
      (Gt === null ? e.memoizedState : Gt.next) === null &&
        ((e = e.alternate),
        (A.H = e === null || e.memoizedState === null ? ko : Vo)),
      t
    );
  }
  function Su(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return hn(t);
      if (t.$$typeof === at) return ee(t);
    }
    throw Error(f(438, String(t)));
  }
  function rc(t) {
    var e = null,
      l = st.updateQueue;
    if ((l !== null && (e = l.memoCache), e == null)) {
      var a = st.alternate;
      a !== null &&
        ((a = a.updateQueue),
        a !== null &&
          ((a = a.memoCache),
          a != null &&
            (e = {
              data: a.data.map(function (n) {
                return n.slice();
              }),
              index: 0,
            })));
    }
    if (
      (e == null && (e = { data: [], index: 0 }),
      l === null && ((l = oc()), (st.updateQueue = l)),
      (l.memoCache = e),
      (l = e.data[e.index]),
      l === void 0)
    )
      for (l = e.data[e.index] = Array(t), a = 0; a < t; a++) l[a] = Z;
    return (e.index++, l);
  }
  function $e(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function xu(t) {
    var e = Qt();
    return dc(e, Ot, t);
  }
  function dc(t, e, l) {
    var a = t.queue;
    if (a === null) throw Error(f(311));
    a.lastRenderedReducer = l;
    var n = t.baseQueue,
      u = a.pending;
    if (u !== null) {
      if (n !== null) {
        var c = n.next;
        ((n.next = u.next), (u.next = c));
      }
      ((e.baseQueue = n = u), (a.pending = null));
    }
    if (((u = t.baseState), n === null)) t.memoizedState = u;
    else {
      e = n.next;
      var s = (c = null),
        m = null,
        p = e,
        _ = !1;
      do {
        var M = p.lane & -536870913;
        if (M !== p.lane ? (pt & M) === M : (yl & M) === M) {
          var S = p.revertLane;
          if (S === 0)
            (m !== null &&
              (m = m.next =
                {
                  lane: 0,
                  revertLane: 0,
                  action: p.action,
                  hasEagerState: p.hasEagerState,
                  eagerState: p.eagerState,
                  next: null,
                }),
              M === pa && (_ = !0));
          else if ((yl & S) === S) {
            ((p = p.next), S === pa && (_ = !0));
            continue;
          } else
            ((M = {
              lane: 0,
              revertLane: p.revertLane,
              action: p.action,
              hasEagerState: p.hasEagerState,
              eagerState: p.eagerState,
              next: null,
            }),
              m === null ? ((s = m = M), (c = u)) : (m = m.next = M),
              (st.lanes |= S),
              (Al |= S));
          ((M = p.action),
            Jl && l(u, M),
            (u = p.hasEagerState ? p.eagerState : l(u, M)));
        } else
          ((S = {
            lane: M,
            revertLane: p.revertLane,
            action: p.action,
            hasEagerState: p.hasEagerState,
            eagerState: p.eagerState,
            next: null,
          }),
            m === null ? ((s = m = S), (c = u)) : (m = m.next = S),
            (st.lanes |= M),
            (Al |= M));
        p = p.next;
      } while (p !== null && p !== e);
      if (
        (m === null ? (c = u) : (m.next = s),
        !de(u, t.memoizedState) && ((Jt = !0), _ && ((l = Sa), l !== null)))
      )
        throw l;
      ((t.memoizedState = u),
        (t.baseState = c),
        (t.baseQueue = m),
        (a.lastRenderedState = u));
    }
    return (n === null && (a.lanes = 0), [t.memoizedState, a.dispatch]);
  }
  function mc(t) {
    var e = Qt(),
      l = e.queue;
    if (l === null) throw Error(f(311));
    l.lastRenderedReducer = t;
    var a = l.dispatch,
      n = l.pending,
      u = e.memoizedState;
    if (n !== null) {
      l.pending = null;
      var c = (n = n.next);
      do ((u = t(u, c.action)), (c = c.next));
      while (c !== n);
      (de(u, e.memoizedState) || (Jt = !0),
        (e.memoizedState = u),
        e.baseQueue === null && (e.baseState = u),
        (l.lastRenderedState = u));
    }
    return [u, a];
  }
  function fo(t, e, l) {
    var a = st,
      n = Qt(),
      u = At;
    if (u) {
      if (l === void 0) throw Error(f(407));
      l = l();
    } else l = e();
    var c = !de((Ot || n).memoizedState, l);
    (c && ((n.memoizedState = l), (Jt = !0)), (n = n.queue));
    var s = mo.bind(null, a, n, t);
    if (
      (yn(2048, 8, s, [t]),
      n.getSnapshot !== e || c || (Gt !== null && Gt.memoizedState.tag & 1))
    ) {
      if (
        ((a.flags |= 2048),
        Ta(9, Au(), ro.bind(null, a, n, l, e), null),
        wt === null)
      )
        throw Error(f(349));
      u || (yl & 124) !== 0 || oo(a, e, l);
    }
    return l;
  }
  function oo(t, e, l) {
    ((t.flags |= 16384),
      (t = { getSnapshot: e, value: l }),
      (e = st.updateQueue),
      e === null
        ? ((e = oc()), (st.updateQueue = e), (e.stores = [t]))
        : ((l = e.stores), l === null ? (e.stores = [t]) : l.push(t)));
  }
  function ro(t, e, l, a) {
    ((e.value = l), (e.getSnapshot = a), ho(e) && yo(t));
  }
  function mo(t, e, l) {
    return l(function () {
      ho(e) && yo(t);
    });
  }
  function ho(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !de(t, l);
    } catch {
      return !0;
    }
  }
  function yo(t) {
    var e = ya(t, 2);
    e !== null && be(e, t, 2);
  }
  function hc(t) {
    var e = ce();
    if (typeof t == "function") {
      var l = t;
      if (((t = l()), Jl)) {
        sl(!0);
        try {
          l();
        } finally {
          sl(!1);
        }
      }
    }
    return (
      (e.memoizedState = e.baseState = t),
      (e.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: $e,
        lastRenderedState: t,
      }),
      e
    );
  }
  function go(t, e, l, a) {
    return ((t.baseState = l), dc(t, Ot, typeof a == "function" ? a : $e));
  }
  function $h(t, e, l, a, n) {
    if (Tu(t)) throw Error(f(485));
    if (((t = e.action), t !== null)) {
      var u = {
        payload: n,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (c) {
          u.listeners.push(c);
        },
      };
      (A.T !== null ? l(!0) : (u.isTransition = !1),
        a(u),
        (l = e.pending),
        l === null
          ? ((u.next = e.pending = u), vo(e, u))
          : ((u.next = l.next), (e.pending = l.next = u)));
    }
  }
  function vo(t, e) {
    var l = e.action,
      a = e.payload,
      n = t.state;
    if (e.isTransition) {
      var u = A.T,
        c = {};
      A.T = c;
      try {
        var s = l(n, a),
          m = A.S;
        (m !== null && m(c, s), bo(t, e, s));
      } catch (p) {
        yc(t, e, p);
      } finally {
        A.T = u;
      }
    } else
      try {
        ((u = l(n, a)), bo(t, e, u));
      } catch (p) {
        yc(t, e, p);
      }
  }
  function bo(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function"
      ? l.then(
          function (a) {
            po(t, e, a);
          },
          function (a) {
            return yc(t, e, a);
          },
        )
      : po(t, e, l);
  }
  function po(t, e, l) {
    ((e.status = "fulfilled"),
      (e.value = l),
      So(e),
      (t.state = l),
      (e = t.pending),
      e !== null &&
        ((l = e.next),
        l === e ? (t.pending = null) : ((l = l.next), (e.next = l), vo(t, l))));
  }
  function yc(t, e, l) {
    var a = t.pending;
    if (((t.pending = null), a !== null)) {
      a = a.next;
      do ((e.status = "rejected"), (e.reason = l), So(e), (e = e.next));
      while (e !== a);
    }
    t.action = null;
  }
  function So(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function xo(t, e) {
    return e;
  }
  function Ao(t, e) {
    if (At) {
      var l = wt.formState;
      if (l !== null) {
        t: {
          var a = st;
          if (At) {
            if (Ct) {
              e: {
                for (var n = Ct, u = Ue; n.nodeType !== 8;) {
                  if (!u) {
                    n = null;
                    break e;
                  }
                  if (((n = De(n.nextSibling)), n === null)) {
                    n = null;
                    break e;
                  }
                }
                ((u = n.data), (n = u === "F!" || u === "F" ? n : null));
              }
              if (n) {
                ((Ct = De(n.nextSibling)), (a = n.data === "F!"));
                break t;
              }
            }
            kl(a);
          }
          a = !1;
        }
        a && (e = l[0]);
      }
    }
    return (
      (l = ce()),
      (l.memoizedState = l.baseState = e),
      (a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: xo,
        lastRenderedState: e,
      }),
      (l.queue = a),
      (l = Qo.bind(null, st, a)),
      (a.dispatch = l),
      (a = hc(!1)),
      (u = Sc.bind(null, st, !1, a.queue)),
      (a = ce()),
      (n = { state: e, dispatch: null, action: t, pending: null }),
      (a.queue = n),
      (l = $h.bind(null, st, n, u, l)),
      (n.dispatch = l),
      (a.memoizedState = t),
      [e, l, !1]
    );
  }
  function Eo(t) {
    var e = Qt();
    return To(e, Ot, t);
  }
  function To(t, e, l) {
    if (
      ((e = dc(t, e, xo)[0]),
      (t = xu($e)[0]),
      typeof e == "object" && e !== null && typeof e.then == "function")
    )
      try {
        var a = hn(e);
      } catch (c) {
        throw c === sn ? yu : c;
      }
    else a = e;
    e = Qt();
    var n = e.queue,
      u = n.dispatch;
    return (
      l !== e.memoizedState &&
        ((st.flags |= 2048), Ta(9, Au(), Wh.bind(null, n, l), null)),
      [a, u, t]
    );
  }
  function Wh(t, e) {
    t.action = e;
  }
  function zo(t) {
    var e = Qt(),
      l = Ot;
    if (l !== null) return To(e, l, t);
    (Qt(), (e = e.memoizedState), (l = Qt()));
    var a = l.queue.dispatch;
    return ((l.memoizedState = t), [e, a, !1]);
  }
  function Ta(t, e, l, a) {
    return (
      (t = { tag: t, create: l, deps: a, inst: e, next: null }),
      (e = st.updateQueue),
      e === null && ((e = oc()), (st.updateQueue = e)),
      (l = e.lastEffect),
      l === null
        ? (e.lastEffect = t.next = t)
        : ((a = l.next), (l.next = t), (t.next = a), (e.lastEffect = t)),
      t
    );
  }
  function Au() {
    return { destroy: void 0, resource: void 0 };
  }
  function Oo() {
    return Qt().memoizedState;
  }
  function Eu(t, e, l, a) {
    var n = ce();
    ((a = a === void 0 ? null : a),
      (st.flags |= t),
      (n.memoizedState = Ta(1 | e, Au(), l, a)));
  }
  function yn(t, e, l, a) {
    var n = Qt();
    a = a === void 0 ? null : a;
    var u = n.memoizedState.inst;
    Ot !== null && a !== null && uc(a, Ot.memoizedState.deps)
      ? (n.memoizedState = Ta(e, u, l, a))
      : ((st.flags |= t), (n.memoizedState = Ta(1 | e, u, l, a)));
  }
  function _o(t, e) {
    Eu(8390656, 8, t, e);
  }
  function No(t, e) {
    yn(2048, 8, t, e);
  }
  function Mo(t, e) {
    return yn(4, 2, t, e);
  }
  function Ro(t, e) {
    return yn(4, 4, t, e);
  }
  function Do(t, e) {
    if (typeof e == "function") {
      t = t();
      var l = e(t);
      return function () {
        typeof l == "function" ? l() : e(null);
      };
    }
    if (e != null)
      return (
        (t = t()),
        (e.current = t),
        function () {
          e.current = null;
        }
      );
  }
  function wo(t, e, l) {
    ((l = l != null ? l.concat([t]) : null), yn(4, 4, Do.bind(null, e, t), l));
  }
  function gc() {}
  function Uo(t, e) {
    var l = Qt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    return e !== null && uc(e, a[1]) ? a[0] : ((l.memoizedState = [t, e]), t);
  }
  function jo(t, e) {
    var l = Qt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    if (e !== null && uc(e, a[1])) return a[0];
    if (((a = t()), Jl)) {
      sl(!0);
      try {
        t();
      } finally {
        sl(!1);
      }
    }
    return ((l.memoizedState = [a, e]), a);
  }
  function vc(t, e, l) {
    return l === void 0 || (yl & 1073741824) !== 0
      ? (t.memoizedState = e)
      : ((t.memoizedState = l), (t = Hr()), (st.lanes |= t), (Al |= t), l);
  }
  function qo(t, e, l, a) {
    return de(l, e)
      ? l
      : xa.current !== null
        ? ((t = vc(t, l, a)), de(t, e) || (Jt = !0), t)
        : (yl & 42) === 0
          ? ((Jt = !0), (t.memoizedState = l))
          : ((t = Hr()), (st.lanes |= t), (Al |= t), e);
  }
  function Co(t, e, l, a, n) {
    var u = D.p;
    D.p = u !== 0 && 8 > u ? u : 8;
    var c = A.T,
      s = {};
    ((A.T = s), Sc(t, !1, e, l));
    try {
      var m = n(),
        p = A.S;
      if (
        (p !== null && p(s, m),
        m !== null && typeof m == "object" && typeof m.then == "function")
      ) {
        var _ = Lh(m, a);
        gn(t, e, _, ve(t));
      } else gn(t, e, a, ve(t));
    } catch (M) {
      gn(t, e, { then: function () {}, status: "rejected", reason: M }, ve());
    } finally {
      ((D.p = u), (A.T = c));
    }
  }
  function Fh() {}
  function bc(t, e, l, a) {
    if (t.tag !== 5) throw Error(f(476));
    var n = Ho(t).queue;
    Co(
      t,
      n,
      e,
      Q,
      l === null
        ? Fh
        : function () {
            return (Bo(t), l(a));
          },
    );
  }
  function Ho(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: Q,
      baseState: Q,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: $e,
        lastRenderedState: Q,
      },
      next: null,
    };
    var l = {};
    return (
      (e.next = {
        memoizedState: l,
        baseState: l,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: $e,
          lastRenderedState: l,
        },
        next: null,
      }),
      (t.memoizedState = e),
      (t = t.alternate),
      t !== null && (t.memoizedState = e),
      e
    );
  }
  function Bo(t) {
    var e = Ho(t).next.queue;
    gn(t, e, {}, ve());
  }
  function pc() {
    return ee(jn);
  }
  function Yo() {
    return Qt().memoizedState;
  }
  function Go() {
    return Qt().memoizedState;
  }
  function Ih(t) {
    for (var e = t.return; e !== null;) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = ve();
          t = ml(l);
          var a = hl(e, t, l);
          (a !== null && (be(a, e, l), on(a, e, l)),
            (e = { cache: $i() }),
            (t.payload = e));
          return;
      }
      e = e.return;
    }
  }
  function Ph(t, e, l) {
    var a = ve();
    ((l = {
      lane: a,
      revertLane: 0,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      Tu(t)
        ? Xo(e, l)
        : ((l = Yi(t, e, l, a)), l !== null && (be(l, t, a), Zo(l, e, a))));
  }
  function Qo(t, e, l) {
    var a = ve();
    gn(t, e, l, a);
  }
  function gn(t, e, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (Tu(t)) Xo(e, n);
    else {
      var u = t.alternate;
      if (
        t.lanes === 0 &&
        (u === null || u.lanes === 0) &&
        ((u = e.lastRenderedReducer), u !== null)
      )
        try {
          var c = e.lastRenderedState,
            s = u(c, l);
          if (((n.hasEagerState = !0), (n.eagerState = s), de(s, c)))
            return (cu(t, e, n, 0), wt === null && iu(), !1);
        } catch {
        } finally {
        }
      if (((l = Yi(t, e, n, a)), l !== null))
        return (be(l, t, a), Zo(l, e, a), !0);
    }
    return !1;
  }
  function Sc(t, e, l, a) {
    if (
      ((a = {
        lane: 2,
        revertLane: Ic(),
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      Tu(t))
    ) {
      if (e) throw Error(f(479));
    } else ((e = Yi(t, l, a, 2)), e !== null && be(e, t, 2));
  }
  function Tu(t) {
    var e = t.alternate;
    return t === st || (e !== null && e === st);
  }
  function Xo(t, e) {
    Aa = bu = !0;
    var l = t.pending;
    (l === null ? (e.next = e) : ((e.next = l.next), (l.next = e)),
      (t.pending = e));
  }
  function Zo(t, e, l) {
    if ((l & 4194048) !== 0) {
      var a = e.lanes;
      ((a &= t.pendingLanes), (l |= a), (e.lanes = l), $s(t, l));
    }
  }
  var zu = {
      readContext: ee,
      use: Su,
      useCallback: Bt,
      useContext: Bt,
      useEffect: Bt,
      useImperativeHandle: Bt,
      useLayoutEffect: Bt,
      useInsertionEffect: Bt,
      useMemo: Bt,
      useReducer: Bt,
      useRef: Bt,
      useState: Bt,
      useDebugValue: Bt,
      useDeferredValue: Bt,
      useTransition: Bt,
      useSyncExternalStore: Bt,
      useId: Bt,
      useHostTransitionStatus: Bt,
      useFormState: Bt,
      useActionState: Bt,
      useOptimistic: Bt,
      useMemoCache: Bt,
      useCacheRefresh: Bt,
    },
    ko = {
      readContext: ee,
      use: Su,
      useCallback: function (t, e) {
        return ((ce().memoizedState = [t, e === void 0 ? null : e]), t);
      },
      useContext: ee,
      useEffect: _o,
      useImperativeHandle: function (t, e, l) {
        ((l = l != null ? l.concat([t]) : null),
          Eu(4194308, 4, Do.bind(null, e, t), l));
      },
      useLayoutEffect: function (t, e) {
        return Eu(4194308, 4, t, e);
      },
      useInsertionEffect: function (t, e) {
        Eu(4, 2, t, e);
      },
      useMemo: function (t, e) {
        var l = ce();
        e = e === void 0 ? null : e;
        var a = t();
        if (Jl) {
          sl(!0);
          try {
            t();
          } finally {
            sl(!1);
          }
        }
        return ((l.memoizedState = [a, e]), a);
      },
      useReducer: function (t, e, l) {
        var a = ce();
        if (l !== void 0) {
          var n = l(e);
          if (Jl) {
            sl(!0);
            try {
              l(e);
            } finally {
              sl(!1);
            }
          }
        } else n = e;
        return (
          (a.memoizedState = a.baseState = n),
          (t = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: t,
            lastRenderedState: n,
          }),
          (a.queue = t),
          (t = t.dispatch = Ph.bind(null, st, t)),
          [a.memoizedState, t]
        );
      },
      useRef: function (t) {
        var e = ce();
        return ((t = { current: t }), (e.memoizedState = t));
      },
      useState: function (t) {
        t = hc(t);
        var e = t.queue,
          l = Qo.bind(null, st, e);
        return ((e.dispatch = l), [t.memoizedState, l]);
      },
      useDebugValue: gc,
      useDeferredValue: function (t, e) {
        var l = ce();
        return vc(l, t, e);
      },
      useTransition: function () {
        var t = hc(!1);
        return (
          (t = Co.bind(null, st, t.queue, !0, !1)),
          (ce().memoizedState = t),
          [!1, t]
        );
      },
      useSyncExternalStore: function (t, e, l) {
        var a = st,
          n = ce();
        if (At) {
          if (l === void 0) throw Error(f(407));
          l = l();
        } else {
          if (((l = e()), wt === null)) throw Error(f(349));
          (pt & 124) !== 0 || oo(a, e, l);
        }
        n.memoizedState = l;
        var u = { value: l, getSnapshot: e };
        return (
          (n.queue = u),
          _o(mo.bind(null, a, u, t), [t]),
          (a.flags |= 2048),
          Ta(9, Au(), ro.bind(null, a, u, l, e), null),
          l
        );
      },
      useId: function () {
        var t = ce(),
          e = wt.identifierPrefix;
        if (At) {
          var l = Le,
            a = Ve;
          ((l = (a & ~(1 << (32 - re(a) - 1))).toString(32) + l),
            (e = "«" + e + "R" + l),
            (l = pu++),
            0 < l && (e += "H" + l.toString(32)),
            (e += "»"));
        } else ((l = Kh++), (e = "«" + e + "r" + l.toString(32) + "»"));
        return (t.memoizedState = e);
      },
      useHostTransitionStatus: pc,
      useFormState: Ao,
      useActionState: Ao,
      useOptimistic: function (t) {
        var e = ce();
        e.memoizedState = e.baseState = t;
        var l = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null,
        };
        return (
          (e.queue = l),
          (e = Sc.bind(null, st, !0, l)),
          (l.dispatch = e),
          [t, e]
        );
      },
      useMemoCache: rc,
      useCacheRefresh: function () {
        return (ce().memoizedState = Ih.bind(null, st));
      },
    },
    Vo = {
      readContext: ee,
      use: Su,
      useCallback: Uo,
      useContext: ee,
      useEffect: No,
      useImperativeHandle: wo,
      useInsertionEffect: Mo,
      useLayoutEffect: Ro,
      useMemo: jo,
      useReducer: xu,
      useRef: Oo,
      useState: function () {
        return xu($e);
      },
      useDebugValue: gc,
      useDeferredValue: function (t, e) {
        var l = Qt();
        return qo(l, Ot.memoizedState, t, e);
      },
      useTransition: function () {
        var t = xu($e)[0],
          e = Qt().memoizedState;
        return [typeof t == "boolean" ? t : hn(t), e];
      },
      useSyncExternalStore: fo,
      useId: Yo,
      useHostTransitionStatus: pc,
      useFormState: Eo,
      useActionState: Eo,
      useOptimistic: function (t, e) {
        var l = Qt();
        return go(l, Ot, t, e);
      },
      useMemoCache: rc,
      useCacheRefresh: Go,
    },
    ty = {
      readContext: ee,
      use: Su,
      useCallback: Uo,
      useContext: ee,
      useEffect: No,
      useImperativeHandle: wo,
      useInsertionEffect: Mo,
      useLayoutEffect: Ro,
      useMemo: jo,
      useReducer: mc,
      useRef: Oo,
      useState: function () {
        return mc($e);
      },
      useDebugValue: gc,
      useDeferredValue: function (t, e) {
        var l = Qt();
        return Ot === null ? vc(l, t, e) : qo(l, Ot.memoizedState, t, e);
      },
      useTransition: function () {
        var t = mc($e)[0],
          e = Qt().memoizedState;
        return [typeof t == "boolean" ? t : hn(t), e];
      },
      useSyncExternalStore: fo,
      useId: Yo,
      useHostTransitionStatus: pc,
      useFormState: zo,
      useActionState: zo,
      useOptimistic: function (t, e) {
        var l = Qt();
        return Ot !== null
          ? go(l, Ot, t, e)
          : ((l.baseState = t), [t, l.queue.dispatch]);
      },
      useMemoCache: rc,
      useCacheRefresh: Go,
    },
    za = null,
    vn = 0;
  function Ou(t) {
    var e = vn;
    return ((vn += 1), za === null && (za = []), eo(za, t, e));
  }
  function bn(t, e) {
    ((e = e.props.ref), (t.ref = e !== void 0 ? e : null));
  }
  function _u(t, e) {
    throw e.$$typeof === C
      ? Error(f(525))
      : ((t = Object.prototype.toString.call(e)),
        Error(
          f(
            31,
            t === "[object Object]"
              ? "object with keys {" + Object.keys(e).join(", ") + "}"
              : t,
          ),
        ));
  }
  function Lo(t) {
    var e = t._init;
    return e(t._payload);
  }
  function Ko(t) {
    function e(v, h) {
      if (t) {
        var b = v.deletions;
        b === null ? ((v.deletions = [h]), (v.flags |= 16)) : b.push(h);
      }
    }
    function l(v, h) {
      if (!t) return null;
      for (; h !== null;) (e(v, h), (h = h.sibling));
      return null;
    }
    function a(v) {
      for (var h = new Map(); v !== null;)
        (v.key !== null ? h.set(v.key, v) : h.set(v.index, v), (v = v.sibling));
      return h;
    }
    function n(v, h) {
      return ((v = ke(v, h)), (v.index = 0), (v.sibling = null), v);
    }
    function u(v, h, b) {
      return (
        (v.index = b),
        t
          ? ((b = v.alternate),
            b !== null
              ? ((b = b.index), b < h ? ((v.flags |= 67108866), h) : b)
              : ((v.flags |= 67108866), h))
          : ((v.flags |= 1048576), h)
      );
    }
    function c(v) {
      return (t && v.alternate === null && (v.flags |= 67108866), v);
    }
    function s(v, h, b, N) {
      return h === null || h.tag !== 6
        ? ((h = Qi(b, v.mode, N)), (h.return = v), h)
        : ((h = n(h, b)), (h.return = v), h);
    }
    function m(v, h, b, N) {
      var k = b.type;
      return k === rt
        ? _(v, h, b.props.children, N, b.key)
        : h !== null &&
            (h.elementType === k ||
              (typeof k == "object" &&
                k !== null &&
                k.$$typeof === q &&
                Lo(k) === h.type))
          ? ((h = n(h, b.props)), bn(h, b), (h.return = v), h)
          : ((h = fu(b.type, b.key, b.props, null, v.mode, N)),
            bn(h, b),
            (h.return = v),
            h);
    }
    function p(v, h, b, N) {
      return h === null ||
        h.tag !== 4 ||
        h.stateNode.containerInfo !== b.containerInfo ||
        h.stateNode.implementation !== b.implementation
        ? ((h = Xi(b, v.mode, N)), (h.return = v), h)
        : ((h = n(h, b.children || [])), (h.return = v), h);
    }
    function _(v, h, b, N, k) {
      return h === null || h.tag !== 7
        ? ((h = Gl(b, v.mode, N, k)), (h.return = v), h)
        : ((h = n(h, b)), (h.return = v), h);
    }
    function M(v, h, b) {
      if (
        (typeof h == "string" && h !== "") ||
        typeof h == "number" ||
        typeof h == "bigint"
      )
        return ((h = Qi("" + h, v.mode, b)), (h.return = v), h);
      if (typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case V:
            return (
              (b = fu(h.type, h.key, h.props, null, v.mode, b)),
              bn(b, h),
              (b.return = v),
              b
            );
          case lt:
            return ((h = Xi(h, v.mode, b)), (h.return = v), h);
          case q:
            var N = h._init;
            return ((h = N(h._payload)), M(v, h, b));
        }
        if (mt(h) || $(h))
          return ((h = Gl(h, v.mode, b, null)), (h.return = v), h);
        if (typeof h.then == "function") return M(v, Ou(h), b);
        if (h.$$typeof === at) return M(v, mu(v, h), b);
        _u(v, h);
      }
      return null;
    }
    function S(v, h, b, N) {
      var k = h !== null ? h.key : null;
      if (
        (typeof b == "string" && b !== "") ||
        typeof b == "number" ||
        typeof b == "bigint"
      )
        return k !== null ? null : s(v, h, "" + b, N);
      if (typeof b == "object" && b !== null) {
        switch (b.$$typeof) {
          case V:
            return b.key === k ? m(v, h, b, N) : null;
          case lt:
            return b.key === k ? p(v, h, b, N) : null;
          case q:
            return ((k = b._init), (b = k(b._payload)), S(v, h, b, N));
        }
        if (mt(b) || $(b)) return k !== null ? null : _(v, h, b, N, null);
        if (typeof b.then == "function") return S(v, h, Ou(b), N);
        if (b.$$typeof === at) return S(v, h, mu(v, b), N);
        _u(v, b);
      }
      return null;
    }
    function x(v, h, b, N, k) {
      if (
        (typeof N == "string" && N !== "") ||
        typeof N == "number" ||
        typeof N == "bigint"
      )
        return ((v = v.get(b) || null), s(h, v, "" + N, k));
      if (typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case V:
            return (
              (v = v.get(N.key === null ? b : N.key) || null),
              m(h, v, N, k)
            );
          case lt:
            return (
              (v = v.get(N.key === null ? b : N.key) || null),
              p(h, v, N, k)
            );
          case q:
            var ot = N._init;
            return ((N = ot(N._payload)), x(v, h, b, N, k));
        }
        if (mt(N) || $(N)) return ((v = v.get(b) || null), _(h, v, N, k, null));
        if (typeof N.then == "function") return x(v, h, b, Ou(N), k);
        if (N.$$typeof === at) return x(v, h, b, mu(h, N), k);
        _u(h, N);
      }
      return null;
    }
    function tt(v, h, b, N) {
      for (
        var k = null, ot = null, K = h, I = (h = 0), Wt = null;
        K !== null && I < b.length;
        I++
      ) {
        K.index > I ? ((Wt = K), (K = null)) : (Wt = K.sibling);
        var St = S(v, K, b[I], N);
        if (St === null) {
          K === null && (K = Wt);
          break;
        }
        (t && K && St.alternate === null && e(v, K),
          (h = u(St, h, I)),
          ot === null ? (k = St) : (ot.sibling = St),
          (ot = St),
          (K = Wt));
      }
      if (I === b.length) return (l(v, K), At && Xl(v, I), k);
      if (K === null) {
        for (; I < b.length; I++)
          ((K = M(v, b[I], N)),
            K !== null &&
              ((h = u(K, h, I)),
              ot === null ? (k = K) : (ot.sibling = K),
              (ot = K)));
        return (At && Xl(v, I), k);
      }
      for (K = a(K); I < b.length; I++)
        ((Wt = x(K, v, I, b[I], N)),
          Wt !== null &&
            (t &&
              Wt.alternate !== null &&
              K.delete(Wt.key === null ? I : Wt.key),
            (h = u(Wt, h, I)),
            ot === null ? (k = Wt) : (ot.sibling = Wt),
            (ot = Wt)));
      return (
        t &&
          K.forEach(function (Dl) {
            return e(v, Dl);
          }),
        At && Xl(v, I),
        k
      );
    }
    function F(v, h, b, N) {
      if (b == null) throw Error(f(151));
      for (
        var k = null, ot = null, K = h, I = (h = 0), Wt = null, St = b.next();
        K !== null && !St.done;
        I++, St = b.next()
      ) {
        K.index > I ? ((Wt = K), (K = null)) : (Wt = K.sibling);
        var Dl = S(v, K, St.value, N);
        if (Dl === null) {
          K === null && (K = Wt);
          break;
        }
        (t && K && Dl.alternate === null && e(v, K),
          (h = u(Dl, h, I)),
          ot === null ? (k = Dl) : (ot.sibling = Dl),
          (ot = Dl),
          (K = Wt));
      }
      if (St.done) return (l(v, K), At && Xl(v, I), k);
      if (K === null) {
        for (; !St.done; I++, St = b.next())
          ((St = M(v, St.value, N)),
            St !== null &&
              ((h = u(St, h, I)),
              ot === null ? (k = St) : (ot.sibling = St),
              (ot = St)));
        return (At && Xl(v, I), k);
      }
      for (K = a(K); !St.done; I++, St = b.next())
        ((St = x(K, v, I, St.value, N)),
          St !== null &&
            (t &&
              St.alternate !== null &&
              K.delete(St.key === null ? I : St.key),
            (h = u(St, h, I)),
            ot === null ? (k = St) : (ot.sibling = St),
            (ot = St)));
      return (
        t &&
          K.forEach(function (eg) {
            return e(v, eg);
          }),
        At && Xl(v, I),
        k
      );
    }
    function Nt(v, h, b, N) {
      if (
        (typeof b == "object" &&
          b !== null &&
          b.type === rt &&
          b.key === null &&
          (b = b.props.children),
        typeof b == "object" && b !== null)
      ) {
        switch (b.$$typeof) {
          case V:
            t: {
              for (var k = b.key; h !== null;) {
                if (h.key === k) {
                  if (((k = b.type), k === rt)) {
                    if (h.tag === 7) {
                      (l(v, h.sibling),
                        (N = n(h, b.props.children)),
                        (N.return = v),
                        (v = N));
                      break t;
                    }
                  } else if (
                    h.elementType === k ||
                    (typeof k == "object" &&
                      k !== null &&
                      k.$$typeof === q &&
                      Lo(k) === h.type)
                  ) {
                    (l(v, h.sibling),
                      (N = n(h, b.props)),
                      bn(N, b),
                      (N.return = v),
                      (v = N));
                    break t;
                  }
                  l(v, h);
                  break;
                } else e(v, h);
                h = h.sibling;
              }
              b.type === rt
                ? ((N = Gl(b.props.children, v.mode, N, b.key)),
                  (N.return = v),
                  (v = N))
                : ((N = fu(b.type, b.key, b.props, null, v.mode, N)),
                  bn(N, b),
                  (N.return = v),
                  (v = N));
            }
            return c(v);
          case lt:
            t: {
              for (k = b.key; h !== null;) {
                if (h.key === k)
                  if (
                    h.tag === 4 &&
                    h.stateNode.containerInfo === b.containerInfo &&
                    h.stateNode.implementation === b.implementation
                  ) {
                    (l(v, h.sibling),
                      (N = n(h, b.children || [])),
                      (N.return = v),
                      (v = N));
                    break t;
                  } else {
                    l(v, h);
                    break;
                  }
                else e(v, h);
                h = h.sibling;
              }
              ((N = Xi(b, v.mode, N)), (N.return = v), (v = N));
            }
            return c(v);
          case q:
            return ((k = b._init), (b = k(b._payload)), Nt(v, h, b, N));
        }
        if (mt(b)) return tt(v, h, b, N);
        if ($(b)) {
          if (((k = $(b)), typeof k != "function")) throw Error(f(150));
          return ((b = k.call(b)), F(v, h, b, N));
        }
        if (typeof b.then == "function") return Nt(v, h, Ou(b), N);
        if (b.$$typeof === at) return Nt(v, h, mu(v, b), N);
        _u(v, b);
      }
      return (typeof b == "string" && b !== "") ||
        typeof b == "number" ||
        typeof b == "bigint"
        ? ((b = "" + b),
          h !== null && h.tag === 6
            ? (l(v, h.sibling), (N = n(h, b)), (N.return = v), (v = N))
            : (l(v, h), (N = Qi(b, v.mode, N)), (N.return = v), (v = N)),
          c(v))
        : l(v, h);
    }
    return function (v, h, b, N) {
      try {
        vn = 0;
        var k = Nt(v, h, b, N);
        return ((za = null), k);
      } catch (K) {
        if (K === sn || K === yu) throw K;
        var ot = me(29, K, null, v.mode);
        return ((ot.lanes = N), (ot.return = v), ot);
      } finally {
      }
    };
  }
  var Oa = Ko(!0),
    Jo = Ko(!1),
    Oe = R(null),
    je = null;
  function gl(t) {
    var e = t.alternate;
    (H(Zt, Zt.current & 1),
      H(Oe, t),
      je === null &&
        (e === null || xa.current !== null || e.memoizedState !== null) &&
        (je = t));
  }
  function $o(t) {
    if (t.tag === 22) {
      if ((H(Zt, Zt.current), H(Oe, t), je === null)) {
        var e = t.alternate;
        e !== null && e.memoizedState !== null && (je = t);
      }
    } else vl();
  }
  function vl() {
    (H(Zt, Zt.current), H(Oe, Oe.current));
  }
  function We(t) {
    (B(Oe), je === t && (je = null), B(Zt));
  }
  var Zt = R(0);
  function Nu(t) {
    for (var e = t; e !== null;) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (
          l !== null &&
          ((l = l.dehydrated), l === null || l.data === "$?" || os(l))
        )
          return e;
      } else if (e.tag === 19 && e.memoizedProps.revealOrder !== void 0) {
        if ((e.flags & 128) !== 0) return e;
      } else if (e.child !== null) {
        ((e.child.return = e), (e = e.child));
        continue;
      }
      if (e === t) break;
      for (; e.sibling === null;) {
        if (e.return === null || e.return === t) return null;
        e = e.return;
      }
      ((e.sibling.return = e.return), (e = e.sibling));
    }
    return null;
  }
  function xc(t, e, l, a) {
    ((e = t.memoizedState),
      (l = l(a, e)),
      (l = l == null ? e : U({}, e, l)),
      (t.memoizedState = l),
      t.lanes === 0 && (t.updateQueue.baseState = l));
  }
  var Ac = {
    enqueueSetState: function (t, e, l) {
      t = t._reactInternals;
      var a = ve(),
        n = ml(a);
      ((n.payload = e),
        l != null && (n.callback = l),
        (e = hl(t, n, a)),
        e !== null && (be(e, t, a), on(e, t, a)));
    },
    enqueueReplaceState: function (t, e, l) {
      t = t._reactInternals;
      var a = ve(),
        n = ml(a);
      ((n.tag = 1),
        (n.payload = e),
        l != null && (n.callback = l),
        (e = hl(t, n, a)),
        e !== null && (be(e, t, a), on(e, t, a)));
    },
    enqueueForceUpdate: function (t, e) {
      t = t._reactInternals;
      var l = ve(),
        a = ml(l);
      ((a.tag = 2),
        e != null && (a.callback = e),
        (e = hl(t, a, l)),
        e !== null && (be(e, t, l), on(e, t, l)));
    },
  };
  function Wo(t, e, l, a, n, u, c) {
    return (
      (t = t.stateNode),
      typeof t.shouldComponentUpdate == "function"
        ? t.shouldComponentUpdate(a, u, c)
        : e.prototype && e.prototype.isPureReactComponent
          ? !Pa(l, a) || !Pa(n, u)
          : !0
    );
  }
  function Fo(t, e, l, a) {
    ((t = e.state),
      typeof e.componentWillReceiveProps == "function" &&
        e.componentWillReceiveProps(l, a),
      typeof e.UNSAFE_componentWillReceiveProps == "function" &&
        e.UNSAFE_componentWillReceiveProps(l, a),
      e.state !== t && Ac.enqueueReplaceState(e, e.state, null));
  }
  function $l(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var a in e) a !== "ref" && (l[a] = e[a]);
    }
    if ((t = t.defaultProps)) {
      l === e && (l = U({}, l));
      for (var n in t) l[n] === void 0 && (l[n] = t[n]);
    }
    return l;
  }
  var Mu =
    typeof reportError == "function"
      ? reportError
      : function (t) {
          if (
            typeof window == "object" &&
            typeof window.ErrorEvent == "function"
          ) {
            var e = new window.ErrorEvent("error", {
              bubbles: !0,
              cancelable: !0,
              message:
                typeof t == "object" &&
                t !== null &&
                typeof t.message == "string"
                  ? String(t.message)
                  : String(t),
              error: t,
            });
            if (!window.dispatchEvent(e)) return;
          } else if (
            typeof process == "object" &&
            typeof process.emit == "function"
          ) {
            process.emit("uncaughtException", t);
            return;
          }
          console.error(t);
        };
  function Io(t) {
    Mu(t);
  }
  function Po(t) {
    console.error(t);
  }
  function tr(t) {
    Mu(t);
  }
  function Ru(t, e) {
    try {
      var l = t.onUncaughtError;
      l(e.value, { componentStack: e.stack });
    } catch (a) {
      setTimeout(function () {
        throw a;
      });
    }
  }
  function er(t, e, l) {
    try {
      var a = t.onCaughtError;
      a(l.value, {
        componentStack: l.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null,
      });
    } catch (n) {
      setTimeout(function () {
        throw n;
      });
    }
  }
  function Ec(t, e, l) {
    return (
      (l = ml(l)),
      (l.tag = 3),
      (l.payload = { element: null }),
      (l.callback = function () {
        Ru(t, e);
      }),
      l
    );
  }
  function lr(t) {
    return ((t = ml(t)), (t.tag = 3), t);
  }
  function ar(t, e, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var u = a.value;
      ((t.payload = function () {
        return n(u);
      }),
        (t.callback = function () {
          er(e, l, a);
        }));
    }
    var c = l.stateNode;
    c !== null &&
      typeof c.componentDidCatch == "function" &&
      (t.callback = function () {
        (er(e, l, a),
          typeof n != "function" &&
            (El === null ? (El = new Set([this])) : El.add(this)));
        var s = a.stack;
        this.componentDidCatch(a.value, {
          componentStack: s !== null ? s : "",
        });
      });
  }
  function ey(t, e, l, a, n) {
    if (
      ((l.flags |= 32768),
      a !== null && typeof a == "object" && typeof a.then == "function")
    ) {
      if (
        ((e = l.alternate),
        e !== null && nn(e, l, n, !0),
        (l = Oe.current),
        l !== null)
      ) {
        switch (l.tag) {
          case 13:
            return (
              je === null ? Kc() : l.alternate === null && Ht === 0 && (Ht = 3),
              (l.flags &= -257),
              (l.flags |= 65536),
              (l.lanes = n),
              a === Ii
                ? (l.flags |= 16384)
                : ((e = l.updateQueue),
                  e === null ? (l.updateQueue = new Set([a])) : e.add(a),
                  $c(t, a, n)),
              !1
            );
          case 22:
            return (
              (l.flags |= 65536),
              a === Ii
                ? (l.flags |= 16384)
                : ((e = l.updateQueue),
                  e === null
                    ? ((e = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([a]),
                      }),
                      (l.updateQueue = e))
                    : ((l = e.retryQueue),
                      l === null ? (e.retryQueue = new Set([a])) : l.add(a)),
                  $c(t, a, n)),
              !1
            );
        }
        throw Error(f(435, l.tag));
      }
      return ($c(t, a, n), Kc(), !1);
    }
    if (At)
      return (
        (e = Oe.current),
        e !== null
          ? ((e.flags & 65536) === 0 && (e.flags |= 256),
            (e.flags |= 65536),
            (e.lanes = n),
            a !== Vi && ((t = Error(f(422), { cause: a })), an(Ae(t, l))))
          : (a !== Vi && ((e = Error(f(423), { cause: a })), an(Ae(e, l))),
            (t = t.current.alternate),
            (t.flags |= 65536),
            (n &= -n),
            (t.lanes |= n),
            (a = Ae(a, l)),
            (n = Ec(t.stateNode, a, n)),
            ec(t, n),
            Ht !== 4 && (Ht = 2)),
        !1
      );
    var u = Error(f(520), { cause: a });
    if (
      ((u = Ae(u, l)),
      zn === null ? (zn = [u]) : zn.push(u),
      Ht !== 4 && (Ht = 2),
      e === null)
    )
      return !0;
    ((a = Ae(a, l)), (l = e));
    do {
      switch (l.tag) {
        case 3:
          return (
            (l.flags |= 65536),
            (t = n & -n),
            (l.lanes |= t),
            (t = Ec(l.stateNode, a, t)),
            ec(l, t),
            !1
          );
        case 1:
          if (
            ((e = l.type),
            (u = l.stateNode),
            (l.flags & 128) === 0 &&
              (typeof e.getDerivedStateFromError == "function" ||
                (u !== null &&
                  typeof u.componentDidCatch == "function" &&
                  (El === null || !El.has(u)))))
          )
            return (
              (l.flags |= 65536),
              (n &= -n),
              (l.lanes |= n),
              (n = lr(n)),
              ar(n, t, l, a),
              ec(l, n),
              !1
            );
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var nr = Error(f(461)),
    Jt = !1;
  function Ft(t, e, l, a) {
    e.child = t === null ? Jo(e, null, l, a) : Oa(e, t.child, l, a);
  }
  function ur(t, e, l, a, n) {
    l = l.render;
    var u = e.ref;
    if ("ref" in a) {
      var c = {};
      for (var s in a) s !== "ref" && (c[s] = a[s]);
    } else c = a;
    return (
      Ll(e),
      (a = ic(t, e, l, c, u, n)),
      (s = cc()),
      t !== null && !Jt
        ? (sc(t, e, n), Fe(t, e, n))
        : (At && s && Zi(e), (e.flags |= 1), Ft(t, e, a, n), e.child)
    );
  }
  function ir(t, e, l, a, n) {
    if (t === null) {
      var u = l.type;
      return typeof u == "function" &&
        !Gi(u) &&
        u.defaultProps === void 0 &&
        l.compare === null
        ? ((e.tag = 15), (e.type = u), cr(t, e, u, a, n))
        : ((t = fu(l.type, null, a, e, e.mode, n)),
          (t.ref = e.ref),
          (t.return = e),
          (e.child = t));
    }
    if (((u = t.child), !Dc(t, n))) {
      var c = u.memoizedProps;
      if (
        ((l = l.compare), (l = l !== null ? l : Pa), l(c, a) && t.ref === e.ref)
      )
        return Fe(t, e, n);
    }
    return (
      (e.flags |= 1),
      (t = ke(u, a)),
      (t.ref = e.ref),
      (t.return = e),
      (e.child = t)
    );
  }
  function cr(t, e, l, a, n) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (Pa(u, a) && t.ref === e.ref)
        if (((Jt = !1), (e.pendingProps = a = u), Dc(t, n)))
          (t.flags & 131072) !== 0 && (Jt = !0);
        else return ((e.lanes = t.lanes), Fe(t, e, n));
    }
    return Tc(t, e, l, a, n);
  }
  function sr(t, e, l) {
    var a = e.pendingProps,
      n = a.children,
      u = t !== null ? t.memoizedState : null;
    if (a.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (((a = u !== null ? u.baseLanes | l : l), t !== null)) {
          for (n = e.child = t.child, u = 0; n !== null;)
            ((u = u | n.lanes | n.childLanes), (n = n.sibling));
          e.childLanes = u & ~a;
        } else ((e.childLanes = 0), (e.child = null));
        return fr(t, e, a, l);
      }
      if ((l & 536870912) !== 0)
        ((e.memoizedState = { baseLanes: 0, cachePool: null }),
          t !== null && hu(e, u !== null ? u.cachePool : null),
          u !== null ? io(e, u) : ac(),
          $o(e));
      else
        return (
          (e.lanes = e.childLanes = 536870912),
          fr(t, e, u !== null ? u.baseLanes | l : l, l)
        );
    } else
      u !== null
        ? (hu(e, u.cachePool), io(e, u), vl(), (e.memoizedState = null))
        : (t !== null && hu(e, null), ac(), vl());
    return (Ft(t, e, n, l), e.child);
  }
  function fr(t, e, l, a) {
    var n = Fi();
    return (
      (n = n === null ? null : { parent: Xt._currentValue, pool: n }),
      (e.memoizedState = { baseLanes: l, cachePool: n }),
      t !== null && hu(e, null),
      ac(),
      $o(e),
      t !== null && nn(t, e, a, !0),
      null
    );
  }
  function Du(t, e) {
    var l = e.ref;
    if (l === null) t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object") throw Error(f(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function Tc(t, e, l, a, n) {
    return (
      Ll(e),
      (l = ic(t, e, l, a, void 0, n)),
      (a = cc()),
      t !== null && !Jt
        ? (sc(t, e, n), Fe(t, e, n))
        : (At && a && Zi(e), (e.flags |= 1), Ft(t, e, l, n), e.child)
    );
  }
  function or(t, e, l, a, n, u) {
    return (
      Ll(e),
      (e.updateQueue = null),
      (l = so(e, a, l, n)),
      co(t),
      (a = cc()),
      t !== null && !Jt
        ? (sc(t, e, u), Fe(t, e, u))
        : (At && a && Zi(e), (e.flags |= 1), Ft(t, e, l, u), e.child)
    );
  }
  function rr(t, e, l, a, n) {
    if ((Ll(e), e.stateNode === null)) {
      var u = ga,
        c = l.contextType;
      (typeof c == "object" && c !== null && (u = ee(c)),
        (u = new l(a, u)),
        (e.memoizedState =
          u.state !== null && u.state !== void 0 ? u.state : null),
        (u.updater = Ac),
        (e.stateNode = u),
        (u._reactInternals = e),
        (u = e.stateNode),
        (u.props = a),
        (u.state = e.memoizedState),
        (u.refs = {}),
        Pi(e),
        (c = l.contextType),
        (u.context = typeof c == "object" && c !== null ? ee(c) : ga),
        (u.state = e.memoizedState),
        (c = l.getDerivedStateFromProps),
        typeof c == "function" && (xc(e, l, c, a), (u.state = e.memoizedState)),
        typeof l.getDerivedStateFromProps == "function" ||
          typeof u.getSnapshotBeforeUpdate == "function" ||
          (typeof u.UNSAFE_componentWillMount != "function" &&
            typeof u.componentWillMount != "function") ||
          ((c = u.state),
          typeof u.componentWillMount == "function" && u.componentWillMount(),
          typeof u.UNSAFE_componentWillMount == "function" &&
            u.UNSAFE_componentWillMount(),
          c !== u.state && Ac.enqueueReplaceState(u, u.state, null),
          dn(e, a, u, n),
          rn(),
          (u.state = e.memoizedState)),
        typeof u.componentDidMount == "function" && (e.flags |= 4194308),
        (a = !0));
    } else if (t === null) {
      u = e.stateNode;
      var s = e.memoizedProps,
        m = $l(l, s);
      u.props = m;
      var p = u.context,
        _ = l.contextType;
      ((c = ga), typeof _ == "object" && _ !== null && (c = ee(_)));
      var M = l.getDerivedStateFromProps;
      ((_ =
        typeof M == "function" ||
        typeof u.getSnapshotBeforeUpdate == "function"),
        (s = e.pendingProps !== s),
        _ ||
          (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
            typeof u.componentWillReceiveProps != "function") ||
          ((s || p !== c) && Fo(e, u, a, c)),
        (dl = !1));
      var S = e.memoizedState;
      ((u.state = S),
        dn(e, a, u, n),
        rn(),
        (p = e.memoizedState),
        s || S !== p || dl
          ? (typeof M == "function" && (xc(e, l, M, a), (p = e.memoizedState)),
            (m = dl || Wo(e, l, m, a, S, p, c))
              ? (_ ||
                  (typeof u.UNSAFE_componentWillMount != "function" &&
                    typeof u.componentWillMount != "function") ||
                  (typeof u.componentWillMount == "function" &&
                    u.componentWillMount(),
                  typeof u.UNSAFE_componentWillMount == "function" &&
                    u.UNSAFE_componentWillMount()),
                typeof u.componentDidMount == "function" &&
                  (e.flags |= 4194308))
              : (typeof u.componentDidMount == "function" &&
                  (e.flags |= 4194308),
                (e.memoizedProps = a),
                (e.memoizedState = p)),
            (u.props = a),
            (u.state = p),
            (u.context = c),
            (a = m))
          : (typeof u.componentDidMount == "function" && (e.flags |= 4194308),
            (a = !1)));
    } else {
      ((u = e.stateNode),
        tc(t, e),
        (c = e.memoizedProps),
        (_ = $l(l, c)),
        (u.props = _),
        (M = e.pendingProps),
        (S = u.context),
        (p = l.contextType),
        (m = ga),
        typeof p == "object" && p !== null && (m = ee(p)),
        (s = l.getDerivedStateFromProps),
        (p =
          typeof s == "function" ||
          typeof u.getSnapshotBeforeUpdate == "function") ||
          (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
            typeof u.componentWillReceiveProps != "function") ||
          ((c !== M || S !== m) && Fo(e, u, a, m)),
        (dl = !1),
        (S = e.memoizedState),
        (u.state = S),
        dn(e, a, u, n),
        rn());
      var x = e.memoizedState;
      c !== M ||
      S !== x ||
      dl ||
      (t !== null && t.dependencies !== null && du(t.dependencies))
        ? (typeof s == "function" && (xc(e, l, s, a), (x = e.memoizedState)),
          (_ =
            dl ||
            Wo(e, l, _, a, S, x, m) ||
            (t !== null && t.dependencies !== null && du(t.dependencies)))
            ? (p ||
                (typeof u.UNSAFE_componentWillUpdate != "function" &&
                  typeof u.componentWillUpdate != "function") ||
                (typeof u.componentWillUpdate == "function" &&
                  u.componentWillUpdate(a, x, m),
                typeof u.UNSAFE_componentWillUpdate == "function" &&
                  u.UNSAFE_componentWillUpdate(a, x, m)),
              typeof u.componentDidUpdate == "function" && (e.flags |= 4),
              typeof u.getSnapshotBeforeUpdate == "function" &&
                (e.flags |= 1024))
            : (typeof u.componentDidUpdate != "function" ||
                (c === t.memoizedProps && S === t.memoizedState) ||
                (e.flags |= 4),
              typeof u.getSnapshotBeforeUpdate != "function" ||
                (c === t.memoizedProps && S === t.memoizedState) ||
                (e.flags |= 1024),
              (e.memoizedProps = a),
              (e.memoizedState = x)),
          (u.props = a),
          (u.state = x),
          (u.context = m),
          (a = _))
        : (typeof u.componentDidUpdate != "function" ||
            (c === t.memoizedProps && S === t.memoizedState) ||
            (e.flags |= 4),
          typeof u.getSnapshotBeforeUpdate != "function" ||
            (c === t.memoizedProps && S === t.memoizedState) ||
            (e.flags |= 1024),
          (a = !1));
    }
    return (
      (u = a),
      Du(t, e),
      (a = (e.flags & 128) !== 0),
      u || a
        ? ((u = e.stateNode),
          (l =
            a && typeof l.getDerivedStateFromError != "function"
              ? null
              : u.render()),
          (e.flags |= 1),
          t !== null && a
            ? ((e.child = Oa(e, t.child, null, n)),
              (e.child = Oa(e, null, l, n)))
            : Ft(t, e, l, n),
          (e.memoizedState = u.state),
          (t = e.child))
        : (t = Fe(t, e, n)),
      t
    );
  }
  function dr(t, e, l, a) {
    return (ln(), (e.flags |= 256), Ft(t, e, l, a), e.child);
  }
  var zc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function Oc(t) {
    return { baseLanes: t, cachePool: If() };
  }
  function _c(t, e, l) {
    return ((t = t !== null ? t.childLanes & ~l : 0), e && (t |= _e), t);
  }
  function mr(t, e, l) {
    var a = e.pendingProps,
      n = !1,
      u = (e.flags & 128) !== 0,
      c;
    if (
      ((c = u) ||
        (c =
          t !== null && t.memoizedState === null ? !1 : (Zt.current & 2) !== 0),
      c && ((n = !0), (e.flags &= -129)),
      (c = (e.flags & 32) !== 0),
      (e.flags &= -33),
      t === null)
    ) {
      if (At) {
        if ((n ? gl(e) : vl(), At)) {
          var s = Ct,
            m;
          if ((m = s)) {
            t: {
              for (m = s, s = Ue; m.nodeType !== 8;) {
                if (!s) {
                  s = null;
                  break t;
                }
                if (((m = De(m.nextSibling)), m === null)) {
                  s = null;
                  break t;
                }
              }
              s = m;
            }
            s !== null
              ? ((e.memoizedState = {
                  dehydrated: s,
                  treeContext: Ql !== null ? { id: Ve, overflow: Le } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (m = me(18, null, null, 0)),
                (m.stateNode = s),
                (m.return = e),
                (e.child = m),
                (ne = e),
                (Ct = null),
                (m = !0))
              : (m = !1);
          }
          m || kl(e);
        }
        if (
          ((s = e.memoizedState),
          s !== null && ((s = s.dehydrated), s !== null))
        )
          return (os(s) ? (e.lanes = 32) : (e.lanes = 536870912), null);
        We(e);
      }
      return (
        (s = a.children),
        (a = a.fallback),
        n
          ? (vl(),
            (n = e.mode),
            (s = wu({ mode: "hidden", children: s }, n)),
            (a = Gl(a, n, l, null)),
            (s.return = e),
            (a.return = e),
            (s.sibling = a),
            (e.child = s),
            (n = e.child),
            (n.memoizedState = Oc(l)),
            (n.childLanes = _c(t, c, l)),
            (e.memoizedState = zc),
            a)
          : (gl(e), Nc(e, s))
      );
    }
    if (
      ((m = t.memoizedState), m !== null && ((s = m.dehydrated), s !== null))
    ) {
      if (u)
        e.flags & 256
          ? (gl(e), (e.flags &= -257), (e = Mc(t, e, l)))
          : e.memoizedState !== null
            ? (vl(), (e.child = t.child), (e.flags |= 128), (e = null))
            : (vl(),
              (n = a.fallback),
              (s = e.mode),
              (a = wu({ mode: "visible", children: a.children }, s)),
              (n = Gl(n, s, l, null)),
              (n.flags |= 2),
              (a.return = e),
              (n.return = e),
              (a.sibling = n),
              (e.child = a),
              Oa(e, t.child, null, l),
              (a = e.child),
              (a.memoizedState = Oc(l)),
              (a.childLanes = _c(t, c, l)),
              (e.memoizedState = zc),
              (e = n));
      else if ((gl(e), os(s))) {
        if (((c = s.nextSibling && s.nextSibling.dataset), c)) var p = c.dgst;
        ((c = p),
          (a = Error(f(419))),
          (a.stack = ""),
          (a.digest = c),
          an({ value: a, source: null, stack: null }),
          (e = Mc(t, e, l)));
      } else if (
        (Jt || nn(t, e, l, !1), (c = (l & t.childLanes) !== 0), Jt || c)
      ) {
        if (
          ((c = wt),
          c !== null &&
            ((a = l & -l),
            (a = (a & 42) !== 0 ? 1 : ri(a)),
            (a = (a & (c.suspendedLanes | l)) !== 0 ? 0 : a),
            a !== 0 && a !== m.retryLane))
        )
          throw ((m.retryLane = a), ya(t, a), be(c, t, a), nr);
        (s.data === "$?" || Kc(), (e = Mc(t, e, l)));
      } else
        s.data === "$?"
          ? ((e.flags |= 192), (e.child = t.child), (e = null))
          : ((t = m.treeContext),
            (Ct = De(s.nextSibling)),
            (ne = e),
            (At = !0),
            (Zl = null),
            (Ue = !1),
            t !== null &&
              ((Te[ze++] = Ve),
              (Te[ze++] = Le),
              (Te[ze++] = Ql),
              (Ve = t.id),
              (Le = t.overflow),
              (Ql = e)),
            (e = Nc(e, a.children)),
            (e.flags |= 4096));
      return e;
    }
    return n
      ? (vl(),
        (n = a.fallback),
        (s = e.mode),
        (m = t.child),
        (p = m.sibling),
        (a = ke(m, { mode: "hidden", children: a.children })),
        (a.subtreeFlags = m.subtreeFlags & 65011712),
        p !== null ? (n = ke(p, n)) : ((n = Gl(n, s, l, null)), (n.flags |= 2)),
        (n.return = e),
        (a.return = e),
        (a.sibling = n),
        (e.child = a),
        (a = n),
        (n = e.child),
        (s = t.child.memoizedState),
        s === null
          ? (s = Oc(l))
          : ((m = s.cachePool),
            m !== null
              ? ((p = Xt._currentValue),
                (m = m.parent !== p ? { parent: p, pool: p } : m))
              : (m = If()),
            (s = { baseLanes: s.baseLanes | l, cachePool: m })),
        (n.memoizedState = s),
        (n.childLanes = _c(t, c, l)),
        (e.memoizedState = zc),
        a)
      : (gl(e),
        (l = t.child),
        (t = l.sibling),
        (l = ke(l, { mode: "visible", children: a.children })),
        (l.return = e),
        (l.sibling = null),
        t !== null &&
          ((c = e.deletions),
          c === null ? ((e.deletions = [t]), (e.flags |= 16)) : c.push(t)),
        (e.child = l),
        (e.memoizedState = null),
        l);
  }
  function Nc(t, e) {
    return (
      (e = wu({ mode: "visible", children: e }, t.mode)),
      (e.return = t),
      (t.child = e)
    );
  }
  function wu(t, e) {
    return (
      (t = me(22, t, null, e)),
      (t.lanes = 0),
      (t.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null,
      }),
      t
    );
  }
  function Mc(t, e, l) {
    return (
      Oa(e, t.child, null, l),
      (t = Nc(e, e.pendingProps.children)),
      (t.flags |= 2),
      (e.memoizedState = null),
      t
    );
  }
  function hr(t, e, l) {
    t.lanes |= e;
    var a = t.alternate;
    (a !== null && (a.lanes |= e), Ki(t.return, e, l));
  }
  function Rc(t, e, l, a, n) {
    var u = t.memoizedState;
    u === null
      ? (t.memoizedState = {
          isBackwards: e,
          rendering: null,
          renderingStartTime: 0,
          last: a,
          tail: l,
          tailMode: n,
        })
      : ((u.isBackwards = e),
        (u.rendering = null),
        (u.renderingStartTime = 0),
        (u.last = a),
        (u.tail = l),
        (u.tailMode = n));
  }
  function yr(t, e, l) {
    var a = e.pendingProps,
      n = a.revealOrder,
      u = a.tail;
    if ((Ft(t, e, a.children, l), (a = Zt.current), (a & 2) !== 0))
      ((a = (a & 1) | 2), (e.flags |= 128));
    else {
      if (t !== null && (t.flags & 128) !== 0)
        t: for (t = e.child; t !== null;) {
          if (t.tag === 13) t.memoizedState !== null && hr(t, l, e);
          else if (t.tag === 19) hr(t, l, e);
          else if (t.child !== null) {
            ((t.child.return = t), (t = t.child));
            continue;
          }
          if (t === e) break t;
          for (; t.sibling === null;) {
            if (t.return === null || t.return === e) break t;
            t = t.return;
          }
          ((t.sibling.return = t.return), (t = t.sibling));
        }
      a &= 1;
    }
    switch ((H(Zt, a), n)) {
      case "forwards":
        for (l = e.child, n = null; l !== null;)
          ((t = l.alternate),
            t !== null && Nu(t) === null && (n = l),
            (l = l.sibling));
        ((l = n),
          l === null
            ? ((n = e.child), (e.child = null))
            : ((n = l.sibling), (l.sibling = null)),
          Rc(e, !1, n, l, u));
        break;
      case "backwards":
        for (l = null, n = e.child, e.child = null; n !== null;) {
          if (((t = n.alternate), t !== null && Nu(t) === null)) {
            e.child = n;
            break;
          }
          ((t = n.sibling), (n.sibling = l), (l = n), (n = t));
        }
        Rc(e, !0, l, null, u);
        break;
      case "together":
        Rc(e, !1, null, null, void 0);
        break;
      default:
        e.memoizedState = null;
    }
    return e.child;
  }
  function Fe(t, e, l) {
    if (
      (t !== null && (e.dependencies = t.dependencies),
      (Al |= e.lanes),
      (l & e.childLanes) === 0)
    )
      if (t !== null) {
        if ((nn(t, e, l, !1), (l & e.childLanes) === 0)) return null;
      } else return null;
    if (t !== null && e.child !== t.child) throw Error(f(153));
    if (e.child !== null) {
      for (
        t = e.child, l = ke(t, t.pendingProps), e.child = l, l.return = e;
        t.sibling !== null;
      )
        ((t = t.sibling),
          (l = l.sibling = ke(t, t.pendingProps)),
          (l.return = e));
      l.sibling = null;
    }
    return e.child;
  }
  function Dc(t, e) {
    return (t.lanes & e) !== 0
      ? !0
      : ((t = t.dependencies), !!(t !== null && du(t)));
  }
  function ly(t, e, l) {
    switch (e.tag) {
      case 3:
        (Mt(e, e.stateNode.containerInfo),
          rl(e, Xt, t.memoizedState.cache),
          ln());
        break;
      case 27:
      case 5:
        ta(e);
        break;
      case 4:
        Mt(e, e.stateNode.containerInfo);
        break;
      case 10:
        rl(e, e.type, e.memoizedProps.value);
        break;
      case 13:
        var a = e.memoizedState;
        if (a !== null)
          return a.dehydrated !== null
            ? (gl(e), (e.flags |= 128), null)
            : (l & e.child.childLanes) !== 0
              ? mr(t, e, l)
              : (gl(e), (t = Fe(t, e, l)), t !== null ? t.sibling : null);
        gl(e);
        break;
      case 19:
        var n = (t.flags & 128) !== 0;
        if (
          ((a = (l & e.childLanes) !== 0),
          a || (nn(t, e, l, !1), (a = (l & e.childLanes) !== 0)),
          n)
        ) {
          if (a) return yr(t, e, l);
          e.flags |= 128;
        }
        if (
          ((n = e.memoizedState),
          n !== null &&
            ((n.rendering = null), (n.tail = null), (n.lastEffect = null)),
          H(Zt, Zt.current),
          a)
        )
          break;
        return null;
      case 22:
      case 23:
        return ((e.lanes = 0), sr(t, e, l));
      case 24:
        rl(e, Xt, t.memoizedState.cache);
    }
    return Fe(t, e, l);
  }
  function gr(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps) Jt = !0;
      else {
        if (!Dc(t, l) && (e.flags & 128) === 0) return ((Jt = !1), ly(t, e, l));
        Jt = (t.flags & 131072) !== 0;
      }
    else ((Jt = !1), At && (e.flags & 1048576) !== 0 && Vf(e, ru, e.index));
    switch (((e.lanes = 0), e.tag)) {
      case 16:
        t: {
          t = e.pendingProps;
          var a = e.elementType,
            n = a._init;
          if (((a = n(a._payload)), (e.type = a), typeof a == "function"))
            Gi(a)
              ? ((t = $l(a, t)), (e.tag = 1), (e = rr(null, e, a, t, l)))
              : ((e.tag = 0), (e = Tc(null, e, a, t, l)));
          else {
            if (a != null) {
              if (((n = a.$$typeof), n === bt)) {
                ((e.tag = 11), (e = ur(null, e, a, t, l)));
                break t;
              } else if (n === Et) {
                ((e.tag = 14), (e = ir(null, e, a, t, l)));
                break t;
              }
            }
            throw ((e = W(a) || a), Error(f(306, e, "")));
          }
        }
        return e;
      case 0:
        return Tc(t, e, e.type, e.pendingProps, l);
      case 1:
        return ((a = e.type), (n = $l(a, e.pendingProps)), rr(t, e, a, n, l));
      case 3:
        t: {
          if ((Mt(e, e.stateNode.containerInfo), t === null))
            throw Error(f(387));
          a = e.pendingProps;
          var u = e.memoizedState;
          ((n = u.element), tc(t, e), dn(e, a, null, l));
          var c = e.memoizedState;
          if (
            ((a = c.cache),
            rl(e, Xt, a),
            a !== u.cache && Ji(e, [Xt], l, !0),
            rn(),
            (a = c.element),
            u.isDehydrated)
          )
            if (
              ((u = { element: a, isDehydrated: !1, cache: c.cache }),
              (e.updateQueue.baseState = u),
              (e.memoizedState = u),
              e.flags & 256)
            ) {
              e = dr(t, e, a, l);
              break t;
            } else if (a !== n) {
              ((n = Ae(Error(f(424)), e)), an(n), (e = dr(t, e, a, l)));
              break t;
            } else {
              switch (((t = e.stateNode.containerInfo), t.nodeType)) {
                case 9:
                  t = t.body;
                  break;
                default:
                  t = t.nodeName === "HTML" ? t.ownerDocument.body : t;
              }
              for (
                Ct = De(t.firstChild),
                  ne = e,
                  At = !0,
                  Zl = null,
                  Ue = !0,
                  l = Jo(e, null, a, l),
                  e.child = l;
                l;
              )
                ((l.flags = (l.flags & -3) | 4096), (l = l.sibling));
            }
          else {
            if ((ln(), a === n)) {
              e = Fe(t, e, l);
              break t;
            }
            Ft(t, e, a, l);
          }
          e = e.child;
        }
        return e;
      case 26:
        return (
          Du(t, e),
          t === null
            ? (l = Sd(e.type, null, e.pendingProps, null))
              ? (e.memoizedState = l)
              : At ||
                ((l = e.type),
                (t = e.pendingProps),
                (a = Lu(L.current).createElement(l)),
                (a[te] = e),
                (a[ue] = t),
                Pt(a, l, t),
                Kt(a),
                (e.stateNode = a))
            : (e.memoizedState = Sd(
                e.type,
                t.memoizedProps,
                e.pendingProps,
                t.memoizedState,
              )),
          null
        );
      case 27:
        return (
          ta(e),
          t === null &&
            At &&
            ((a = e.stateNode = vd(e.type, e.pendingProps, L.current)),
            (ne = e),
            (Ue = !0),
            (n = Ct),
            Ol(e.type) ? ((rs = n), (Ct = De(a.firstChild))) : (Ct = n)),
          Ft(t, e, e.pendingProps.children, l),
          Du(t, e),
          t === null && (e.flags |= 4194304),
          e.child
        );
      case 5:
        return (
          t === null &&
            At &&
            ((n = a = Ct) &&
              ((a = Ry(a, e.type, e.pendingProps, Ue)),
              a !== null
                ? ((e.stateNode = a),
                  (ne = e),
                  (Ct = De(a.firstChild)),
                  (Ue = !1),
                  (n = !0))
                : (n = !1)),
            n || kl(e)),
          ta(e),
          (n = e.type),
          (u = e.pendingProps),
          (c = t !== null ? t.memoizedProps : null),
          (a = u.children),
          cs(n, u) ? (a = null) : c !== null && cs(n, c) && (e.flags |= 32),
          e.memoizedState !== null &&
            ((n = ic(t, e, Jh, null, null, l)), (jn._currentValue = n)),
          Du(t, e),
          Ft(t, e, a, l),
          e.child
        );
      case 6:
        return (
          t === null &&
            At &&
            ((t = l = Ct) &&
              ((l = Dy(l, e.pendingProps, Ue)),
              l !== null
                ? ((e.stateNode = l), (ne = e), (Ct = null), (t = !0))
                : (t = !1)),
            t || kl(e)),
          null
        );
      case 13:
        return mr(t, e, l);
      case 4:
        return (
          Mt(e, e.stateNode.containerInfo),
          (a = e.pendingProps),
          t === null ? (e.child = Oa(e, null, a, l)) : Ft(t, e, a, l),
          e.child
        );
      case 11:
        return ur(t, e, e.type, e.pendingProps, l);
      case 7:
        return (Ft(t, e, e.pendingProps, l), e.child);
      case 8:
        return (Ft(t, e, e.pendingProps.children, l), e.child);
      case 12:
        return (Ft(t, e, e.pendingProps.children, l), e.child);
      case 10:
        return (
          (a = e.pendingProps),
          rl(e, e.type, a.value),
          Ft(t, e, a.children, l),
          e.child
        );
      case 9:
        return (
          (n = e.type._context),
          (a = e.pendingProps.children),
          Ll(e),
          (n = ee(n)),
          (a = a(n)),
          (e.flags |= 1),
          Ft(t, e, a, l),
          e.child
        );
      case 14:
        return ir(t, e, e.type, e.pendingProps, l);
      case 15:
        return cr(t, e, e.type, e.pendingProps, l);
      case 19:
        return yr(t, e, l);
      case 31:
        return (
          (a = e.pendingProps),
          (l = e.mode),
          (a = { mode: a.mode, children: a.children }),
          t === null
            ? ((l = wu(a, l)),
              (l.ref = e.ref),
              (e.child = l),
              (l.return = e),
              (e = l))
            : ((l = ke(t.child, a)),
              (l.ref = e.ref),
              (e.child = l),
              (l.return = e),
              (e = l)),
          e
        );
      case 22:
        return sr(t, e, l);
      case 24:
        return (
          Ll(e),
          (a = ee(Xt)),
          t === null
            ? ((n = Fi()),
              n === null &&
                ((n = wt),
                (u = $i()),
                (n.pooledCache = u),
                u.refCount++,
                u !== null && (n.pooledCacheLanes |= l),
                (n = u)),
              (e.memoizedState = { parent: a, cache: n }),
              Pi(e),
              rl(e, Xt, n))
            : ((t.lanes & l) !== 0 && (tc(t, e), dn(e, null, null, l), rn()),
              (n = t.memoizedState),
              (u = e.memoizedState),
              n.parent !== a
                ? ((n = { parent: a, cache: a }),
                  (e.memoizedState = n),
                  e.lanes === 0 &&
                    (e.memoizedState = e.updateQueue.baseState = n),
                  rl(e, Xt, a))
                : ((a = u.cache),
                  rl(e, Xt, a),
                  a !== n.cache && Ji(e, [Xt], l, !0))),
          Ft(t, e, e.pendingProps.children, l),
          e.child
        );
      case 29:
        throw e.pendingProps;
    }
    throw Error(f(156, e.tag));
  }
  function Ie(t) {
    t.flags |= 4;
  }
  function vr(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (((t.flags |= 16777216), !zd(e))) {
      if (
        ((e = Oe.current),
        e !== null &&
          ((pt & 4194048) === pt
            ? je !== null
            : ((pt & 62914560) !== pt && (pt & 536870912) === 0) || e !== je))
      )
        throw ((fn = Ii), Pf);
      t.flags |= 8192;
    }
  }
  function Uu(t, e) {
    (e !== null && (t.flags |= 4),
      t.flags & 16384 &&
        ((e = t.tag !== 22 ? Ks() : 536870912), (t.lanes |= e), (Ra |= e)));
  }
  function pn(t, e) {
    if (!At)
      switch (t.tailMode) {
        case "hidden":
          e = t.tail;
          for (var l = null; e !== null;)
            (e.alternate !== null && (l = e), (e = e.sibling));
          l === null ? (t.tail = null) : (l.sibling = null);
          break;
        case "collapsed":
          l = t.tail;
          for (var a = null; l !== null;)
            (l.alternate !== null && (a = l), (l = l.sibling));
          a === null
            ? e || t.tail === null
              ? (t.tail = null)
              : (t.tail.sibling = null)
            : (a.sibling = null);
      }
  }
  function qt(t) {
    var e = t.alternate !== null && t.alternate.child === t.child,
      l = 0,
      a = 0;
    if (e)
      for (var n = t.child; n !== null;)
        ((l |= n.lanes | n.childLanes),
          (a |= n.subtreeFlags & 65011712),
          (a |= n.flags & 65011712),
          (n.return = t),
          (n = n.sibling));
    else
      for (n = t.child; n !== null;)
        ((l |= n.lanes | n.childLanes),
          (a |= n.subtreeFlags),
          (a |= n.flags),
          (n.return = t),
          (n = n.sibling));
    return ((t.subtreeFlags |= a), (t.childLanes = l), e);
  }
  function ay(t, e, l) {
    var a = e.pendingProps;
    switch ((ki(e), e.tag)) {
      case 31:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return (qt(e), null);
      case 1:
        return (qt(e), null);
      case 3:
        return (
          (l = e.stateNode),
          (a = null),
          t !== null && (a = t.memoizedState.cache),
          e.memoizedState.cache !== a && (e.flags |= 2048),
          Je(Xt),
          Rt(),
          l.pendingContext &&
            ((l.context = l.pendingContext), (l.pendingContext = null)),
          (t === null || t.child === null) &&
            (en(e)
              ? Ie(e)
              : t === null ||
                (t.memoizedState.isDehydrated && (e.flags & 256) === 0) ||
                ((e.flags |= 1024), Jf())),
          qt(e),
          null
        );
      case 26:
        return (
          (l = e.memoizedState),
          t === null
            ? (Ie(e),
              l !== null ? (qt(e), vr(e, l)) : (qt(e), (e.flags &= -16777217)))
            : l
              ? l !== t.memoizedState
                ? (Ie(e), qt(e), vr(e, l))
                : (qt(e), (e.flags &= -16777217))
              : (t.memoizedProps !== a && Ie(e), qt(e), (e.flags &= -16777217)),
          null
        );
      case 27:
        (Qe(e), (l = L.current));
        var n = e.type;
        if (t !== null && e.stateNode != null) t.memoizedProps !== a && Ie(e);
        else {
          if (!a) {
            if (e.stateNode === null) throw Error(f(166));
            return (qt(e), null);
          }
          ((t = J.current),
            en(e) ? Lf(e) : ((t = vd(n, a, l)), (e.stateNode = t), Ie(e)));
        }
        return (qt(e), null);
      case 5:
        if ((Qe(e), (l = e.type), t !== null && e.stateNode != null))
          t.memoizedProps !== a && Ie(e);
        else {
          if (!a) {
            if (e.stateNode === null) throw Error(f(166));
            return (qt(e), null);
          }
          if (((t = J.current), en(e))) Lf(e);
          else {
            switch (((n = Lu(L.current)), t)) {
              case 1:
                t = n.createElementNS("http://www.w3.org/2000/svg", l);
                break;
              case 2:
                t = n.createElementNS("http://www.w3.org/1998/Math/MathML", l);
                break;
              default:
                switch (l) {
                  case "svg":
                    t = n.createElementNS("http://www.w3.org/2000/svg", l);
                    break;
                  case "math":
                    t = n.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      l,
                    );
                    break;
                  case "script":
                    ((t = n.createElement("div")),
                      (t.innerHTML = "<script><\/script>"),
                      (t = t.removeChild(t.firstChild)));
                    break;
                  case "select":
                    ((t =
                      typeof a.is == "string"
                        ? n.createElement("select", { is: a.is })
                        : n.createElement("select")),
                      a.multiple
                        ? (t.multiple = !0)
                        : a.size && (t.size = a.size));
                    break;
                  default:
                    t =
                      typeof a.is == "string"
                        ? n.createElement(l, { is: a.is })
                        : n.createElement(l);
                }
            }
            ((t[te] = e), (t[ue] = a));
            t: for (n = e.child; n !== null;) {
              if (n.tag === 5 || n.tag === 6) t.appendChild(n.stateNode);
              else if (n.tag !== 4 && n.tag !== 27 && n.child !== null) {
                ((n.child.return = n), (n = n.child));
                continue;
              }
              if (n === e) break t;
              for (; n.sibling === null;) {
                if (n.return === null || n.return === e) break t;
                n = n.return;
              }
              ((n.sibling.return = n.return), (n = n.sibling));
            }
            e.stateNode = t;
            t: switch ((Pt(t, l, a), l)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                t = !!a.autoFocus;
                break t;
              case "img":
                t = !0;
                break t;
              default:
                t = !1;
            }
            t && Ie(e);
          }
        }
        return (qt(e), (e.flags &= -16777217), null);
      case 6:
        if (t && e.stateNode != null) t.memoizedProps !== a && Ie(e);
        else {
          if (typeof a != "string" && e.stateNode === null) throw Error(f(166));
          if (((t = L.current), en(e))) {
            if (
              ((t = e.stateNode),
              (l = e.memoizedProps),
              (a = null),
              (n = ne),
              n !== null)
            )
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            ((t[te] = e),
              (t = !!(
                t.nodeValue === l ||
                (a !== null && a.suppressHydrationWarning === !0) ||
                od(t.nodeValue, l)
              )),
              t || kl(e));
          } else
            ((t = Lu(t).createTextNode(a)), (t[te] = e), (e.stateNode = t));
        }
        return (qt(e), null);
      case 13:
        if (
          ((a = e.memoizedState),
          t === null ||
            (t.memoizedState !== null && t.memoizedState.dehydrated !== null))
        ) {
          if (((n = en(e)), a !== null && a.dehydrated !== null)) {
            if (t === null) {
              if (!n) throw Error(f(318));
              if (
                ((n = e.memoizedState),
                (n = n !== null ? n.dehydrated : null),
                !n)
              )
                throw Error(f(317));
              n[te] = e;
            } else
              (ln(),
                (e.flags & 128) === 0 && (e.memoizedState = null),
                (e.flags |= 4));
            (qt(e), (n = !1));
          } else
            ((n = Jf()),
              t !== null &&
                t.memoizedState !== null &&
                (t.memoizedState.hydrationErrors = n),
              (n = !0));
          if (!n) return e.flags & 256 ? (We(e), e) : (We(e), null);
        }
        if ((We(e), (e.flags & 128) !== 0)) return ((e.lanes = l), e);
        if (
          ((l = a !== null), (t = t !== null && t.memoizedState !== null), l)
        ) {
          ((a = e.child),
            (n = null),
            a.alternate !== null &&
              a.alternate.memoizedState !== null &&
              a.alternate.memoizedState.cachePool !== null &&
              (n = a.alternate.memoizedState.cachePool.pool));
          var u = null;
          (a.memoizedState !== null &&
            a.memoizedState.cachePool !== null &&
            (u = a.memoizedState.cachePool.pool),
            u !== n && (a.flags |= 2048));
        }
        return (
          l !== t && l && (e.child.flags |= 8192),
          Uu(e, e.updateQueue),
          qt(e),
          null
        );
      case 4:
        return (Rt(), t === null && ls(e.stateNode.containerInfo), qt(e), null);
      case 10:
        return (Je(e.type), qt(e), null);
      case 19:
        if ((B(Zt), (n = e.memoizedState), n === null)) return (qt(e), null);
        if (((a = (e.flags & 128) !== 0), (u = n.rendering), u === null))
          if (a) pn(n, !1);
          else {
            if (Ht !== 0 || (t !== null && (t.flags & 128) !== 0))
              for (t = e.child; t !== null;) {
                if (((u = Nu(t)), u !== null)) {
                  for (
                    e.flags |= 128,
                      pn(n, !1),
                      t = u.updateQueue,
                      e.updateQueue = t,
                      Uu(e, t),
                      e.subtreeFlags = 0,
                      t = l,
                      l = e.child;
                    l !== null;
                  )
                    (kf(l, t), (l = l.sibling));
                  return (H(Zt, (Zt.current & 1) | 2), e.child);
                }
                t = t.sibling;
              }
            n.tail !== null &&
              we() > Cu &&
              ((e.flags |= 128), (a = !0), pn(n, !1), (e.lanes = 4194304));
          }
        else {
          if (!a)
            if (((t = Nu(u)), t !== null)) {
              if (
                ((e.flags |= 128),
                (a = !0),
                (t = t.updateQueue),
                (e.updateQueue = t),
                Uu(e, t),
                pn(n, !0),
                n.tail === null &&
                  n.tailMode === "hidden" &&
                  !u.alternate &&
                  !At)
              )
                return (qt(e), null);
            } else
              2 * we() - n.renderingStartTime > Cu &&
                l !== 536870912 &&
                ((e.flags |= 128), (a = !0), pn(n, !1), (e.lanes = 4194304));
          n.isBackwards
            ? ((u.sibling = e.child), (e.child = u))
            : ((t = n.last),
              t !== null ? (t.sibling = u) : (e.child = u),
              (n.last = u));
        }
        return n.tail !== null
          ? ((e = n.tail),
            (n.rendering = e),
            (n.tail = e.sibling),
            (n.renderingStartTime = we()),
            (e.sibling = null),
            (t = Zt.current),
            H(Zt, a ? (t & 1) | 2 : t & 1),
            e)
          : (qt(e), null);
      case 22:
      case 23:
        return (
          We(e),
          nc(),
          (a = e.memoizedState !== null),
          t !== null
            ? (t.memoizedState !== null) !== a && (e.flags |= 8192)
            : a && (e.flags |= 8192),
          a
            ? (l & 536870912) !== 0 &&
              (e.flags & 128) === 0 &&
              (qt(e), e.subtreeFlags & 6 && (e.flags |= 8192))
            : qt(e),
          (l = e.updateQueue),
          l !== null && Uu(e, l.retryQueue),
          (l = null),
          t !== null &&
            t.memoizedState !== null &&
            t.memoizedState.cachePool !== null &&
            (l = t.memoizedState.cachePool.pool),
          (a = null),
          e.memoizedState !== null &&
            e.memoizedState.cachePool !== null &&
            (a = e.memoizedState.cachePool.pool),
          a !== l && (e.flags |= 2048),
          t !== null && B(Kl),
          null
        );
      case 24:
        return (
          (l = null),
          t !== null && (l = t.memoizedState.cache),
          e.memoizedState.cache !== l && (e.flags |= 2048),
          Je(Xt),
          qt(e),
          null
        );
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(f(156, e.tag));
  }
  function ny(t, e) {
    switch ((ki(e), e.tag)) {
      case 1:
        return (
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 3:
        return (
          Je(Xt),
          Rt(),
          (t = e.flags),
          (t & 65536) !== 0 && (t & 128) === 0
            ? ((e.flags = (t & -65537) | 128), e)
            : null
        );
      case 26:
      case 27:
      case 5:
        return (Qe(e), null);
      case 13:
        if (
          (We(e), (t = e.memoizedState), t !== null && t.dehydrated !== null)
        ) {
          if (e.alternate === null) throw Error(f(340));
          ln();
        }
        return (
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 19:
        return (B(Zt), null);
      case 4:
        return (Rt(), null);
      case 10:
        return (Je(e.type), null);
      case 22:
      case 23:
        return (
          We(e),
          nc(),
          t !== null && B(Kl),
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 24:
        return (Je(Xt), null);
      case 25:
        return null;
      default:
        return null;
    }
  }
  function br(t, e) {
    switch ((ki(e), e.tag)) {
      case 3:
        (Je(Xt), Rt());
        break;
      case 26:
      case 27:
      case 5:
        Qe(e);
        break;
      case 4:
        Rt();
        break;
      case 13:
        We(e);
        break;
      case 19:
        B(Zt);
        break;
      case 10:
        Je(e.type);
        break;
      case 22:
      case 23:
        (We(e), nc(), t !== null && B(Kl));
        break;
      case 24:
        Je(Xt);
    }
  }
  function Sn(t, e) {
    try {
      var l = e.updateQueue,
        a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        l = n;
        do {
          if ((l.tag & t) === t) {
            a = void 0;
            var u = l.create,
              c = l.inst;
            ((a = u()), (c.destroy = a));
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (s) {
      Dt(e, e.return, s);
    }
  }
  function bl(t, e, l) {
    try {
      var a = e.updateQueue,
        n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var u = n.next;
        a = u;
        do {
          if ((a.tag & t) === t) {
            var c = a.inst,
              s = c.destroy;
            if (s !== void 0) {
              ((c.destroy = void 0), (n = e));
              var m = l,
                p = s;
              try {
                p();
              } catch (_) {
                Dt(n, m, _);
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (_) {
      Dt(e, e.return, _);
    }
  }
  function pr(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        uo(e, l);
      } catch (a) {
        Dt(t, t.return, a);
      }
    }
  }
  function Sr(t, e, l) {
    ((l.props = $l(t.type, t.memoizedProps)), (l.state = t.memoizedState));
    try {
      l.componentWillUnmount();
    } catch (a) {
      Dt(t, e, a);
    }
  }
  function xn(t, e) {
    try {
      var l = t.ref;
      if (l !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var a = t.stateNode;
            break;
          case 30:
            a = t.stateNode;
            break;
          default:
            a = t.stateNode;
        }
        typeof l == "function" ? (t.refCleanup = l(a)) : (l.current = a);
      }
    } catch (n) {
      Dt(t, e, n);
    }
  }
  function qe(t, e) {
    var l = t.ref,
      a = t.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          Dt(t, e, n);
        } finally {
          ((t.refCleanup = null),
            (t = t.alternate),
            t != null && (t.refCleanup = null));
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          Dt(t, e, n);
        }
      else l.current = null;
  }
  function xr(t) {
    var e = t.type,
      l = t.memoizedProps,
      a = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && a.focus();
          break t;
        case "img":
          l.src ? (a.src = l.src) : l.srcSet && (a.srcset = l.srcSet);
      }
    } catch (n) {
      Dt(t, t.return, n);
    }
  }
  function wc(t, e, l) {
    try {
      var a = t.stateNode;
      (zy(a, t.type, l, e), (a[ue] = e));
    } catch (n) {
      Dt(t, t.return, n);
    }
  }
  function Ar(t) {
    return (
      t.tag === 5 ||
      t.tag === 3 ||
      t.tag === 26 ||
      (t.tag === 27 && Ol(t.type)) ||
      t.tag === 4
    );
  }
  function Uc(t) {
    t: for (;;) {
      for (; t.sibling === null;) {
        if (t.return === null || Ar(t.return)) return null;
        t = t.return;
      }
      for (
        t.sibling.return = t.return, t = t.sibling;
        t.tag !== 5 && t.tag !== 6 && t.tag !== 18;
      ) {
        if (
          (t.tag === 27 && Ol(t.type)) ||
          t.flags & 2 ||
          t.child === null ||
          t.tag === 4
        )
          continue t;
        ((t.child.return = t), (t = t.child));
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function jc(t, e, l) {
    var a = t.tag;
    if (a === 5 || a === 6)
      ((t = t.stateNode),
        e
          ? (l.nodeType === 9
              ? l.body
              : l.nodeName === "HTML"
                ? l.ownerDocument.body
                : l
            ).insertBefore(t, e)
          : ((e =
              l.nodeType === 9
                ? l.body
                : l.nodeName === "HTML"
                  ? l.ownerDocument.body
                  : l),
            e.appendChild(t),
            (l = l._reactRootContainer),
            l != null || e.onclick !== null || (e.onclick = Vu)));
    else if (
      a !== 4 &&
      (a === 27 && Ol(t.type) && ((l = t.stateNode), (e = null)),
      (t = t.child),
      t !== null)
    )
      for (jc(t, e, l), t = t.sibling; t !== null;)
        (jc(t, e, l), (t = t.sibling));
  }
  function ju(t, e, l) {
    var a = t.tag;
    if (a === 5 || a === 6)
      ((t = t.stateNode), e ? l.insertBefore(t, e) : l.appendChild(t));
    else if (
      a !== 4 &&
      (a === 27 && Ol(t.type) && (l = t.stateNode), (t = t.child), t !== null)
    )
      for (ju(t, e, l), t = t.sibling; t !== null;)
        (ju(t, e, l), (t = t.sibling));
  }
  function Er(t) {
    var e = t.stateNode,
      l = t.memoizedProps;
    try {
      for (var a = t.type, n = e.attributes; n.length;)
        e.removeAttributeNode(n[0]);
      (Pt(e, a, l), (e[te] = t), (e[ue] = l));
    } catch (u) {
      Dt(t, t.return, u);
    }
  }
  var Pe = !1,
    Yt = !1,
    qc = !1,
    Tr = typeof WeakSet == "function" ? WeakSet : Set,
    $t = null;
  function uy(t, e) {
    if (((t = t.containerInfo), (us = Iu), (t = jf(t)), Ui(t))) {
      if ("selectionStart" in t)
        var l = { start: t.selectionStart, end: t.selectionEnd };
      else
        t: {
          l = ((l = t.ownerDocument) && l.defaultView) || window;
          var a = l.getSelection && l.getSelection();
          if (a && a.rangeCount !== 0) {
            l = a.anchorNode;
            var n = a.anchorOffset,
              u = a.focusNode;
            a = a.focusOffset;
            try {
              (l.nodeType, u.nodeType);
            } catch {
              l = null;
              break t;
            }
            var c = 0,
              s = -1,
              m = -1,
              p = 0,
              _ = 0,
              M = t,
              S = null;
            e: for (;;) {
              for (
                var x;
                M !== l || (n !== 0 && M.nodeType !== 3) || (s = c + n),
                  M !== u || (a !== 0 && M.nodeType !== 3) || (m = c + a),
                  M.nodeType === 3 && (c += M.nodeValue.length),
                  (x = M.firstChild) !== null;
              )
                ((S = M), (M = x));
              for (;;) {
                if (M === t) break e;
                if (
                  (S === l && ++p === n && (s = c),
                  S === u && ++_ === a && (m = c),
                  (x = M.nextSibling) !== null)
                )
                  break;
                ((M = S), (S = M.parentNode));
              }
              M = x;
            }
            l = s === -1 || m === -1 ? null : { start: s, end: m };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (
      is = { focusedElem: t, selectionRange: l }, Iu = !1, $t = e;
      $t !== null;
    )
      if (
        ((e = $t), (t = e.child), (e.subtreeFlags & 1024) !== 0 && t !== null)
      )
        ((t.return = e), ($t = t));
      else
        for (; $t !== null;) {
          switch (((e = $t), (u = e.alternate), (t = e.flags), e.tag)) {
            case 0:
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((t & 1024) !== 0 && u !== null) {
                ((t = void 0),
                  (l = e),
                  (n = u.memoizedProps),
                  (u = u.memoizedState),
                  (a = l.stateNode));
                try {
                  var tt = $l(l.type, n, l.elementType === l.type);
                  ((t = a.getSnapshotBeforeUpdate(tt, u)),
                    (a.__reactInternalSnapshotBeforeUpdate = t));
                } catch (F) {
                  Dt(l, l.return, F);
                }
              }
              break;
            case 3:
              if ((t & 1024) !== 0) {
                if (
                  ((t = e.stateNode.containerInfo), (l = t.nodeType), l === 9)
                )
                  fs(t);
                else if (l === 1)
                  switch (t.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      fs(t);
                      break;
                    default:
                      t.textContent = "";
                  }
              }
              break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break;
            default:
              if ((t & 1024) !== 0) throw Error(f(163));
          }
          if (((t = e.sibling), t !== null)) {
            ((t.return = e.return), ($t = t));
            break;
          }
          $t = e.return;
        }
  }
  function zr(t, e, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        (pl(t, l), a & 4 && Sn(5, l));
        break;
      case 1:
        if ((pl(t, l), a & 4))
          if (((t = l.stateNode), e === null))
            try {
              t.componentDidMount();
            } catch (c) {
              Dt(l, l.return, c);
            }
          else {
            var n = $l(l.type, e.memoizedProps);
            e = e.memoizedState;
            try {
              t.componentDidUpdate(n, e, t.__reactInternalSnapshotBeforeUpdate);
            } catch (c) {
              Dt(l, l.return, c);
            }
          }
        (a & 64 && pr(l), a & 512 && xn(l, l.return));
        break;
      case 3:
        if ((pl(t, l), a & 64 && ((t = l.updateQueue), t !== null))) {
          if (((e = null), l.child !== null))
            switch (l.child.tag) {
              case 27:
              case 5:
                e = l.child.stateNode;
                break;
              case 1:
                e = l.child.stateNode;
            }
          try {
            uo(t, e);
          } catch (c) {
            Dt(l, l.return, c);
          }
        }
        break;
      case 27:
        e === null && a & 4 && Er(l);
      case 26:
      case 5:
        (pl(t, l), e === null && a & 4 && xr(l), a & 512 && xn(l, l.return));
        break;
      case 12:
        pl(t, l);
        break;
      case 13:
        (pl(t, l),
          a & 4 && Nr(t, l),
          a & 64 &&
            ((t = l.memoizedState),
            t !== null &&
              ((t = t.dehydrated),
              t !== null && ((l = hy.bind(null, l)), wy(t, l)))));
        break;
      case 22:
        if (((a = l.memoizedState !== null || Pe), !a)) {
          ((e = (e !== null && e.memoizedState !== null) || Yt), (n = Pe));
          var u = Yt;
          ((Pe = a),
            (Yt = e) && !u ? Sl(t, l, (l.subtreeFlags & 8772) !== 0) : pl(t, l),
            (Pe = n),
            (Yt = u));
        }
        break;
      case 30:
        break;
      default:
        pl(t, l);
    }
  }
  function Or(t) {
    var e = t.alternate;
    (e !== null && ((t.alternate = null), Or(e)),
      (t.child = null),
      (t.deletions = null),
      (t.sibling = null),
      t.tag === 5 && ((e = t.stateNode), e !== null && hi(e)),
      (t.stateNode = null),
      (t.return = null),
      (t.dependencies = null),
      (t.memoizedProps = null),
      (t.memoizedState = null),
      (t.pendingProps = null),
      (t.stateNode = null),
      (t.updateQueue = null));
  }
  var jt = null,
    se = !1;
  function tl(t, e, l) {
    for (l = l.child; l !== null;) (_r(t, e, l), (l = l.sibling));
  }
  function _r(t, e, l) {
    if (oe && typeof oe.onCommitFiberUnmount == "function")
      try {
        oe.onCommitFiberUnmount(Qa, l);
      } catch {}
    switch (l.tag) {
      case 26:
        (Yt || qe(l, e),
          tl(t, e, l),
          l.memoizedState
            ? l.memoizedState.count--
            : l.stateNode && ((l = l.stateNode), l.parentNode.removeChild(l)));
        break;
      case 27:
        Yt || qe(l, e);
        var a = jt,
          n = se;
        (Ol(l.type) && ((jt = l.stateNode), (se = !1)),
          tl(t, e, l),
          Rn(l.stateNode),
          (jt = a),
          (se = n));
        break;
      case 5:
        Yt || qe(l, e);
      case 6:
        if (
          ((a = jt),
          (n = se),
          (jt = null),
          tl(t, e, l),
          (jt = a),
          (se = n),
          jt !== null)
        )
          if (se)
            try {
              (jt.nodeType === 9
                ? jt.body
                : jt.nodeName === "HTML"
                  ? jt.ownerDocument.body
                  : jt
              ).removeChild(l.stateNode);
            } catch (u) {
              Dt(l, e, u);
            }
          else
            try {
              jt.removeChild(l.stateNode);
            } catch (u) {
              Dt(l, e, u);
            }
        break;
      case 18:
        jt !== null &&
          (se
            ? ((t = jt),
              yd(
                t.nodeType === 9
                  ? t.body
                  : t.nodeName === "HTML"
                    ? t.ownerDocument.body
                    : t,
                l.stateNode,
              ),
              Bn(t))
            : yd(jt, l.stateNode));
        break;
      case 4:
        ((a = jt),
          (n = se),
          (jt = l.stateNode.containerInfo),
          (se = !0),
          tl(t, e, l),
          (jt = a),
          (se = n));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        (Yt || bl(2, l, e), Yt || bl(4, l, e), tl(t, e, l));
        break;
      case 1:
        (Yt ||
          (qe(l, e),
          (a = l.stateNode),
          typeof a.componentWillUnmount == "function" && Sr(l, e, a)),
          tl(t, e, l));
        break;
      case 21:
        tl(t, e, l);
        break;
      case 22:
        ((Yt = (a = Yt) || l.memoizedState !== null), tl(t, e, l), (Yt = a));
        break;
      default:
        tl(t, e, l);
    }
  }
  function Nr(t, e) {
    if (
      e.memoizedState === null &&
      ((t = e.alternate),
      t !== null &&
        ((t = t.memoizedState), t !== null && ((t = t.dehydrated), t !== null)))
    )
      try {
        Bn(t);
      } catch (l) {
        Dt(e, e.return, l);
      }
  }
  function iy(t) {
    switch (t.tag) {
      case 13:
      case 19:
        var e = t.stateNode;
        return (e === null && (e = t.stateNode = new Tr()), e);
      case 22:
        return (
          (t = t.stateNode),
          (e = t._retryCache),
          e === null && (e = t._retryCache = new Tr()),
          e
        );
      default:
        throw Error(f(435, t.tag));
    }
  }
  function Cc(t, e) {
    var l = iy(t);
    e.forEach(function (a) {
      var n = yy.bind(null, t, a);
      l.has(a) || (l.add(a), a.then(n, n));
    });
  }
  function he(t, e) {
    var l = e.deletions;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a],
          u = t,
          c = e,
          s = c;
        t: for (; s !== null;) {
          switch (s.tag) {
            case 27:
              if (Ol(s.type)) {
                ((jt = s.stateNode), (se = !1));
                break t;
              }
              break;
            case 5:
              ((jt = s.stateNode), (se = !1));
              break t;
            case 3:
            case 4:
              ((jt = s.stateNode.containerInfo), (se = !0));
              break t;
          }
          s = s.return;
        }
        if (jt === null) throw Error(f(160));
        (_r(u, c, n),
          (jt = null),
          (se = !1),
          (u = n.alternate),
          u !== null && (u.return = null),
          (n.return = null));
      }
    if (e.subtreeFlags & 13878)
      for (e = e.child; e !== null;) (Mr(e, t), (e = e.sibling));
  }
  var Re = null;
  function Mr(t, e) {
    var l = t.alternate,
      a = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        (he(e, t),
          ye(t),
          a & 4 && (bl(3, t, t.return), Sn(3, t), bl(5, t, t.return)));
        break;
      case 1:
        (he(e, t),
          ye(t),
          a & 512 && (Yt || l === null || qe(l, l.return)),
          a & 64 &&
            Pe &&
            ((t = t.updateQueue),
            t !== null &&
              ((a = t.callbacks),
              a !== null &&
                ((l = t.shared.hiddenCallbacks),
                (t.shared.hiddenCallbacks = l === null ? a : l.concat(a))))));
        break;
      case 26:
        var n = Re;
        if (
          (he(e, t),
          ye(t),
          a & 512 && (Yt || l === null || qe(l, l.return)),
          a & 4)
        ) {
          var u = l !== null ? l.memoizedState : null;
          if (((a = t.memoizedState), l === null))
            if (a === null)
              if (t.stateNode === null) {
                t: {
                  ((a = t.type),
                    (l = t.memoizedProps),
                    (n = n.ownerDocument || n));
                  e: switch (a) {
                    case "title":
                      ((u = n.getElementsByTagName("title")[0]),
                        (!u ||
                          u[ka] ||
                          u[te] ||
                          u.namespaceURI === "http://www.w3.org/2000/svg" ||
                          u.hasAttribute("itemprop")) &&
                          ((u = n.createElement(a)),
                          n.head.insertBefore(
                            u,
                            n.querySelector("head > title"),
                          )),
                        Pt(u, a, l),
                        (u[te] = t),
                        Kt(u),
                        (a = u));
                      break t;
                    case "link":
                      var c = Ed("link", "href", n).get(a + (l.href || ""));
                      if (c) {
                        for (var s = 0; s < c.length; s++)
                          if (
                            ((u = c[s]),
                            u.getAttribute("href") ===
                              (l.href == null || l.href === ""
                                ? null
                                : l.href) &&
                              u.getAttribute("rel") ===
                                (l.rel == null ? null : l.rel) &&
                              u.getAttribute("title") ===
                                (l.title == null ? null : l.title) &&
                              u.getAttribute("crossorigin") ===
                                (l.crossOrigin == null ? null : l.crossOrigin))
                          ) {
                            c.splice(s, 1);
                            break e;
                          }
                      }
                      ((u = n.createElement(a)),
                        Pt(u, a, l),
                        n.head.appendChild(u));
                      break;
                    case "meta":
                      if (
                        (c = Ed("meta", "content", n).get(
                          a + (l.content || ""),
                        ))
                      ) {
                        for (s = 0; s < c.length; s++)
                          if (
                            ((u = c[s]),
                            u.getAttribute("content") ===
                              (l.content == null ? null : "" + l.content) &&
                              u.getAttribute("name") ===
                                (l.name == null ? null : l.name) &&
                              u.getAttribute("property") ===
                                (l.property == null ? null : l.property) &&
                              u.getAttribute("http-equiv") ===
                                (l.httpEquiv == null ? null : l.httpEquiv) &&
                              u.getAttribute("charset") ===
                                (l.charSet == null ? null : l.charSet))
                          ) {
                            c.splice(s, 1);
                            break e;
                          }
                      }
                      ((u = n.createElement(a)),
                        Pt(u, a, l),
                        n.head.appendChild(u));
                      break;
                    default:
                      throw Error(f(468, a));
                  }
                  ((u[te] = t), Kt(u), (a = u));
                }
                t.stateNode = a;
              } else Td(n, t.type, t.stateNode);
            else t.stateNode = Ad(n, a, t.memoizedProps);
          else
            u !== a
              ? (u === null
                  ? l.stateNode !== null &&
                    ((l = l.stateNode), l.parentNode.removeChild(l))
                  : u.count--,
                a === null
                  ? Td(n, t.type, t.stateNode)
                  : Ad(n, a, t.memoizedProps))
              : a === null &&
                t.stateNode !== null &&
                wc(t, t.memoizedProps, l.memoizedProps);
        }
        break;
      case 27:
        (he(e, t),
          ye(t),
          a & 512 && (Yt || l === null || qe(l, l.return)),
          l !== null && a & 4 && wc(t, t.memoizedProps, l.memoizedProps));
        break;
      case 5:
        if (
          (he(e, t),
          ye(t),
          a & 512 && (Yt || l === null || qe(l, l.return)),
          t.flags & 32)
        ) {
          n = t.stateNode;
          try {
            sa(n, "");
          } catch (x) {
            Dt(t, t.return, x);
          }
        }
        (a & 4 &&
          t.stateNode != null &&
          ((n = t.memoizedProps), wc(t, n, l !== null ? l.memoizedProps : n)),
          a & 1024 && (qc = !0));
        break;
      case 6:
        if ((he(e, t), ye(t), a & 4)) {
          if (t.stateNode === null) throw Error(f(162));
          ((a = t.memoizedProps), (l = t.stateNode));
          try {
            l.nodeValue = a;
          } catch (x) {
            Dt(t, t.return, x);
          }
        }
        break;
      case 3:
        if (
          (($u = null),
          (n = Re),
          (Re = Ku(e.containerInfo)),
          he(e, t),
          (Re = n),
          ye(t),
          a & 4 && l !== null && l.memoizedState.isDehydrated)
        )
          try {
            Bn(e.containerInfo);
          } catch (x) {
            Dt(t, t.return, x);
          }
        qc && ((qc = !1), Rr(t));
        break;
      case 4:
        ((a = Re),
          (Re = Ku(t.stateNode.containerInfo)),
          he(e, t),
          ye(t),
          (Re = a));
        break;
      case 12:
        (he(e, t), ye(t));
        break;
      case 13:
        (he(e, t),
          ye(t),
          t.child.flags & 8192 &&
            (t.memoizedState !== null) !=
              (l !== null && l.memoizedState !== null) &&
            (Xc = we()),
          a & 4 &&
            ((a = t.updateQueue),
            a !== null && ((t.updateQueue = null), Cc(t, a))));
        break;
      case 22:
        n = t.memoizedState !== null;
        var m = l !== null && l.memoizedState !== null,
          p = Pe,
          _ = Yt;
        if (
          ((Pe = p || n),
          (Yt = _ || m),
          he(e, t),
          (Yt = _),
          (Pe = p),
          ye(t),
          a & 8192)
        )
          t: for (
            e = t.stateNode,
              e._visibility = n ? e._visibility & -2 : e._visibility | 1,
              n && (l === null || m || Pe || Yt || Wl(t)),
              l = null,
              e = t;
            ;
          ) {
            if (e.tag === 5 || e.tag === 26) {
              if (l === null) {
                m = l = e;
                try {
                  if (((u = m.stateNode), n))
                    ((c = u.style),
                      typeof c.setProperty == "function"
                        ? c.setProperty("display", "none", "important")
                        : (c.display = "none"));
                  else {
                    s = m.stateNode;
                    var M = m.memoizedProps.style,
                      S =
                        M != null && M.hasOwnProperty("display")
                          ? M.display
                          : null;
                    s.style.display =
                      S == null || typeof S == "boolean" ? "" : ("" + S).trim();
                  }
                } catch (x) {
                  Dt(m, m.return, x);
                }
              }
            } else if (e.tag === 6) {
              if (l === null) {
                m = e;
                try {
                  m.stateNode.nodeValue = n ? "" : m.memoizedProps;
                } catch (x) {
                  Dt(m, m.return, x);
                }
              }
            } else if (
              ((e.tag !== 22 && e.tag !== 23) ||
                e.memoizedState === null ||
                e === t) &&
              e.child !== null
            ) {
              ((e.child.return = e), (e = e.child));
              continue;
            }
            if (e === t) break t;
            for (; e.sibling === null;) {
              if (e.return === null || e.return === t) break t;
              (l === e && (l = null), (e = e.return));
            }
            (l === e && (l = null),
              (e.sibling.return = e.return),
              (e = e.sibling));
          }
        a & 4 &&
          ((a = t.updateQueue),
          a !== null &&
            ((l = a.retryQueue),
            l !== null && ((a.retryQueue = null), Cc(t, l))));
        break;
      case 19:
        (he(e, t),
          ye(t),
          a & 4 &&
            ((a = t.updateQueue),
            a !== null && ((t.updateQueue = null), Cc(t, a))));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        (he(e, t), ye(t));
    }
  }
  function ye(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, a = t.return; a !== null;) {
          if (Ar(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        if (l == null) throw Error(f(160));
        switch (l.tag) {
          case 27:
            var n = l.stateNode,
              u = Uc(t);
            ju(t, u, n);
            break;
          case 5:
            var c = l.stateNode;
            l.flags & 32 && (sa(c, ""), (l.flags &= -33));
            var s = Uc(t);
            ju(t, s, c);
            break;
          case 3:
          case 4:
            var m = l.stateNode.containerInfo,
              p = Uc(t);
            jc(t, p, m);
            break;
          default:
            throw Error(f(161));
        }
      } catch (_) {
        Dt(t, t.return, _);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function Rr(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null;) {
        var e = t;
        (Rr(e),
          e.tag === 5 && e.flags & 1024 && e.stateNode.reset(),
          (t = t.sibling));
      }
  }
  function pl(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null;) (zr(t, e.alternate, e), (e = e.sibling));
  }
  function Wl(t) {
    for (t = t.child; t !== null;) {
      var e = t;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (bl(4, e, e.return), Wl(e));
          break;
        case 1:
          qe(e, e.return);
          var l = e.stateNode;
          (typeof l.componentWillUnmount == "function" && Sr(e, e.return, l),
            Wl(e));
          break;
        case 27:
          Rn(e.stateNode);
        case 26:
        case 5:
          (qe(e, e.return), Wl(e));
          break;
        case 22:
          e.memoizedState === null && Wl(e);
          break;
        case 30:
          Wl(e);
          break;
        default:
          Wl(e);
      }
      t = t.sibling;
    }
  }
  function Sl(t, e, l) {
    for (l = l && (e.subtreeFlags & 8772) !== 0, e = e.child; e !== null;) {
      var a = e.alternate,
        n = t,
        u = e,
        c = u.flags;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          (Sl(n, u, l), Sn(4, u));
          break;
        case 1:
          if (
            (Sl(n, u, l),
            (a = u),
            (n = a.stateNode),
            typeof n.componentDidMount == "function")
          )
            try {
              n.componentDidMount();
            } catch (p) {
              Dt(a, a.return, p);
            }
          if (((a = u), (n = a.updateQueue), n !== null)) {
            var s = a.stateNode;
            try {
              var m = n.shared.hiddenCallbacks;
              if (m !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < m.length; n++)
                  no(m[n], s);
            } catch (p) {
              Dt(a, a.return, p);
            }
          }
          (l && c & 64 && pr(u), xn(u, u.return));
          break;
        case 27:
          Er(u);
        case 26:
        case 5:
          (Sl(n, u, l), l && a === null && c & 4 && xr(u), xn(u, u.return));
          break;
        case 12:
          Sl(n, u, l);
          break;
        case 13:
          (Sl(n, u, l), l && c & 4 && Nr(n, u));
          break;
        case 22:
          (u.memoizedState === null && Sl(n, u, l), xn(u, u.return));
          break;
        case 30:
          break;
        default:
          Sl(n, u, l);
      }
      e = e.sibling;
    }
  }
  function Hc(t, e) {
    var l = null;
    (t !== null &&
      t.memoizedState !== null &&
      t.memoizedState.cachePool !== null &&
      (l = t.memoizedState.cachePool.pool),
      (t = null),
      e.memoizedState !== null &&
        e.memoizedState.cachePool !== null &&
        (t = e.memoizedState.cachePool.pool),
      t !== l && (t != null && t.refCount++, l != null && un(l)));
  }
  function Bc(t, e) {
    ((t = null),
      e.alternate !== null && (t = e.alternate.memoizedState.cache),
      (e = e.memoizedState.cache),
      e !== t && (e.refCount++, t != null && un(t)));
  }
  function Ce(t, e, l, a) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null;) (Dr(t, e, l, a), (e = e.sibling));
  }
  function Dr(t, e, l, a) {
    var n = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        (Ce(t, e, l, a), n & 2048 && Sn(9, e));
        break;
      case 1:
        Ce(t, e, l, a);
        break;
      case 3:
        (Ce(t, e, l, a),
          n & 2048 &&
            ((t = null),
            e.alternate !== null && (t = e.alternate.memoizedState.cache),
            (e = e.memoizedState.cache),
            e !== t && (e.refCount++, t != null && un(t))));
        break;
      case 12:
        if (n & 2048) {
          (Ce(t, e, l, a), (t = e.stateNode));
          try {
            var u = e.memoizedProps,
              c = u.id,
              s = u.onPostCommit;
            typeof s == "function" &&
              s(
                c,
                e.alternate === null ? "mount" : "update",
                t.passiveEffectDuration,
                -0,
              );
          } catch (m) {
            Dt(e, e.return, m);
          }
        } else Ce(t, e, l, a);
        break;
      case 13:
        Ce(t, e, l, a);
        break;
      case 23:
        break;
      case 22:
        ((u = e.stateNode),
          (c = e.alternate),
          e.memoizedState !== null
            ? u._visibility & 2
              ? Ce(t, e, l, a)
              : An(t, e)
            : u._visibility & 2
              ? Ce(t, e, l, a)
              : ((u._visibility |= 2),
                _a(t, e, l, a, (e.subtreeFlags & 10256) !== 0)),
          n & 2048 && Hc(c, e));
        break;
      case 24:
        (Ce(t, e, l, a), n & 2048 && Bc(e.alternate, e));
        break;
      default:
        Ce(t, e, l, a);
    }
  }
  function _a(t, e, l, a, n) {
    for (n = n && (e.subtreeFlags & 10256) !== 0, e = e.child; e !== null;) {
      var u = t,
        c = e,
        s = l,
        m = a,
        p = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          (_a(u, c, s, m, n), Sn(8, c));
          break;
        case 23:
          break;
        case 22:
          var _ = c.stateNode;
          (c.memoizedState !== null
            ? _._visibility & 2
              ? _a(u, c, s, m, n)
              : An(u, c)
            : ((_._visibility |= 2), _a(u, c, s, m, n)),
            n && p & 2048 && Hc(c.alternate, c));
          break;
        case 24:
          (_a(u, c, s, m, n), n && p & 2048 && Bc(c.alternate, c));
          break;
        default:
          _a(u, c, s, m, n);
      }
      e = e.sibling;
    }
  }
  function An(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null;) {
        var l = t,
          a = e,
          n = a.flags;
        switch (a.tag) {
          case 22:
            (An(l, a), n & 2048 && Hc(a.alternate, a));
            break;
          case 24:
            (An(l, a), n & 2048 && Bc(a.alternate, a));
            break;
          default:
            An(l, a);
        }
        e = e.sibling;
      }
  }
  var En = 8192;
  function Na(t) {
    if (t.subtreeFlags & En)
      for (t = t.child; t !== null;) (wr(t), (t = t.sibling));
  }
  function wr(t) {
    switch (t.tag) {
      case 26:
        (Na(t),
          t.flags & En &&
            t.memoizedState !== null &&
            Vy(Re, t.memoizedState, t.memoizedProps));
        break;
      case 5:
        Na(t);
        break;
      case 3:
      case 4:
        var e = Re;
        ((Re = Ku(t.stateNode.containerInfo)), Na(t), (Re = e));
        break;
      case 22:
        t.memoizedState === null &&
          ((e = t.alternate),
          e !== null && e.memoizedState !== null
            ? ((e = En), (En = 16777216), Na(t), (En = e))
            : Na(t));
        break;
      default:
        Na(t);
    }
  }
  function Ur(t) {
    var e = t.alternate;
    if (e !== null && ((t = e.child), t !== null)) {
      e.child = null;
      do ((e = t.sibling), (t.sibling = null), (t = e));
      while (t !== null);
    }
  }
  function Tn(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          (($t = a), qr(a, t));
        }
      Ur(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null;) (jr(t), (t = t.sibling));
  }
  function jr(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        (Tn(t), t.flags & 2048 && bl(9, t, t.return));
        break;
      case 3:
        Tn(t);
        break;
      case 12:
        Tn(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null &&
        e._visibility & 2 &&
        (t.return === null || t.return.tag !== 13)
          ? ((e._visibility &= -3), qu(t))
          : Tn(t);
        break;
      default:
        Tn(t);
    }
  }
  function qu(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          (($t = a), qr(a, t));
        }
      Ur(t);
    }
    for (t = t.child; t !== null;) {
      switch (((e = t), e.tag)) {
        case 0:
        case 11:
        case 15:
          (bl(8, e, e.return), qu(e));
          break;
        case 22:
          ((l = e.stateNode),
            l._visibility & 2 && ((l._visibility &= -3), qu(e)));
          break;
        default:
          qu(e);
      }
      t = t.sibling;
    }
  }
  function qr(t, e) {
    for (; $t !== null;) {
      var l = $t;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          bl(8, l, e);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          un(l.memoizedState.cache);
      }
      if (((a = l.child), a !== null)) ((a.return = l), ($t = a));
      else
        t: for (l = t; $t !== null;) {
          a = $t;
          var n = a.sibling,
            u = a.return;
          if ((Or(a), a === l)) {
            $t = null;
            break t;
          }
          if (n !== null) {
            ((n.return = u), ($t = n));
            break t;
          }
          $t = u;
        }
    }
  }
  var cy = {
      getCacheForType: function (t) {
        var e = ee(Xt),
          l = e.data.get(t);
        return (l === void 0 && ((l = t()), e.data.set(t, l)), l);
      },
    },
    sy = typeof WeakMap == "function" ? WeakMap : Map,
    Tt = 0,
    wt = null,
    ht = null,
    pt = 0,
    zt = 0,
    ge = null,
    xl = !1,
    Ma = !1,
    Yc = !1,
    el = 0,
    Ht = 0,
    Al = 0,
    Fl = 0,
    Gc = 0,
    _e = 0,
    Ra = 0,
    zn = null,
    fe = null,
    Qc = !1,
    Xc = 0,
    Cu = 1 / 0,
    Hu = null,
    El = null,
    It = 0,
    Tl = null,
    Da = null,
    wa = 0,
    Zc = 0,
    kc = null,
    Cr = null,
    On = 0,
    Vc = null;
  function ve() {
    if ((Tt & 2) !== 0 && pt !== 0) return pt & -pt;
    if (A.T !== null) {
      var t = pa;
      return t !== 0 ? t : Ic();
    }
    return Ws();
  }
  function Hr() {
    _e === 0 && (_e = (pt & 536870912) === 0 || At ? Ls() : 536870912);
    var t = Oe.current;
    return (t !== null && (t.flags |= 32), _e);
  }
  function be(t, e, l) {
    (((t === wt && (zt === 2 || zt === 9)) || t.cancelPendingCommit !== null) &&
      (Ua(t, 0), zl(t, pt, _e, !1)),
      Za(t, l),
      ((Tt & 2) === 0 || t !== wt) &&
        (t === wt &&
          ((Tt & 2) === 0 && (Fl |= l), Ht === 4 && zl(t, pt, _e, !1)),
        He(t)));
  }
  function Br(t, e, l) {
    if ((Tt & 6) !== 0) throw Error(f(327));
    var a = (!l && (e & 124) === 0 && (e & t.expiredLanes) === 0) || Xa(t, e),
      n = a ? ry(t, e) : Jc(t, e, !0),
      u = a;
    do {
      if (n === 0) {
        Ma && !a && zl(t, e, 0, !1);
        break;
      } else {
        if (((l = t.current.alternate), u && !fy(l))) {
          ((n = Jc(t, e, !1)), (u = !1));
          continue;
        }
        if (n === 2) {
          if (((u = e), t.errorRecoveryDisabledLanes & u)) var c = 0;
          else
            ((c = t.pendingLanes & -536870913),
              (c = c !== 0 ? c : c & 536870912 ? 536870912 : 0));
          if (c !== 0) {
            e = c;
            t: {
              var s = t;
              n = zn;
              var m = s.current.memoizedState.isDehydrated;
              if ((m && (Ua(s, c).flags |= 256), (c = Jc(s, c, !1)), c !== 2)) {
                if (Yc && !m) {
                  ((s.errorRecoveryDisabledLanes |= u), (Fl |= u), (n = 4));
                  break t;
                }
                ((u = fe),
                  (fe = n),
                  u !== null &&
                    (fe === null ? (fe = u) : fe.push.apply(fe, u)));
              }
              n = c;
            }
            if (((u = !1), n !== 2)) continue;
          }
        }
        if (n === 1) {
          (Ua(t, 0), zl(t, e, 0, !0));
          break;
        }
        t: {
          switch (((a = t), (u = n), u)) {
            case 0:
            case 1:
              throw Error(f(345));
            case 4:
              if ((e & 4194048) !== e) break;
            case 6:
              zl(a, e, _e, !xl);
              break t;
            case 2:
              fe = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(f(329));
          }
          if ((e & 62914560) === e && ((n = Xc + 300 - we()), 10 < n)) {
            if ((zl(a, e, _e, !xl), Jn(a, 0, !0) !== 0)) break t;
            a.timeoutHandle = md(
              Yr.bind(null, a, l, fe, Hu, Qc, e, _e, Fl, Ra, xl, u, 2, -0, 0),
              n,
            );
            break t;
          }
          Yr(a, l, fe, Hu, Qc, e, _e, Fl, Ra, xl, u, 0, -0, 0);
        }
      }
      break;
    } while (!0);
    He(t);
  }
  function Yr(t, e, l, a, n, u, c, s, m, p, _, M, S, x) {
    if (
      ((t.timeoutHandle = -1),
      (M = e.subtreeFlags),
      (M & 8192 || (M & 16785408) === 16785408) &&
        ((Un = { stylesheets: null, count: 0, unsuspend: ky }),
        wr(e),
        (M = Ly()),
        M !== null))
    ) {
      ((t.cancelPendingCommit = M(
        Lr.bind(null, t, e, u, l, a, n, c, s, m, _, 1, S, x),
      )),
        zl(t, u, c, !p));
      return;
    }
    Lr(t, e, u, l, a, n, c, s, m);
  }
  function fy(t) {
    for (var e = t; ;) {
      var l = e.tag;
      if (
        (l === 0 || l === 11 || l === 15) &&
        e.flags & 16384 &&
        ((l = e.updateQueue), l !== null && ((l = l.stores), l !== null))
      )
        for (var a = 0; a < l.length; a++) {
          var n = l[a],
            u = n.getSnapshot;
          n = n.value;
          try {
            if (!de(u(), n)) return !1;
          } catch {
            return !1;
          }
        }
      if (((l = e.child), e.subtreeFlags & 16384 && l !== null))
        ((l.return = e), (e = l));
      else {
        if (e === t) break;
        for (; e.sibling === null;) {
          if (e.return === null || e.return === t) return !0;
          e = e.return;
        }
        ((e.sibling.return = e.return), (e = e.sibling));
      }
    }
    return !0;
  }
  function zl(t, e, l, a) {
    ((e &= ~Gc),
      (e &= ~Fl),
      (t.suspendedLanes |= e),
      (t.pingedLanes &= ~e),
      a && (t.warmLanes |= e),
      (a = t.expirationTimes));
    for (var n = e; 0 < n;) {
      var u = 31 - re(n),
        c = 1 << u;
      ((a[u] = -1), (n &= ~c));
    }
    l !== 0 && Js(t, l, e);
  }
  function Bu() {
    return (Tt & 6) === 0 ? (_n(0), !1) : !0;
  }
  function Lc() {
    if (ht !== null) {
      if (zt === 0) var t = ht.return;
      else ((t = ht), (Ke = Vl = null), fc(t), (za = null), (vn = 0), (t = ht));
      for (; t !== null;) (br(t.alternate, t), (t = t.return));
      ht = null;
    }
  }
  function Ua(t, e) {
    var l = t.timeoutHandle;
    (l !== -1 && ((t.timeoutHandle = -1), _y(l)),
      (l = t.cancelPendingCommit),
      l !== null && ((t.cancelPendingCommit = null), l()),
      Lc(),
      (wt = t),
      (ht = l = ke(t.current, null)),
      (pt = e),
      (zt = 0),
      (ge = null),
      (xl = !1),
      (Ma = Xa(t, e)),
      (Yc = !1),
      (Ra = _e = Gc = Fl = Al = Ht = 0),
      (fe = zn = null),
      (Qc = !1),
      (e & 8) !== 0 && (e |= e & 32));
    var a = t.entangledLanes;
    if (a !== 0)
      for (t = t.entanglements, a &= e; 0 < a;) {
        var n = 31 - re(a),
          u = 1 << n;
        ((e |= t[n]), (a &= ~u));
      }
    return ((el = e), iu(), l);
  }
  function Gr(t, e) {
    ((st = null),
      (A.H = zu),
      e === sn || e === yu
        ? ((e = lo()), (zt = 3))
        : e === Pf
          ? ((e = lo()), (zt = 4))
          : (zt =
              e === nr
                ? 8
                : e !== null &&
                    typeof e == "object" &&
                    typeof e.then == "function"
                  ? 6
                  : 1),
      (ge = e),
      ht === null && ((Ht = 1), Ru(t, Ae(e, t.current))));
  }
  function Qr() {
    var t = A.H;
    return ((A.H = zu), t === null ? zu : t);
  }
  function Xr() {
    var t = A.A;
    return ((A.A = cy), t);
  }
  function Kc() {
    ((Ht = 4),
      xl || ((pt & 4194048) !== pt && Oe.current !== null) || (Ma = !0),
      ((Al & 134217727) === 0 && (Fl & 134217727) === 0) ||
        wt === null ||
        zl(wt, pt, _e, !1));
  }
  function Jc(t, e, l) {
    var a = Tt;
    Tt |= 2;
    var n = Qr(),
      u = Xr();
    ((wt !== t || pt !== e) && ((Hu = null), Ua(t, e)), (e = !1));
    var c = Ht;
    t: do
      try {
        if (zt !== 0 && ht !== null) {
          var s = ht,
            m = ge;
          switch (zt) {
            case 8:
              (Lc(), (c = 6));
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              Oe.current === null && (e = !0);
              var p = zt;
              if (((zt = 0), (ge = null), ja(t, s, m, p), l && Ma)) {
                c = 0;
                break t;
              }
              break;
            default:
              ((p = zt), (zt = 0), (ge = null), ja(t, s, m, p));
          }
        }
        (oy(), (c = Ht));
        break;
      } catch (_) {
        Gr(t, _);
      }
    while (!0);
    return (
      e && t.shellSuspendCounter++,
      (Ke = Vl = null),
      (Tt = a),
      (A.H = n),
      (A.A = u),
      ht === null && ((wt = null), (pt = 0), iu()),
      c
    );
  }
  function oy() {
    for (; ht !== null;) Zr(ht);
  }
  function ry(t, e) {
    var l = Tt;
    Tt |= 2;
    var a = Qr(),
      n = Xr();
    wt !== t || pt !== e
      ? ((Hu = null), (Cu = we() + 500), Ua(t, e))
      : (Ma = Xa(t, e));
    t: do
      try {
        if (zt !== 0 && ht !== null) {
          e = ht;
          var u = ge;
          e: switch (zt) {
            case 1:
              ((zt = 0), (ge = null), ja(t, e, u, 1));
              break;
            case 2:
            case 9:
              if (to(u)) {
                ((zt = 0), (ge = null), kr(e));
                break;
              }
              ((e = function () {
                ((zt !== 2 && zt !== 9) || wt !== t || (zt = 7), He(t));
              }),
                u.then(e, e));
              break t;
            case 3:
              zt = 7;
              break t;
            case 4:
              zt = 5;
              break t;
            case 7:
              to(u)
                ? ((zt = 0), (ge = null), kr(e))
                : ((zt = 0), (ge = null), ja(t, e, u, 7));
              break;
            case 5:
              var c = null;
              switch (ht.tag) {
                case 26:
                  c = ht.memoizedState;
                case 5:
                case 27:
                  var s = ht;
                  if (!c || zd(c)) {
                    ((zt = 0), (ge = null));
                    var m = s.sibling;
                    if (m !== null) ht = m;
                    else {
                      var p = s.return;
                      p !== null ? ((ht = p), Yu(p)) : (ht = null);
                    }
                    break e;
                  }
              }
              ((zt = 0), (ge = null), ja(t, e, u, 5));
              break;
            case 6:
              ((zt = 0), (ge = null), ja(t, e, u, 6));
              break;
            case 8:
              (Lc(), (Ht = 6));
              break t;
            default:
              throw Error(f(462));
          }
        }
        dy();
        break;
      } catch (_) {
        Gr(t, _);
      }
    while (!0);
    return (
      (Ke = Vl = null),
      (A.H = a),
      (A.A = n),
      (Tt = l),
      ht !== null ? 0 : ((wt = null), (pt = 0), iu(), Ht)
    );
  }
  function dy() {
    for (; ht !== null && !jm();) Zr(ht);
  }
  function Zr(t) {
    var e = gr(t.alternate, t, el);
    ((t.memoizedProps = t.pendingProps), e === null ? Yu(t) : (ht = e));
  }
  function kr(t) {
    var e = t,
      l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = or(l, e, e.pendingProps, e.type, void 0, pt);
        break;
      case 11:
        e = or(l, e, e.pendingProps, e.type.render, e.ref, pt);
        break;
      case 5:
        fc(e);
      default:
        (br(l, e), (e = ht = kf(e, el)), (e = gr(l, e, el)));
    }
    ((t.memoizedProps = t.pendingProps), e === null ? Yu(t) : (ht = e));
  }
  function ja(t, e, l, a) {
    ((Ke = Vl = null), fc(e), (za = null), (vn = 0));
    var n = e.return;
    try {
      if (ey(t, n, e, l, pt)) {
        ((Ht = 1), Ru(t, Ae(l, t.current)), (ht = null));
        return;
      }
    } catch (u) {
      if (n !== null) throw ((ht = n), u);
      ((Ht = 1), Ru(t, Ae(l, t.current)), (ht = null));
      return;
    }
    e.flags & 32768
      ? (At || a === 1
          ? (t = !0)
          : Ma || (pt & 536870912) !== 0
            ? (t = !1)
            : ((xl = t = !0),
              (a === 2 || a === 9 || a === 3 || a === 6) &&
                ((a = Oe.current),
                a !== null && a.tag === 13 && (a.flags |= 16384))),
        Vr(e, t))
      : Yu(e);
  }
  function Yu(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        Vr(e, xl);
        return;
      }
      t = e.return;
      var l = ay(e.alternate, e, el);
      if (l !== null) {
        ht = l;
        return;
      }
      if (((e = e.sibling), e !== null)) {
        ht = e;
        return;
      }
      ht = e = t;
    } while (e !== null);
    Ht === 0 && (Ht = 5);
  }
  function Vr(t, e) {
    do {
      var l = ny(t.alternate, t);
      if (l !== null) {
        ((l.flags &= 32767), (ht = l));
        return;
      }
      if (
        ((l = t.return),
        l !== null &&
          ((l.flags |= 32768), (l.subtreeFlags = 0), (l.deletions = null)),
        !e && ((t = t.sibling), t !== null))
      ) {
        ht = t;
        return;
      }
      ht = t = l;
    } while (t !== null);
    ((Ht = 6), (ht = null));
  }
  function Lr(t, e, l, a, n, u, c, s, m) {
    t.cancelPendingCommit = null;
    do Gu();
    while (It !== 0);
    if ((Tt & 6) !== 0) throw Error(f(327));
    if (e !== null) {
      if (e === t.current) throw Error(f(177));
      if (
        ((u = e.lanes | e.childLanes),
        (u |= Bi),
        km(t, l, u, c, s, m),
        t === wt && ((ht = wt = null), (pt = 0)),
        (Da = e),
        (Tl = t),
        (wa = l),
        (Zc = u),
        (kc = n),
        (Cr = a),
        (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0
          ? ((t.callbackNode = null),
            (t.callbackPriority = 0),
            gy(Vn, function () {
              return (Fr(), null);
            }))
          : ((t.callbackNode = null), (t.callbackPriority = 0)),
        (a = (e.flags & 13878) !== 0),
        (e.subtreeFlags & 13878) !== 0 || a)
      ) {
        ((a = A.T), (A.T = null), (n = D.p), (D.p = 2), (c = Tt), (Tt |= 4));
        try {
          uy(t, e, l);
        } finally {
          ((Tt = c), (D.p = n), (A.T = a));
        }
      }
      ((It = 1), Kr(), Jr(), $r());
    }
  }
  function Kr() {
    if (It === 1) {
      It = 0;
      var t = Tl,
        e = Da,
        l = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || l) {
        ((l = A.T), (A.T = null));
        var a = D.p;
        D.p = 2;
        var n = Tt;
        Tt |= 4;
        try {
          Mr(e, t);
          var u = is,
            c = jf(t.containerInfo),
            s = u.focusedElem,
            m = u.selectionRange;
          if (
            c !== s &&
            s &&
            s.ownerDocument &&
            Uf(s.ownerDocument.documentElement, s)
          ) {
            if (m !== null && Ui(s)) {
              var p = m.start,
                _ = m.end;
              if ((_ === void 0 && (_ = p), "selectionStart" in s))
                ((s.selectionStart = p),
                  (s.selectionEnd = Math.min(_, s.value.length)));
              else {
                var M = s.ownerDocument || document,
                  S = (M && M.defaultView) || window;
                if (S.getSelection) {
                  var x = S.getSelection(),
                    tt = s.textContent.length,
                    F = Math.min(m.start, tt),
                    Nt = m.end === void 0 ? F : Math.min(m.end, tt);
                  !x.extend && F > Nt && ((c = Nt), (Nt = F), (F = c));
                  var v = wf(s, F),
                    h = wf(s, Nt);
                  if (
                    v &&
                    h &&
                    (x.rangeCount !== 1 ||
                      x.anchorNode !== v.node ||
                      x.anchorOffset !== v.offset ||
                      x.focusNode !== h.node ||
                      x.focusOffset !== h.offset)
                  ) {
                    var b = M.createRange();
                    (b.setStart(v.node, v.offset),
                      x.removeAllRanges(),
                      F > Nt
                        ? (x.addRange(b), x.extend(h.node, h.offset))
                        : (b.setEnd(h.node, h.offset), x.addRange(b)));
                  }
                }
              }
            }
            for (M = [], x = s; (x = x.parentNode);)
              x.nodeType === 1 &&
                M.push({ element: x, left: x.scrollLeft, top: x.scrollTop });
            for (
              typeof s.focus == "function" && s.focus(), s = 0;
              s < M.length;
              s++
            ) {
              var N = M[s];
              ((N.element.scrollLeft = N.left), (N.element.scrollTop = N.top));
            }
          }
          ((Iu = !!us), (is = us = null));
        } finally {
          ((Tt = n), (D.p = a), (A.T = l));
        }
      }
      ((t.current = e), (It = 2));
    }
  }
  function Jr() {
    if (It === 2) {
      It = 0;
      var t = Tl,
        e = Da,
        l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        ((l = A.T), (A.T = null));
        var a = D.p;
        D.p = 2;
        var n = Tt;
        Tt |= 4;
        try {
          zr(t, e.alternate, e);
        } finally {
          ((Tt = n), (D.p = a), (A.T = l));
        }
      }
      It = 3;
    }
  }
  function $r() {
    if (It === 4 || It === 3) {
      ((It = 0), qm());
      var t = Tl,
        e = Da,
        l = wa,
        a = Cr;
      (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0
        ? (It = 5)
        : ((It = 0), (Da = Tl = null), Wr(t, t.pendingLanes));
      var n = t.pendingLanes;
      if (
        (n === 0 && (El = null),
        di(l),
        (e = e.stateNode),
        oe && typeof oe.onCommitFiberRoot == "function")
      )
        try {
          oe.onCommitFiberRoot(Qa, e, void 0, (e.current.flags & 128) === 128);
        } catch {}
      if (a !== null) {
        ((e = A.T), (n = D.p), (D.p = 2), (A.T = null));
        try {
          for (var u = t.onRecoverableError, c = 0; c < a.length; c++) {
            var s = a[c];
            u(s.value, { componentStack: s.stack });
          }
        } finally {
          ((A.T = e), (D.p = n));
        }
      }
      ((wa & 3) !== 0 && Gu(),
        He(t),
        (n = t.pendingLanes),
        (l & 4194090) !== 0 && (n & 42) !== 0
          ? t === Vc
            ? On++
            : ((On = 0), (Vc = t))
          : (On = 0),
        _n(0));
    }
  }
  function Wr(t, e) {
    (t.pooledCacheLanes &= e) === 0 &&
      ((e = t.pooledCache), e != null && ((t.pooledCache = null), un(e)));
  }
  function Gu(t) {
    return (Kr(), Jr(), $r(), Fr());
  }
  function Fr() {
    if (It !== 5) return !1;
    var t = Tl,
      e = Zc;
    Zc = 0;
    var l = di(wa),
      a = A.T,
      n = D.p;
    try {
      ((D.p = 32 > l ? 32 : l), (A.T = null), (l = kc), (kc = null));
      var u = Tl,
        c = wa;
      if (((It = 0), (Da = Tl = null), (wa = 0), (Tt & 6) !== 0))
        throw Error(f(331));
      var s = Tt;
      if (
        ((Tt |= 4),
        jr(u.current),
        Dr(u, u.current, c, l),
        (Tt = s),
        _n(0, !1),
        oe && typeof oe.onPostCommitFiberRoot == "function")
      )
        try {
          oe.onPostCommitFiberRoot(Qa, u);
        } catch {}
      return !0;
    } finally {
      ((D.p = n), (A.T = a), Wr(t, e));
    }
  }
  function Ir(t, e, l) {
    ((e = Ae(l, e)),
      (e = Ec(t.stateNode, e, 2)),
      (t = hl(t, e, 2)),
      t !== null && (Za(t, 2), He(t)));
  }
  function Dt(t, e, l) {
    if (t.tag === 3) Ir(t, t, l);
    else
      for (; e !== null;) {
        if (e.tag === 3) {
          Ir(e, t, l);
          break;
        } else if (e.tag === 1) {
          var a = e.stateNode;
          if (
            typeof e.type.getDerivedStateFromError == "function" ||
            (typeof a.componentDidCatch == "function" &&
              (El === null || !El.has(a)))
          ) {
            ((t = Ae(l, t)),
              (l = lr(2)),
              (a = hl(e, l, 2)),
              a !== null && (ar(l, a, e, t), Za(a, 2), He(a)));
            break;
          }
        }
        e = e.return;
      }
  }
  function $c(t, e, l) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new sy();
      var n = new Set();
      a.set(e, n);
    } else ((n = a.get(e)), n === void 0 && ((n = new Set()), a.set(e, n)));
    n.has(l) ||
      ((Yc = !0), n.add(l), (t = my.bind(null, t, e, l)), e.then(t, t));
  }
  function my(t, e, l) {
    var a = t.pingCache;
    (a !== null && a.delete(e),
      (t.pingedLanes |= t.suspendedLanes & l),
      (t.warmLanes &= ~l),
      wt === t &&
        (pt & l) === l &&
        (Ht === 4 || (Ht === 3 && (pt & 62914560) === pt && 300 > we() - Xc)
          ? (Tt & 2) === 0 && Ua(t, 0)
          : (Gc |= l),
        Ra === pt && (Ra = 0)),
      He(t));
  }
  function Pr(t, e) {
    (e === 0 && (e = Ks()), (t = ya(t, e)), t !== null && (Za(t, e), He(t)));
  }
  function hy(t) {
    var e = t.memoizedState,
      l = 0;
    (e !== null && (l = e.retryLane), Pr(t, l));
  }
  function yy(t, e) {
    var l = 0;
    switch (t.tag) {
      case 13:
        var a = t.stateNode,
          n = t.memoizedState;
        n !== null && (l = n.retryLane);
        break;
      case 19:
        a = t.stateNode;
        break;
      case 22:
        a = t.stateNode._retryCache;
        break;
      default:
        throw Error(f(314));
    }
    (a !== null && a.delete(e), Pr(t, l));
  }
  function gy(t, e) {
    return jl(t, e);
  }
  var Qu = null,
    qa = null,
    Wc = !1,
    Xu = !1,
    Fc = !1,
    Il = 0;
  function He(t) {
    (t !== qa &&
      t.next === null &&
      (qa === null ? (Qu = qa = t) : (qa = qa.next = t)),
      (Xu = !0),
      Wc || ((Wc = !0), by()));
  }
  function _n(t, e) {
    if (!Fc && Xu) {
      Fc = !0;
      do
        for (var l = !1, a = Qu; a !== null;) {
          if (t !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var u = 0;
            else {
              var c = a.suspendedLanes,
                s = a.pingedLanes;
              ((u = (1 << (31 - re(42 | t) + 1)) - 1),
                (u &= n & ~(c & ~s)),
                (u = u & 201326741 ? (u & 201326741) | 1 : u ? u | 2 : 0));
            }
            u !== 0 && ((l = !0), ad(a, u));
          } else
            ((u = pt),
              (u = Jn(
                a,
                a === wt ? u : 0,
                a.cancelPendingCommit !== null || a.timeoutHandle !== -1,
              )),
              (u & 3) === 0 || Xa(a, u) || ((l = !0), ad(a, u)));
          a = a.next;
        }
      while (l);
      Fc = !1;
    }
  }
  function vy() {
    td();
  }
  function td() {
    Xu = Wc = !1;
    var t = 0;
    Il !== 0 && (Oy() && (t = Il), (Il = 0));
    for (var e = we(), l = null, a = Qu; a !== null;) {
      var n = a.next,
        u = ed(a, e);
      (u === 0
        ? ((a.next = null),
          l === null ? (Qu = n) : (l.next = n),
          n === null && (qa = l))
        : ((l = a), (t !== 0 || (u & 3) !== 0) && (Xu = !0)),
        (a = n));
    }
    _n(t);
  }
  function ed(t, e) {
    for (
      var l = t.suspendedLanes,
        a = t.pingedLanes,
        n = t.expirationTimes,
        u = t.pendingLanes & -62914561;
      0 < u;
    ) {
      var c = 31 - re(u),
        s = 1 << c,
        m = n[c];
      (m === -1
        ? ((s & l) === 0 || (s & a) !== 0) && (n[c] = Zm(s, e))
        : m <= e && (t.expiredLanes |= s),
        (u &= ~s));
    }
    if (
      ((e = wt),
      (l = pt),
      (l = Jn(
        t,
        t === e ? l : 0,
        t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
      )),
      (a = t.callbackNode),
      l === 0 ||
        (t === e && (zt === 2 || zt === 9)) ||
        t.cancelPendingCommit !== null)
    )
      return (
        a !== null && a !== null && cl(a),
        (t.callbackNode = null),
        (t.callbackPriority = 0)
      );
    if ((l & 3) === 0 || Xa(t, l)) {
      if (((e = l & -l), e === t.callbackPriority)) return e;
      switch ((a !== null && cl(a), di(l))) {
        case 2:
        case 8:
          l = ks;
          break;
        case 32:
          l = Vn;
          break;
        case 268435456:
          l = Vs;
          break;
        default:
          l = Vn;
      }
      return (
        (a = ld.bind(null, t)),
        (l = jl(l, a)),
        (t.callbackPriority = e),
        (t.callbackNode = l),
        e
      );
    }
    return (
      a !== null && a !== null && cl(a),
      (t.callbackPriority = 2),
      (t.callbackNode = null),
      2
    );
  }
  function ld(t, e) {
    if (It !== 0 && It !== 5)
      return ((t.callbackNode = null), (t.callbackPriority = 0), null);
    var l = t.callbackNode;
    if (Gu() && t.callbackNode !== l) return null;
    var a = pt;
    return (
      (a = Jn(
        t,
        t === wt ? a : 0,
        t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
      )),
      a === 0
        ? null
        : (Br(t, a, e),
          ed(t, we()),
          t.callbackNode != null && t.callbackNode === l
            ? ld.bind(null, t)
            : null)
    );
  }
  function ad(t, e) {
    if (Gu()) return null;
    Br(t, e, !0);
  }
  function by() {
    Ny(function () {
      (Tt & 6) !== 0 ? jl(Zs, vy) : td();
    });
  }
  function Ic() {
    return (Il === 0 && (Il = Ls()), Il);
  }
  function nd(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean"
      ? null
      : typeof t == "function"
        ? t
        : Pn("" + t);
  }
  function ud(t, e) {
    var l = e.ownerDocument.createElement("input");
    return (
      (l.name = e.name),
      (l.value = e.value),
      t.id && l.setAttribute("form", t.id),
      e.parentNode.insertBefore(l, e),
      (t = new FormData(t)),
      l.parentNode.removeChild(l),
      t
    );
  }
  function py(t, e, l, a, n) {
    if (e === "submit" && l && l.stateNode === n) {
      var u = nd((n[ue] || null).action),
        c = a.submitter;
      c &&
        ((e = (e = c[ue] || null)
          ? nd(e.formAction)
          : c.getAttribute("formAction")),
        e !== null && ((u = e), (c = null)));
      var s = new au("action", "action", null, a, n);
      t.push({
        event: s,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (a.defaultPrevented) {
                if (Il !== 0) {
                  var m = c ? ud(n, c) : new FormData(n);
                  bc(
                    l,
                    { pending: !0, data: m, method: n.method, action: u },
                    null,
                    m,
                  );
                }
              } else
                typeof u == "function" &&
                  (s.preventDefault(),
                  (m = c ? ud(n, c) : new FormData(n)),
                  bc(
                    l,
                    { pending: !0, data: m, method: n.method, action: u },
                    u,
                    m,
                  ));
            },
            currentTarget: n,
          },
        ],
      });
    }
  }
  for (var Pc = 0; Pc < Hi.length; Pc++) {
    var ts = Hi[Pc],
      Sy = ts.toLowerCase(),
      xy = ts[0].toUpperCase() + ts.slice(1);
    Me(Sy, "on" + xy);
  }
  (Me(Hf, "onAnimationEnd"),
    Me(Bf, "onAnimationIteration"),
    Me(Yf, "onAnimationStart"),
    Me("dblclick", "onDoubleClick"),
    Me("focusin", "onFocus"),
    Me("focusout", "onBlur"),
    Me(Bh, "onTransitionRun"),
    Me(Yh, "onTransitionStart"),
    Me(Gh, "onTransitionCancel"),
    Me(Gf, "onTransitionEnd"),
    ua("onMouseEnter", ["mouseout", "mouseover"]),
    ua("onMouseLeave", ["mouseout", "mouseover"]),
    ua("onPointerEnter", ["pointerout", "pointerover"]),
    ua("onPointerLeave", ["pointerout", "pointerover"]),
    Cl(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    ),
    Cl(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    ),
    Cl("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    Cl(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    ),
    Cl(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    ),
    Cl(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    ));
  var Nn =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    Ay = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(Nn),
    );
  function id(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var a = t[l],
        n = a.event;
      a = a.listeners;
      t: {
        var u = void 0;
        if (e)
          for (var c = a.length - 1; 0 <= c; c--) {
            var s = a[c],
              m = s.instance,
              p = s.currentTarget;
            if (((s = s.listener), m !== u && n.isPropagationStopped()))
              break t;
            ((u = s), (n.currentTarget = p));
            try {
              u(n);
            } catch (_) {
              Mu(_);
            }
            ((n.currentTarget = null), (u = m));
          }
        else
          for (c = 0; c < a.length; c++) {
            if (
              ((s = a[c]),
              (m = s.instance),
              (p = s.currentTarget),
              (s = s.listener),
              m !== u && n.isPropagationStopped())
            )
              break t;
            ((u = s), (n.currentTarget = p));
            try {
              u(n);
            } catch (_) {
              Mu(_);
            }
            ((n.currentTarget = null), (u = m));
          }
      }
    }
  }
  function yt(t, e) {
    var l = e[mi];
    l === void 0 && (l = e[mi] = new Set());
    var a = t + "__bubble";
    l.has(a) || (cd(e, t, 2, !1), l.add(a));
  }
  function es(t, e, l) {
    var a = 0;
    (e && (a |= 4), cd(l, t, a, e));
  }
  var Zu = "_reactListening" + Math.random().toString(36).slice(2);
  function ls(t) {
    if (!t[Zu]) {
      ((t[Zu] = !0),
        Is.forEach(function (l) {
          l !== "selectionchange" && (Ay.has(l) || es(l, !1, t), es(l, !0, t));
        }));
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Zu] || ((e[Zu] = !0), es("selectionchange", !1, e));
    }
  }
  function cd(t, e, l, a) {
    switch (Dd(e)) {
      case 2:
        var n = $y;
        break;
      case 8:
        n = Wy;
        break;
      default:
        n = gs;
    }
    ((l = n.bind(null, e, l, t)),
      (n = void 0),
      !Ti ||
        (e !== "touchstart" && e !== "touchmove" && e !== "wheel") ||
        (n = !0),
      a
        ? n !== void 0
          ? t.addEventListener(e, l, { capture: !0, passive: n })
          : t.addEventListener(e, l, !0)
        : n !== void 0
          ? t.addEventListener(e, l, { passive: n })
          : t.addEventListener(e, l, !1));
  }
  function as(t, e, l, a, n) {
    var u = a;
    if ((e & 1) === 0 && (e & 2) === 0 && a !== null)
      t: for (;;) {
        if (a === null) return;
        var c = a.tag;
        if (c === 3 || c === 4) {
          var s = a.stateNode.containerInfo;
          if (s === n) break;
          if (c === 4)
            for (c = a.return; c !== null;) {
              var m = c.tag;
              if ((m === 3 || m === 4) && c.stateNode.containerInfo === n)
                return;
              c = c.return;
            }
          for (; s !== null;) {
            if (((c = la(s)), c === null)) return;
            if (((m = c.tag), m === 5 || m === 6 || m === 26 || m === 27)) {
              a = u = c;
              continue t;
            }
            s = s.parentNode;
          }
        }
        a = a.return;
      }
    mf(function () {
      var p = u,
        _ = Ai(l),
        M = [];
      t: {
        var S = Qf.get(t);
        if (S !== void 0) {
          var x = au,
            tt = t;
          switch (t) {
            case "keypress":
              if (eu(l) === 0) break t;
            case "keydown":
            case "keyup":
              x = gh;
              break;
            case "focusin":
              ((tt = "focus"), (x = Ni));
              break;
            case "focusout":
              ((tt = "blur"), (x = Ni));
              break;
            case "beforeblur":
            case "afterblur":
              x = Ni;
              break;
            case "click":
              if (l.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              x = gf;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              x = nh;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              x = ph;
              break;
            case Hf:
            case Bf:
            case Yf:
              x = ch;
              break;
            case Gf:
              x = xh;
              break;
            case "scroll":
            case "scrollend":
              x = lh;
              break;
            case "wheel":
              x = Eh;
              break;
            case "copy":
            case "cut":
            case "paste":
              x = fh;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              x = bf;
              break;
            case "toggle":
            case "beforetoggle":
              x = zh;
          }
          var F = (e & 4) !== 0,
            Nt = !F && (t === "scroll" || t === "scrollend"),
            v = F ? (S !== null ? S + "Capture" : null) : S;
          F = [];
          for (var h = p, b; h !== null;) {
            var N = h;
            if (
              ((b = N.stateNode),
              (N = N.tag),
              (N !== 5 && N !== 26 && N !== 27) ||
                b === null ||
                v === null ||
                ((N = La(h, v)), N != null && F.push(Mn(h, N, b))),
              Nt)
            )
              break;
            h = h.return;
          }
          0 < F.length &&
            ((S = new x(S, tt, null, l, _)),
            M.push({ event: S, listeners: F }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (
            ((S = t === "mouseover" || t === "pointerover"),
            (x = t === "mouseout" || t === "pointerout"),
            S &&
              l !== xi &&
              (tt = l.relatedTarget || l.fromElement) &&
              (la(tt) || tt[ea]))
          )
            break t;
          if (
            (x || S) &&
            ((S =
              _.window === _
                ? _
                : (S = _.ownerDocument)
                  ? S.defaultView || S.parentWindow
                  : window),
            x
              ? ((tt = l.relatedTarget || l.toElement),
                (x = p),
                (tt = tt ? la(tt) : null),
                tt !== null &&
                  ((Nt = T(tt)),
                  (F = tt.tag),
                  tt !== Nt || (F !== 5 && F !== 27 && F !== 6)) &&
                  (tt = null))
              : ((x = null), (tt = p)),
            x !== tt)
          ) {
            if (
              ((F = gf),
              (N = "onMouseLeave"),
              (v = "onMouseEnter"),
              (h = "mouse"),
              (t === "pointerout" || t === "pointerover") &&
                ((F = bf),
                (N = "onPointerLeave"),
                (v = "onPointerEnter"),
                (h = "pointer")),
              (Nt = x == null ? S : Va(x)),
              (b = tt == null ? S : Va(tt)),
              (S = new F(N, h + "leave", x, l, _)),
              (S.target = Nt),
              (S.relatedTarget = b),
              (N = null),
              la(_) === p &&
                ((F = new F(v, h + "enter", tt, l, _)),
                (F.target = b),
                (F.relatedTarget = Nt),
                (N = F)),
              (Nt = N),
              x && tt)
            )
              e: {
                for (F = x, v = tt, h = 0, b = F; b; b = Ca(b)) h++;
                for (b = 0, N = v; N; N = Ca(N)) b++;
                for (; 0 < h - b;) ((F = Ca(F)), h--);
                for (; 0 < b - h;) ((v = Ca(v)), b--);
                for (; h--;) {
                  if (F === v || (v !== null && F === v.alternate)) break e;
                  ((F = Ca(F)), (v = Ca(v)));
                }
                F = null;
              }
            else F = null;
            (x !== null && sd(M, S, x, F, !1),
              tt !== null && Nt !== null && sd(M, Nt, tt, F, !0));
          }
        }
        t: {
          if (
            ((S = p ? Va(p) : window),
            (x = S.nodeName && S.nodeName.toLowerCase()),
            x === "select" || (x === "input" && S.type === "file"))
          )
            var k = Of;
          else if (Tf(S))
            if (_f) k = qh;
            else {
              k = Uh;
              var ot = wh;
            }
          else
            ((x = S.nodeName),
              !x ||
              x.toLowerCase() !== "input" ||
              (S.type !== "checkbox" && S.type !== "radio")
                ? p && Si(p.elementType) && (k = Of)
                : (k = jh));
          if (k && (k = k(t, p))) {
            zf(M, k, l, _);
            break t;
          }
          (ot && ot(t, S, p),
            t === "focusout" &&
              p &&
              S.type === "number" &&
              p.memoizedProps.value != null &&
              pi(S, "number", S.value));
        }
        switch (((ot = p ? Va(p) : window), t)) {
          case "focusin":
            (Tf(ot) || ot.contentEditable === "true") &&
              ((da = ot), (ji = p), (tn = null));
            break;
          case "focusout":
            tn = ji = da = null;
            break;
          case "mousedown":
            qi = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((qi = !1), qf(M, l, _));
            break;
          case "selectionchange":
            if (Hh) break;
          case "keydown":
          case "keyup":
            qf(M, l, _);
        }
        var K;
        if (Ri)
          t: {
            switch (t) {
              case "compositionstart":
                var I = "onCompositionStart";
                break t;
              case "compositionend":
                I = "onCompositionEnd";
                break t;
              case "compositionupdate":
                I = "onCompositionUpdate";
                break t;
            }
            I = void 0;
          }
        else
          ra
            ? Af(t, l) && (I = "onCompositionEnd")
            : t === "keydown" &&
              l.keyCode === 229 &&
              (I = "onCompositionStart");
        (I &&
          (pf &&
            l.locale !== "ko" &&
            (ra || I !== "onCompositionStart"
              ? I === "onCompositionEnd" && ra && (K = hf())
              : ((ol = _),
                (zi = "value" in ol ? ol.value : ol.textContent),
                (ra = !0))),
          (ot = ku(p, I)),
          0 < ot.length &&
            ((I = new vf(I, t, null, l, _)),
            M.push({ event: I, listeners: ot }),
            K ? (I.data = K) : ((K = Ef(l)), K !== null && (I.data = K)))),
          (K = _h ? Nh(t, l) : Mh(t, l)) &&
            ((I = ku(p, "onBeforeInput")),
            0 < I.length &&
              ((ot = new vf("onBeforeInput", "beforeinput", null, l, _)),
              M.push({ event: ot, listeners: I }),
              (ot.data = K))),
          py(M, t, p, l, _));
      }
      id(M, e);
    });
  }
  function Mn(t, e, l) {
    return { instance: t, listener: e, currentTarget: l };
  }
  function ku(t, e) {
    for (var l = e + "Capture", a = []; t !== null;) {
      var n = t,
        u = n.stateNode;
      if (
        ((n = n.tag),
        (n !== 5 && n !== 26 && n !== 27) ||
          u === null ||
          ((n = La(t, l)),
          n != null && a.unshift(Mn(t, n, u)),
          (n = La(t, e)),
          n != null && a.push(Mn(t, n, u))),
        t.tag === 3)
      )
        return a;
      t = t.return;
    }
    return [];
  }
  function Ca(t) {
    if (t === null) return null;
    do t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function sd(t, e, l, a, n) {
    for (var u = e._reactName, c = []; l !== null && l !== a;) {
      var s = l,
        m = s.alternate,
        p = s.stateNode;
      if (((s = s.tag), m !== null && m === a)) break;
      ((s !== 5 && s !== 26 && s !== 27) ||
        p === null ||
        ((m = p),
        n
          ? ((p = La(l, u)), p != null && c.unshift(Mn(l, p, m)))
          : n || ((p = La(l, u)), p != null && c.push(Mn(l, p, m)))),
        (l = l.return));
    }
    c.length !== 0 && t.push({ event: e, listeners: c });
  }
  var Ey = /\r\n?/g,
    Ty = /\u0000|\uFFFD/g;
  function fd(t) {
    return (typeof t == "string" ? t : "" + t)
      .replace(
        Ey,
        `
`,
      )
      .replace(Ty, "");
  }
  function od(t, e) {
    return ((e = fd(e)), fd(t) === e);
  }
  function Vu() {}
  function _t(t, e, l, a, n, u) {
    switch (l) {
      case "children":
        typeof a == "string"
          ? e === "body" || (e === "textarea" && a === "") || sa(t, a)
          : (typeof a == "number" || typeof a == "bigint") &&
            e !== "body" &&
            sa(t, "" + a);
        break;
      case "className":
        Wn(t, "class", a);
        break;
      case "tabIndex":
        Wn(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Wn(t, l, a);
        break;
      case "style":
        rf(t, a, u);
        break;
      case "data":
        if (e !== "object") {
          Wn(t, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (e !== "a" || l !== "href")) {
          t.removeAttribute(l);
          break;
        }
        if (
          a == null ||
          typeof a == "function" ||
          typeof a == "symbol" ||
          typeof a == "boolean"
        ) {
          t.removeAttribute(l);
          break;
        }
        ((a = Pn("" + a)), t.setAttribute(l, a));
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          t.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
          );
          break;
        } else
          typeof u == "function" &&
            (l === "formAction"
              ? (e !== "input" && _t(t, e, "name", n.name, n, null),
                _t(t, e, "formEncType", n.formEncType, n, null),
                _t(t, e, "formMethod", n.formMethod, n, null),
                _t(t, e, "formTarget", n.formTarget, n, null))
              : (_t(t, e, "encType", n.encType, n, null),
                _t(t, e, "method", n.method, n, null),
                _t(t, e, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(l);
          break;
        }
        ((a = Pn("" + a)), t.setAttribute(l, a));
        break;
      case "onClick":
        a != null && (t.onclick = Vu);
        break;
      case "onScroll":
        a != null && yt("scroll", t);
        break;
      case "onScrollEnd":
        a != null && yt("scrollend", t);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a)) throw Error(f(61));
          if (((l = a.__html), l != null)) {
            if (n.children != null) throw Error(f(60));
            t.innerHTML = l;
          }
        }
        break;
      case "multiple":
        t.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        t.muted = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (
          a == null ||
          typeof a == "function" ||
          typeof a == "boolean" ||
          typeof a == "symbol"
        ) {
          t.removeAttribute("xlink:href");
          break;
        }
        ((l = Pn("" + a)),
          t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", l));
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol"
          ? t.setAttribute(l, "" + a)
          : t.removeAttribute(l);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        a && typeof a != "function" && typeof a != "symbol"
          ? t.setAttribute(l, "")
          : t.removeAttribute(l);
        break;
      case "capture":
      case "download":
        a === !0
          ? t.setAttribute(l, "")
          : a !== !1 &&
              a != null &&
              typeof a != "function" &&
              typeof a != "symbol"
            ? t.setAttribute(l, a)
            : t.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null &&
        typeof a != "function" &&
        typeof a != "symbol" &&
        !isNaN(a) &&
        1 <= a
          ? t.setAttribute(l, a)
          : t.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a)
          ? t.removeAttribute(l)
          : t.setAttribute(l, a);
        break;
      case "popover":
        (yt("beforetoggle", t), yt("toggle", t), $n(t, "popover", a));
        break;
      case "xlinkActuate":
        Xe(t, "http://www.w3.org/1999/xlink", "xlink:actuate", a);
        break;
      case "xlinkArcrole":
        Xe(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", a);
        break;
      case "xlinkRole":
        Xe(t, "http://www.w3.org/1999/xlink", "xlink:role", a);
        break;
      case "xlinkShow":
        Xe(t, "http://www.w3.org/1999/xlink", "xlink:show", a);
        break;
      case "xlinkTitle":
        Xe(t, "http://www.w3.org/1999/xlink", "xlink:title", a);
        break;
      case "xlinkType":
        Xe(t, "http://www.w3.org/1999/xlink", "xlink:type", a);
        break;
      case "xmlBase":
        Xe(t, "http://www.w3.org/XML/1998/namespace", "xml:base", a);
        break;
      case "xmlLang":
        Xe(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", a);
        break;
      case "xmlSpace":
        Xe(t, "http://www.w3.org/XML/1998/namespace", "xml:space", a);
        break;
      case "is":
        $n(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < l.length) ||
          (l[0] !== "o" && l[0] !== "O") ||
          (l[1] !== "n" && l[1] !== "N")) &&
          ((l = th.get(l) || l), $n(t, l, a));
    }
  }
  function ns(t, e, l, a, n, u) {
    switch (l) {
      case "style":
        rf(t, a, u);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a)) throw Error(f(61));
          if (((l = a.__html), l != null)) {
            if (n.children != null) throw Error(f(60));
            t.innerHTML = l;
          }
        }
        break;
      case "children":
        typeof a == "string"
          ? sa(t, a)
          : (typeof a == "number" || typeof a == "bigint") && sa(t, "" + a);
        break;
      case "onScroll":
        a != null && yt("scroll", t);
        break;
      case "onScrollEnd":
        a != null && yt("scrollend", t);
        break;
      case "onClick":
        a != null && (t.onclick = Vu);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!Ps.hasOwnProperty(l))
          t: {
            if (
              l[0] === "o" &&
              l[1] === "n" &&
              ((n = l.endsWith("Capture")),
              (e = l.slice(2, n ? l.length - 7 : void 0)),
              (u = t[ue] || null),
              (u = u != null ? u[l] : null),
              typeof u == "function" && t.removeEventListener(e, u, n),
              typeof a == "function")
            ) {
              (typeof u != "function" &&
                u !== null &&
                (l in t
                  ? (t[l] = null)
                  : t.hasAttribute(l) && t.removeAttribute(l)),
                t.addEventListener(e, a, n));
              break t;
            }
            l in t
              ? (t[l] = a)
              : a === !0
                ? t.setAttribute(l, "")
                : $n(t, l, a);
          }
    }
  }
  function Pt(t, e, l) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        (yt("error", t), yt("load", t));
        var a = !1,
          n = !1,
          u;
        for (u in l)
          if (l.hasOwnProperty(u)) {
            var c = l[u];
            if (c != null)
              switch (u) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(f(137, e));
                default:
                  _t(t, e, u, c, l, null);
              }
          }
        (n && _t(t, e, "srcSet", l.srcSet, l, null),
          a && _t(t, e, "src", l.src, l, null));
        return;
      case "input":
        yt("invalid", t);
        var s = (u = c = n = null),
          m = null,
          p = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var _ = l[a];
            if (_ != null)
              switch (a) {
                case "name":
                  n = _;
                  break;
                case "type":
                  c = _;
                  break;
                case "checked":
                  m = _;
                  break;
                case "defaultChecked":
                  p = _;
                  break;
                case "value":
                  u = _;
                  break;
                case "defaultValue":
                  s = _;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (_ != null) throw Error(f(137, e));
                  break;
                default:
                  _t(t, e, a, _, l, null);
              }
          }
        (cf(t, u, s, m, p, c, n, !1), Fn(t));
        return;
      case "select":
        (yt("invalid", t), (a = c = u = null));
        for (n in l)
          if (l.hasOwnProperty(n) && ((s = l[n]), s != null))
            switch (n) {
              case "value":
                u = s;
                break;
              case "defaultValue":
                c = s;
                break;
              case "multiple":
                a = s;
              default:
                _t(t, e, n, s, l, null);
            }
        ((e = u),
          (l = c),
          (t.multiple = !!a),
          e != null ? ca(t, !!a, e, !1) : l != null && ca(t, !!a, l, !0));
        return;
      case "textarea":
        (yt("invalid", t), (u = n = a = null));
        for (c in l)
          if (l.hasOwnProperty(c) && ((s = l[c]), s != null))
            switch (c) {
              case "value":
                a = s;
                break;
              case "defaultValue":
                n = s;
                break;
              case "children":
                u = s;
                break;
              case "dangerouslySetInnerHTML":
                if (s != null) throw Error(f(91));
                break;
              default:
                _t(t, e, c, s, l, null);
            }
        (ff(t, a, n, u), Fn(t));
        return;
      case "option":
        for (m in l)
          if (l.hasOwnProperty(m) && ((a = l[m]), a != null))
            switch (m) {
              case "selected":
                t.selected =
                  a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                _t(t, e, m, a, l, null);
            }
        return;
      case "dialog":
        (yt("beforetoggle", t),
          yt("toggle", t),
          yt("cancel", t),
          yt("close", t));
        break;
      case "iframe":
      case "object":
        yt("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Nn.length; a++) yt(Nn[a], t);
        break;
      case "image":
        (yt("error", t), yt("load", t));
        break;
      case "details":
        yt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        (yt("error", t), yt("load", t));
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (p in l)
          if (l.hasOwnProperty(p) && ((a = l[p]), a != null))
            switch (p) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(f(137, e));
              default:
                _t(t, e, p, a, l, null);
            }
        return;
      default:
        if (Si(e)) {
          for (_ in l)
            l.hasOwnProperty(_) &&
              ((a = l[_]), a !== void 0 && ns(t, e, _, a, l, void 0));
          return;
        }
    }
    for (s in l)
      l.hasOwnProperty(s) && ((a = l[s]), a != null && _t(t, e, s, a, l, null));
  }
  function zy(t, e, l, a) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var n = null,
          u = null,
          c = null,
          s = null,
          m = null,
          p = null,
          _ = null;
        for (x in l) {
          var M = l[x];
          if (l.hasOwnProperty(x) && M != null)
            switch (x) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                m = M;
              default:
                a.hasOwnProperty(x) || _t(t, e, x, null, a, M);
            }
        }
        for (var S in a) {
          var x = a[S];
          if (((M = l[S]), a.hasOwnProperty(S) && (x != null || M != null)))
            switch (S) {
              case "type":
                u = x;
                break;
              case "name":
                n = x;
                break;
              case "checked":
                p = x;
                break;
              case "defaultChecked":
                _ = x;
                break;
              case "value":
                c = x;
                break;
              case "defaultValue":
                s = x;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (x != null) throw Error(f(137, e));
                break;
              default:
                x !== M && _t(t, e, S, x, a, M);
            }
        }
        bi(t, c, s, m, p, _, u, n);
        return;
      case "select":
        x = c = s = S = null;
        for (u in l)
          if (((m = l[u]), l.hasOwnProperty(u) && m != null))
            switch (u) {
              case "value":
                break;
              case "multiple":
                x = m;
              default:
                a.hasOwnProperty(u) || _t(t, e, u, null, a, m);
            }
        for (n in a)
          if (
            ((u = a[n]),
            (m = l[n]),
            a.hasOwnProperty(n) && (u != null || m != null))
          )
            switch (n) {
              case "value":
                S = u;
                break;
              case "defaultValue":
                s = u;
                break;
              case "multiple":
                c = u;
              default:
                u !== m && _t(t, e, n, u, a, m);
            }
        ((e = s),
          (l = c),
          (a = x),
          S != null
            ? ca(t, !!l, S, !1)
            : !!a != !!l &&
              (e != null ? ca(t, !!l, e, !0) : ca(t, !!l, l ? [] : "", !1)));
        return;
      case "textarea":
        x = S = null;
        for (s in l)
          if (
            ((n = l[s]),
            l.hasOwnProperty(s) && n != null && !a.hasOwnProperty(s))
          )
            switch (s) {
              case "value":
                break;
              case "children":
                break;
              default:
                _t(t, e, s, null, a, n);
            }
        for (c in a)
          if (
            ((n = a[c]),
            (u = l[c]),
            a.hasOwnProperty(c) && (n != null || u != null))
          )
            switch (c) {
              case "value":
                S = n;
                break;
              case "defaultValue":
                x = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(f(91));
                break;
              default:
                n !== u && _t(t, e, c, n, a, u);
            }
        sf(t, S, x);
        return;
      case "option":
        for (var tt in l)
          if (
            ((S = l[tt]),
            l.hasOwnProperty(tt) && S != null && !a.hasOwnProperty(tt))
          )
            switch (tt) {
              case "selected":
                t.selected = !1;
                break;
              default:
                _t(t, e, tt, null, a, S);
            }
        for (m in a)
          if (
            ((S = a[m]),
            (x = l[m]),
            a.hasOwnProperty(m) && S !== x && (S != null || x != null))
          )
            switch (m) {
              case "selected":
                t.selected =
                  S && typeof S != "function" && typeof S != "symbol";
                break;
              default:
                _t(t, e, m, S, a, x);
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var F in l)
          ((S = l[F]),
            l.hasOwnProperty(F) &&
              S != null &&
              !a.hasOwnProperty(F) &&
              _t(t, e, F, null, a, S));
        for (p in a)
          if (
            ((S = a[p]),
            (x = l[p]),
            a.hasOwnProperty(p) && S !== x && (S != null || x != null))
          )
            switch (p) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (S != null) throw Error(f(137, e));
                break;
              default:
                _t(t, e, p, S, a, x);
            }
        return;
      default:
        if (Si(e)) {
          for (var Nt in l)
            ((S = l[Nt]),
              l.hasOwnProperty(Nt) &&
                S !== void 0 &&
                !a.hasOwnProperty(Nt) &&
                ns(t, e, Nt, void 0, a, S));
          for (_ in a)
            ((S = a[_]),
              (x = l[_]),
              !a.hasOwnProperty(_) ||
                S === x ||
                (S === void 0 && x === void 0) ||
                ns(t, e, _, S, a, x));
          return;
        }
    }
    for (var v in l)
      ((S = l[v]),
        l.hasOwnProperty(v) &&
          S != null &&
          !a.hasOwnProperty(v) &&
          _t(t, e, v, null, a, S));
    for (M in a)
      ((S = a[M]),
        (x = l[M]),
        !a.hasOwnProperty(M) ||
          S === x ||
          (S == null && x == null) ||
          _t(t, e, M, S, a, x));
  }
  var us = null,
    is = null;
  function Lu(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function rd(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function dd(t, e) {
    if (t === 0)
      switch (e) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && e === "foreignObject" ? 0 : t;
  }
  function cs(t, e) {
    return (
      t === "textarea" ||
      t === "noscript" ||
      typeof e.children == "string" ||
      typeof e.children == "number" ||
      typeof e.children == "bigint" ||
      (typeof e.dangerouslySetInnerHTML == "object" &&
        e.dangerouslySetInnerHTML !== null &&
        e.dangerouslySetInnerHTML.__html != null)
    );
  }
  var ss = null;
  function Oy() {
    var t = window.event;
    return t && t.type === "popstate"
      ? t === ss
        ? !1
        : ((ss = t), !0)
      : ((ss = null), !1);
  }
  var md = typeof setTimeout == "function" ? setTimeout : void 0,
    _y = typeof clearTimeout == "function" ? clearTimeout : void 0,
    hd = typeof Promise == "function" ? Promise : void 0,
    Ny =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof hd < "u"
          ? function (t) {
              return hd.resolve(null).then(t).catch(My);
            }
          : md;
  function My(t) {
    setTimeout(function () {
      throw t;
    });
  }
  function Ol(t) {
    return t === "head";
  }
  function yd(t, e) {
    var l = e,
      a = 0,
      n = 0;
    do {
      var u = l.nextSibling;
      if ((t.removeChild(l), u && u.nodeType === 8))
        if (((l = u.data), l === "/$")) {
          if (0 < a && 8 > a) {
            l = a;
            var c = t.ownerDocument;
            if ((l & 1 && Rn(c.documentElement), l & 2 && Rn(c.body), l & 4))
              for (l = c.head, Rn(l), c = l.firstChild; c;) {
                var s = c.nextSibling,
                  m = c.nodeName;
                (c[ka] ||
                  m === "SCRIPT" ||
                  m === "STYLE" ||
                  (m === "LINK" && c.rel.toLowerCase() === "stylesheet") ||
                  l.removeChild(c),
                  (c = s));
              }
          }
          if (n === 0) {
            (t.removeChild(u), Bn(e));
            return;
          }
          n--;
        } else
          l === "$" || l === "$?" || l === "$!"
            ? n++
            : (a = l.charCodeAt(0) - 48);
      else a = 0;
      l = u;
    } while (l);
    Bn(e);
  }
  function fs(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e;) {
      var l = e;
      switch (((e = e.nextSibling), l.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          (fs(l), hi(l));
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(l);
    }
  }
  function Ry(t, e, l, a) {
    for (; t.nodeType === 1;) {
      var n = l;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden")) break;
      } else if (a) {
        if (!t[ka])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (
                ((u = t.getAttribute("rel")),
                u === "stylesheet" && t.hasAttribute("data-precedence"))
              )
                break;
              if (
                u !== n.rel ||
                t.getAttribute("href") !==
                  (n.href == null || n.href === "" ? null : n.href) ||
                t.getAttribute("crossorigin") !==
                  (n.crossOrigin == null ? null : n.crossOrigin) ||
                t.getAttribute("title") !== (n.title == null ? null : n.title)
              )
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (
                ((u = t.getAttribute("src")),
                (u !== (n.src == null ? null : n.src) ||
                  t.getAttribute("type") !== (n.type == null ? null : n.type) ||
                  t.getAttribute("crossorigin") !==
                    (n.crossOrigin == null ? null : n.crossOrigin)) &&
                  u &&
                  t.hasAttribute("async") &&
                  !t.hasAttribute("itemprop"))
              )
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var u = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && t.getAttribute("name") === u) return t;
      } else return t;
      if (((t = De(t.nextSibling)), t === null)) break;
    }
    return null;
  }
  function Dy(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3;)
      if (
        ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") &&
          !l) ||
        ((t = De(t.nextSibling)), t === null)
      )
        return null;
    return t;
  }
  function os(t) {
    return (
      t.data === "$!" ||
      (t.data === "$?" && t.ownerDocument.readyState === "complete")
    );
  }
  function wy(t, e) {
    var l = t.ownerDocument;
    if (t.data !== "$?" || l.readyState === "complete") e();
    else {
      var a = function () {
        (e(), l.removeEventListener("DOMContentLoaded", a));
      };
      (l.addEventListener("DOMContentLoaded", a), (t._reactRetry = a));
    }
  }
  function De(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (
          ((e = t.data),
          e === "$" || e === "$!" || e === "$?" || e === "F!" || e === "F")
        )
          break;
        if (e === "/$") return null;
      }
    }
    return t;
  }
  var rs = null;
  function gd(t) {
    t = t.previousSibling;
    for (var e = 0; t;) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "$" || l === "$!" || l === "$?") {
          if (e === 0) return t;
          e--;
        } else l === "/$" && e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function vd(t, e, l) {
    switch (((e = Lu(l)), t)) {
      case "html":
        if (((t = e.documentElement), !t)) throw Error(f(452));
        return t;
      case "head":
        if (((t = e.head), !t)) throw Error(f(453));
        return t;
      case "body":
        if (((t = e.body), !t)) throw Error(f(454));
        return t;
      default:
        throw Error(f(451));
    }
  }
  function Rn(t) {
    for (var e = t.attributes; e.length;) t.removeAttributeNode(e[0]);
    hi(t);
  }
  var Ne = new Map(),
    bd = new Set();
  function Ku(t) {
    return typeof t.getRootNode == "function"
      ? t.getRootNode()
      : t.nodeType === 9
        ? t
        : t.ownerDocument;
  }
  var ll = D.d;
  D.d = { f: Uy, r: jy, D: qy, C: Cy, L: Hy, m: By, X: Gy, S: Yy, M: Qy };
  function Uy() {
    var t = ll.f(),
      e = Bu();
    return t || e;
  }
  function jy(t) {
    var e = aa(t);
    e !== null && e.tag === 5 && e.type === "form" ? Bo(e) : ll.r(t);
  }
  var Ha = typeof document > "u" ? null : document;
  function pd(t, e, l) {
    var a = Ha;
    if (a && typeof e == "string" && e) {
      var n = xe(e);
      ((n = 'link[rel="' + t + '"][href="' + n + '"]'),
        typeof l == "string" && (n += '[crossorigin="' + l + '"]'),
        bd.has(n) ||
          (bd.add(n),
          (t = { rel: t, crossOrigin: l, href: e }),
          a.querySelector(n) === null &&
            ((e = a.createElement("link")),
            Pt(e, "link", t),
            Kt(e),
            a.head.appendChild(e))));
    }
  }
  function qy(t) {
    (ll.D(t), pd("dns-prefetch", t, null));
  }
  function Cy(t, e) {
    (ll.C(t, e), pd("preconnect", t, e));
  }
  function Hy(t, e, l) {
    ll.L(t, e, l);
    var a = Ha;
    if (a && t && e) {
      var n = 'link[rel="preload"][as="' + xe(e) + '"]';
      e === "image" && l && l.imageSrcSet
        ? ((n += '[imagesrcset="' + xe(l.imageSrcSet) + '"]'),
          typeof l.imageSizes == "string" &&
            (n += '[imagesizes="' + xe(l.imageSizes) + '"]'))
        : (n += '[href="' + xe(t) + '"]');
      var u = n;
      switch (e) {
        case "style":
          u = Ba(t);
          break;
        case "script":
          u = Ya(t);
      }
      Ne.has(u) ||
        ((t = U(
          {
            rel: "preload",
            href: e === "image" && l && l.imageSrcSet ? void 0 : t,
            as: e,
          },
          l,
        )),
        Ne.set(u, t),
        a.querySelector(n) !== null ||
          (e === "style" && a.querySelector(Dn(u))) ||
          (e === "script" && a.querySelector(wn(u))) ||
          ((e = a.createElement("link")),
          Pt(e, "link", t),
          Kt(e),
          a.head.appendChild(e)));
    }
  }
  function By(t, e) {
    ll.m(t, e);
    var l = Ha;
    if (l && t) {
      var a = e && typeof e.as == "string" ? e.as : "script",
        n =
          'link[rel="modulepreload"][as="' + xe(a) + '"][href="' + xe(t) + '"]',
        u = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = Ya(t);
      }
      if (
        !Ne.has(u) &&
        ((t = U({ rel: "modulepreload", href: t }, e)),
        Ne.set(u, t),
        l.querySelector(n) === null)
      ) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(wn(u))) return;
        }
        ((a = l.createElement("link")),
          Pt(a, "link", t),
          Kt(a),
          l.head.appendChild(a));
      }
    }
  }
  function Yy(t, e, l) {
    ll.S(t, e, l);
    var a = Ha;
    if (a && t) {
      var n = na(a).hoistableStyles,
        u = Ba(t);
      e = e || "default";
      var c = n.get(u);
      if (!c) {
        var s = { loading: 0, preload: null };
        if ((c = a.querySelector(Dn(u)))) s.loading = 5;
        else {
          ((t = U({ rel: "stylesheet", href: t, "data-precedence": e }, l)),
            (l = Ne.get(u)) && ds(t, l));
          var m = (c = a.createElement("link"));
          (Kt(m),
            Pt(m, "link", t),
            (m._p = new Promise(function (p, _) {
              ((m.onload = p), (m.onerror = _));
            })),
            m.addEventListener("load", function () {
              s.loading |= 1;
            }),
            m.addEventListener("error", function () {
              s.loading |= 2;
            }),
            (s.loading |= 4),
            Ju(c, e, a));
        }
        ((c = { type: "stylesheet", instance: c, count: 1, state: s }),
          n.set(u, c));
      }
    }
  }
  function Gy(t, e) {
    ll.X(t, e);
    var l = Ha;
    if (l && t) {
      var a = na(l).hoistableScripts,
        n = Ya(t),
        u = a.get(n);
      u ||
        ((u = l.querySelector(wn(n))),
        u ||
          ((t = U({ src: t, async: !0 }, e)),
          (e = Ne.get(n)) && ms(t, e),
          (u = l.createElement("script")),
          Kt(u),
          Pt(u, "link", t),
          l.head.appendChild(u)),
        (u = { type: "script", instance: u, count: 1, state: null }),
        a.set(n, u));
    }
  }
  function Qy(t, e) {
    ll.M(t, e);
    var l = Ha;
    if (l && t) {
      var a = na(l).hoistableScripts,
        n = Ya(t),
        u = a.get(n);
      u ||
        ((u = l.querySelector(wn(n))),
        u ||
          ((t = U({ src: t, async: !0, type: "module" }, e)),
          (e = Ne.get(n)) && ms(t, e),
          (u = l.createElement("script")),
          Kt(u),
          Pt(u, "link", t),
          l.head.appendChild(u)),
        (u = { type: "script", instance: u, count: 1, state: null }),
        a.set(n, u));
    }
  }
  function Sd(t, e, l, a) {
    var n = (n = L.current) ? Ku(n) : null;
    if (!n) throw Error(f(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string"
          ? ((e = Ba(l.href)),
            (l = na(n).hoistableStyles),
            (a = l.get(e)),
            a ||
              ((a = { type: "style", instance: null, count: 0, state: null }),
              l.set(e, a)),
            a)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          l.rel === "stylesheet" &&
          typeof l.href == "string" &&
          typeof l.precedence == "string"
        ) {
          t = Ba(l.href);
          var u = na(n).hoistableStyles,
            c = u.get(t);
          if (
            (c ||
              ((n = n.ownerDocument || n),
              (c = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: { loading: 0, preload: null },
              }),
              u.set(t, c),
              (u = n.querySelector(Dn(t))) &&
                !u._p &&
                ((c.instance = u), (c.state.loading = 5)),
              Ne.has(t) ||
                ((l = {
                  rel: "preload",
                  as: "style",
                  href: l.href,
                  crossOrigin: l.crossOrigin,
                  integrity: l.integrity,
                  media: l.media,
                  hrefLang: l.hrefLang,
                  referrerPolicy: l.referrerPolicy,
                }),
                Ne.set(t, l),
                u || Xy(n, t, l, c.state))),
            e && a === null)
          )
            throw Error(f(528, ""));
          return c;
        }
        if (e && a !== null) throw Error(f(529, ""));
        return null;
      case "script":
        return (
          (e = l.async),
          (l = l.src),
          typeof l == "string" &&
          e &&
          typeof e != "function" &&
          typeof e != "symbol"
            ? ((e = Ya(l)),
              (l = na(n).hoistableScripts),
              (a = l.get(e)),
              a ||
                ((a = {
                  type: "script",
                  instance: null,
                  count: 0,
                  state: null,
                }),
                l.set(e, a)),
              a)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(f(444, t));
    }
  }
  function Ba(t) {
    return 'href="' + xe(t) + '"';
  }
  function Dn(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function xd(t) {
    return U({}, t, { "data-precedence": t.precedence, precedence: null });
  }
  function Xy(t, e, l, a) {
    t.querySelector('link[rel="preload"][as="style"][' + e + "]")
      ? (a.loading = 1)
      : ((e = t.createElement("link")),
        (a.preload = e),
        e.addEventListener("load", function () {
          return (a.loading |= 1);
        }),
        e.addEventListener("error", function () {
          return (a.loading |= 2);
        }),
        Pt(e, "link", l),
        Kt(e),
        t.head.appendChild(e));
  }
  function Ya(t) {
    return '[src="' + xe(t) + '"]';
  }
  function wn(t) {
    return "script[async]" + t;
  }
  function Ad(t, e, l) {
    if ((e.count++, e.instance === null))
      switch (e.type) {
        case "style":
          var a = t.querySelector('style[data-href~="' + xe(l.href) + '"]');
          if (a) return ((e.instance = a), Kt(a), a);
          var n = U({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null,
          });
          return (
            (a = (t.ownerDocument || t).createElement("style")),
            Kt(a),
            Pt(a, "style", n),
            Ju(a, l.precedence, t),
            (e.instance = a)
          );
        case "stylesheet":
          n = Ba(l.href);
          var u = t.querySelector(Dn(n));
          if (u) return ((e.state.loading |= 4), (e.instance = u), Kt(u), u);
          ((a = xd(l)),
            (n = Ne.get(n)) && ds(a, n),
            (u = (t.ownerDocument || t).createElement("link")),
            Kt(u));
          var c = u;
          return (
            (c._p = new Promise(function (s, m) {
              ((c.onload = s), (c.onerror = m));
            })),
            Pt(u, "link", a),
            (e.state.loading |= 4),
            Ju(u, l.precedence, t),
            (e.instance = u)
          );
        case "script":
          return (
            (u = Ya(l.src)),
            (n = t.querySelector(wn(u)))
              ? ((e.instance = n), Kt(n), n)
              : ((a = l),
                (n = Ne.get(u)) && ((a = U({}, l)), ms(a, n)),
                (t = t.ownerDocument || t),
                (n = t.createElement("script")),
                Kt(n),
                Pt(n, "link", a),
                t.head.appendChild(n),
                (e.instance = n))
          );
        case "void":
          return null;
        default:
          throw Error(f(443, e.type));
      }
    else
      e.type === "stylesheet" &&
        (e.state.loading & 4) === 0 &&
        ((a = e.instance), (e.state.loading |= 4), Ju(a, l.precedence, t));
    return e.instance;
  }
  function Ju(t, e, l) {
    for (
      var a = l.querySelectorAll(
          'link[rel="stylesheet"][data-precedence],style[data-precedence]',
        ),
        n = a.length ? a[a.length - 1] : null,
        u = n,
        c = 0;
      c < a.length;
      c++
    ) {
      var s = a[c];
      if (s.dataset.precedence === e) u = s;
      else if (u !== n) break;
    }
    u
      ? u.parentNode.insertBefore(t, u.nextSibling)
      : ((e = l.nodeType === 9 ? l.head : l), e.insertBefore(t, e.firstChild));
  }
  function ds(t, e) {
    (t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
      t.title == null && (t.title = e.title));
  }
  function ms(t, e) {
    (t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
      t.integrity == null && (t.integrity = e.integrity));
  }
  var $u = null;
  function Ed(t, e, l) {
    if ($u === null) {
      var a = new Map(),
        n = ($u = new Map());
      n.set(l, a);
    } else ((n = $u), (a = n.get(l)), a || ((a = new Map()), n.set(l, a)));
    if (a.has(t)) return a;
    for (
      a.set(t, null), l = l.getElementsByTagName(t), n = 0;
      n < l.length;
      n++
    ) {
      var u = l[n];
      if (
        !(
          u[ka] ||
          u[te] ||
          (t === "link" && u.getAttribute("rel") === "stylesheet")
        ) &&
        u.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var c = u.getAttribute(e) || "";
        c = t + c;
        var s = a.get(c);
        s ? s.push(u) : a.set(c, [u]);
      }
    }
    return a;
  }
  function Td(t, e, l) {
    ((t = t.ownerDocument || t),
      t.head.insertBefore(
        l,
        e === "title" ? t.querySelector("head > title") : null,
      ));
  }
  function Zy(t, e, l) {
    if (l === 1 || e.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (
          typeof e.precedence != "string" ||
          typeof e.href != "string" ||
          e.href === ""
        )
          break;
        return !0;
      case "link":
        if (
          typeof e.rel != "string" ||
          typeof e.href != "string" ||
          e.href === "" ||
          e.onLoad ||
          e.onError
        )
          break;
        switch (e.rel) {
          case "stylesheet":
            return (
              (t = e.disabled),
              typeof e.precedence == "string" && t == null
            );
          default:
            return !0;
        }
      case "script":
        if (
          e.async &&
          typeof e.async != "function" &&
          typeof e.async != "symbol" &&
          !e.onLoad &&
          !e.onError &&
          e.src &&
          typeof e.src == "string"
        )
          return !0;
    }
    return !1;
  }
  function zd(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  var Un = null;
  function ky() {}
  function Vy(t, e, l) {
    if (Un === null) throw Error(f(475));
    var a = Un;
    if (
      e.type === "stylesheet" &&
      (typeof l.media != "string" || matchMedia(l.media).matches !== !1) &&
      (e.state.loading & 4) === 0
    ) {
      if (e.instance === null) {
        var n = Ba(l.href),
          u = t.querySelector(Dn(n));
        if (u) {
          ((t = u._p),
            t !== null &&
              typeof t == "object" &&
              typeof t.then == "function" &&
              (a.count++, (a = Wu.bind(a)), t.then(a, a)),
            (e.state.loading |= 4),
            (e.instance = u),
            Kt(u));
          return;
        }
        ((u = t.ownerDocument || t),
          (l = xd(l)),
          (n = Ne.get(n)) && ds(l, n),
          (u = u.createElement("link")),
          Kt(u));
        var c = u;
        ((c._p = new Promise(function (s, m) {
          ((c.onload = s), (c.onerror = m));
        })),
          Pt(u, "link", l),
          (e.instance = u));
      }
      (a.stylesheets === null && (a.stylesheets = new Map()),
        a.stylesheets.set(e, t),
        (t = e.state.preload) &&
          (e.state.loading & 3) === 0 &&
          (a.count++,
          (e = Wu.bind(a)),
          t.addEventListener("load", e),
          t.addEventListener("error", e)));
    }
  }
  function Ly() {
    if (Un === null) throw Error(f(475));
    var t = Un;
    return (
      t.stylesheets && t.count === 0 && hs(t, t.stylesheets),
      0 < t.count
        ? function (e) {
            var l = setTimeout(function () {
              if ((t.stylesheets && hs(t, t.stylesheets), t.unsuspend)) {
                var a = t.unsuspend;
                ((t.unsuspend = null), a());
              }
            }, 6e4);
            return (
              (t.unsuspend = e),
              function () {
                ((t.unsuspend = null), clearTimeout(l));
              }
            );
          }
        : null
    );
  }
  function Wu() {
    if ((this.count--, this.count === 0)) {
      if (this.stylesheets) hs(this, this.stylesheets);
      else if (this.unsuspend) {
        var t = this.unsuspend;
        ((this.unsuspend = null), t());
      }
    }
  }
  var Fu = null;
  function hs(t, e) {
    ((t.stylesheets = null),
      t.unsuspend !== null &&
        (t.count++,
        (Fu = new Map()),
        e.forEach(Ky, t),
        (Fu = null),
        Wu.call(t)));
  }
  function Ky(t, e) {
    if (!(e.state.loading & 4)) {
      var l = Fu.get(t);
      if (l) var a = l.get(null);
      else {
        ((l = new Map()), Fu.set(t, l));
        for (
          var n = t.querySelectorAll(
              "link[data-precedence],style[data-precedence]",
            ),
            u = 0;
          u < n.length;
          u++
        ) {
          var c = n[u];
          (c.nodeName === "LINK" || c.getAttribute("media") !== "not all") &&
            (l.set(c.dataset.precedence, c), (a = c));
        }
        a && l.set(null, a);
      }
      ((n = e.instance),
        (c = n.getAttribute("data-precedence")),
        (u = l.get(c) || a),
        u === a && l.set(null, n),
        l.set(c, n),
        this.count++,
        (a = Wu.bind(this)),
        n.addEventListener("load", a),
        n.addEventListener("error", a),
        u
          ? u.parentNode.insertBefore(n, u.nextSibling)
          : ((t = t.nodeType === 9 ? t.head : t),
            t.insertBefore(n, t.firstChild)),
        (e.state.loading |= 4));
    }
  }
  var jn = {
    $$typeof: at,
    Provider: null,
    Consumer: null,
    _currentValue: Q,
    _currentValue2: Q,
    _threadCount: 0,
  };
  function Jy(t, e, l, a, n, u, c, s) {
    ((this.tag = 1),
      (this.containerInfo = t),
      (this.pingCache = this.current = this.pendingChildren = null),
      (this.timeoutHandle = -1),
      (this.callbackNode =
        this.next =
        this.pendingContext =
        this.context =
        this.cancelPendingCommit =
          null),
      (this.callbackPriority = 0),
      (this.expirationTimes = oi(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = oi(0)),
      (this.hiddenUpdates = oi(null)),
      (this.identifierPrefix = a),
      (this.onUncaughtError = n),
      (this.onCaughtError = u),
      (this.onRecoverableError = c),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = s),
      (this.incompleteTransitions = new Map()));
  }
  function Od(t, e, l, a, n, u, c, s, m, p, _, M) {
    return (
      (t = new Jy(t, e, l, c, s, m, p, M)),
      (e = 1),
      u === !0 && (e |= 24),
      (u = me(3, null, null, e)),
      (t.current = u),
      (u.stateNode = t),
      (e = $i()),
      e.refCount++,
      (t.pooledCache = e),
      e.refCount++,
      (u.memoizedState = { element: a, isDehydrated: l, cache: e }),
      Pi(u),
      t
    );
  }
  function _d(t) {
    return t ? ((t = ga), t) : ga;
  }
  function Nd(t, e, l, a, n, u) {
    ((n = _d(n)),
      a.context === null ? (a.context = n) : (a.pendingContext = n),
      (a = ml(e)),
      (a.payload = { element: l }),
      (u = u === void 0 ? null : u),
      u !== null && (a.callback = u),
      (l = hl(t, a, e)),
      l !== null && (be(l, t, e), on(l, t, e)));
  }
  function Md(t, e) {
    if (((t = t.memoizedState), t !== null && t.dehydrated !== null)) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function ys(t, e) {
    (Md(t, e), (t = t.alternate) && Md(t, e));
  }
  function Rd(t) {
    if (t.tag === 13) {
      var e = ya(t, 67108864);
      (e !== null && be(e, t, 67108864), ys(t, 67108864));
    }
  }
  var Iu = !0;
  function $y(t, e, l, a) {
    var n = A.T;
    A.T = null;
    var u = D.p;
    try {
      ((D.p = 2), gs(t, e, l, a));
    } finally {
      ((D.p = u), (A.T = n));
    }
  }
  function Wy(t, e, l, a) {
    var n = A.T;
    A.T = null;
    var u = D.p;
    try {
      ((D.p = 8), gs(t, e, l, a));
    } finally {
      ((D.p = u), (A.T = n));
    }
  }
  function gs(t, e, l, a) {
    if (Iu) {
      var n = vs(a);
      if (n === null) (as(t, e, a, Pu, l), wd(t, a));
      else if (Iy(n, t, e, l, a)) a.stopPropagation();
      else if ((wd(t, a), e & 4 && -1 < Fy.indexOf(t))) {
        for (; n !== null;) {
          var u = aa(n);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (((u = u.stateNode), u.current.memoizedState.isDehydrated)) {
                  var c = ql(u.pendingLanes);
                  if (c !== 0) {
                    var s = u;
                    for (s.pendingLanes |= 2, s.entangledLanes |= 2; c;) {
                      var m = 1 << (31 - re(c));
                      ((s.entanglements[1] |= m), (c &= ~m));
                    }
                    (He(u), (Tt & 6) === 0 && ((Cu = we() + 500), _n(0)));
                  }
                }
                break;
              case 13:
                ((s = ya(u, 2)), s !== null && be(s, u, 2), Bu(), ys(u, 2));
            }
          if (((u = vs(a)), u === null && as(t, e, a, Pu, l), u === n)) break;
          n = u;
        }
        n !== null && a.stopPropagation();
      } else as(t, e, a, null, l);
    }
  }
  function vs(t) {
    return ((t = Ai(t)), bs(t));
  }
  var Pu = null;
  function bs(t) {
    if (((Pu = null), (t = la(t)), t !== null)) {
      var e = T(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (((t = z(e)), t !== null)) return t;
          t = null;
        } else if (l === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return ((Pu = t), null);
  }
  function Dd(t) {
    switch (t) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (Cm()) {
          case Zs:
            return 2;
          case ks:
            return 8;
          case Vn:
          case Hm:
            return 32;
          case Vs:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var ps = !1,
    _l = null,
    Nl = null,
    Ml = null,
    qn = new Map(),
    Cn = new Map(),
    Rl = [],
    Fy =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " ",
      );
  function wd(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        _l = null;
        break;
      case "dragenter":
      case "dragleave":
        Nl = null;
        break;
      case "mouseover":
      case "mouseout":
        Ml = null;
        break;
      case "pointerover":
      case "pointerout":
        qn.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Cn.delete(e.pointerId);
    }
  }
  function Hn(t, e, l, a, n, u) {
    return t === null || t.nativeEvent !== u
      ? ((t = {
          blockedOn: e,
          domEventName: l,
          eventSystemFlags: a,
          nativeEvent: u,
          targetContainers: [n],
        }),
        e !== null && ((e = aa(e)), e !== null && Rd(e)),
        t)
      : ((t.eventSystemFlags |= a),
        (e = t.targetContainers),
        n !== null && e.indexOf(n) === -1 && e.push(n),
        t);
  }
  function Iy(t, e, l, a, n) {
    switch (e) {
      case "focusin":
        return ((_l = Hn(_l, t, e, l, a, n)), !0);
      case "dragenter":
        return ((Nl = Hn(Nl, t, e, l, a, n)), !0);
      case "mouseover":
        return ((Ml = Hn(Ml, t, e, l, a, n)), !0);
      case "pointerover":
        var u = n.pointerId;
        return (qn.set(u, Hn(qn.get(u) || null, t, e, l, a, n)), !0);
      case "gotpointercapture":
        return (
          (u = n.pointerId),
          Cn.set(u, Hn(Cn.get(u) || null, t, e, l, a, n)),
          !0
        );
    }
    return !1;
  }
  function Ud(t) {
    var e = la(t.target);
    if (e !== null) {
      var l = T(e);
      if (l !== null) {
        if (((e = l.tag), e === 13)) {
          if (((e = z(l)), e !== null)) {
            ((t.blockedOn = e),
              Vm(t.priority, function () {
                if (l.tag === 13) {
                  var a = ve();
                  a = ri(a);
                  var n = ya(l, a);
                  (n !== null && be(n, l, a), ys(l, a));
                }
              }));
            return;
          }
        } else if (e === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function ti(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length;) {
      var l = vs(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var a = new l.constructor(l.type, l);
        ((xi = a), l.target.dispatchEvent(a), (xi = null));
      } else return ((e = aa(l)), e !== null && Rd(e), (t.blockedOn = l), !1);
      e.shift();
    }
    return !0;
  }
  function jd(t, e, l) {
    ti(t) && l.delete(e);
  }
  function Py() {
    ((ps = !1),
      _l !== null && ti(_l) && (_l = null),
      Nl !== null && ti(Nl) && (Nl = null),
      Ml !== null && ti(Ml) && (Ml = null),
      qn.forEach(jd),
      Cn.forEach(jd));
  }
  function ei(t, e) {
    t.blockedOn === e &&
      ((t.blockedOn = null),
      ps ||
        ((ps = !0),
        i.unstable_scheduleCallback(i.unstable_NormalPriority, Py)));
  }
  var li = null;
  function qd(t) {
    li !== t &&
      ((li = t),
      i.unstable_scheduleCallback(i.unstable_NormalPriority, function () {
        li === t && (li = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e],
            a = t[e + 1],
            n = t[e + 2];
          if (typeof a != "function") {
            if (bs(a || l) === null) continue;
            break;
          }
          var u = aa(l);
          u !== null &&
            (t.splice(e, 3),
            (e -= 3),
            bc(u, { pending: !0, data: n, method: l.method, action: a }, a, n));
        }
      }));
  }
  function Bn(t) {
    function e(m) {
      return ei(m, t);
    }
    (_l !== null && ei(_l, t),
      Nl !== null && ei(Nl, t),
      Ml !== null && ei(Ml, t),
      qn.forEach(e),
      Cn.forEach(e));
    for (var l = 0; l < Rl.length; l++) {
      var a = Rl[l];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < Rl.length && ((l = Rl[0]), l.blockedOn === null);)
      (Ud(l), l.blockedOn === null && Rl.shift());
    if (((l = (t.ownerDocument || t).$$reactFormReplay), l != null))
      for (a = 0; a < l.length; a += 3) {
        var n = l[a],
          u = l[a + 1],
          c = n[ue] || null;
        if (typeof u == "function") c || qd(l);
        else if (c) {
          var s = null;
          if (u && u.hasAttribute("formAction")) {
            if (((n = u), (c = u[ue] || null))) s = c.formAction;
            else if (bs(n) !== null) continue;
          } else s = c.action;
          (typeof s == "function" ? (l[a + 1] = s) : (l.splice(a, 3), (a -= 3)),
            qd(l));
        }
      }
  }
  function Ss(t) {
    this._internalRoot = t;
  }
  ((ai.prototype.render = Ss.prototype.render =
    function (t) {
      var e = this._internalRoot;
      if (e === null) throw Error(f(409));
      var l = e.current,
        a = ve();
      Nd(l, a, t, e, null, null);
    }),
    (ai.prototype.unmount = Ss.prototype.unmount =
      function () {
        var t = this._internalRoot;
        if (t !== null) {
          this._internalRoot = null;
          var e = t.containerInfo;
          (Nd(t.current, 2, null, t, null, null), Bu(), (e[ea] = null));
        }
      }));
  function ai(t) {
    this._internalRoot = t;
  }
  ai.prototype.unstable_scheduleHydration = function (t) {
    if (t) {
      var e = Ws();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < Rl.length && e !== 0 && e < Rl[l].priority; l++);
      (Rl.splice(l, 0, t), l === 0 && Ud(t));
    }
  };
  var Cd = o.version;
  if (Cd !== "19.1.0") throw Error(f(527, Cd, "19.1.0"));
  D.findDOMNode = function (t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function"
        ? Error(f(188))
        : ((t = Object.keys(t).join(",")), Error(f(268, t)));
    return (
      (t = E(e)),
      (t = t !== null ? y(t) : null),
      (t = t === null ? null : t.stateNode),
      t
    );
  };
  var tg = {
    bundleType: 0,
    version: "19.1.0",
    rendererPackageName: "react-dom",
    currentDispatcherRef: A,
    reconcilerVersion: "19.1.0",
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ni = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ni.isDisabled && ni.supportsFiber)
      try {
        ((Qa = ni.inject(tg)), (oe = ni));
      } catch {}
  }
  return (
    (Gn.createRoot = function (t, e) {
      if (!g(t)) throw Error(f(299));
      var l = !1,
        a = "",
        n = Io,
        u = Po,
        c = tr,
        s = null;
      return (
        e != null &&
          (e.unstable_strictMode === !0 && (l = !0),
          e.identifierPrefix !== void 0 && (a = e.identifierPrefix),
          e.onUncaughtError !== void 0 && (n = e.onUncaughtError),
          e.onCaughtError !== void 0 && (u = e.onCaughtError),
          e.onRecoverableError !== void 0 && (c = e.onRecoverableError),
          e.unstable_transitionCallbacks !== void 0 &&
            (s = e.unstable_transitionCallbacks)),
        (e = Od(t, 1, !1, null, null, l, a, n, u, c, s, null)),
        (t[ea] = e.current),
        ls(t),
        new Ss(e)
      );
    }),
    (Gn.hydrateRoot = function (t, e, l) {
      if (!g(t)) throw Error(f(299));
      var a = !1,
        n = "",
        u = Io,
        c = Po,
        s = tr,
        m = null,
        p = null;
      return (
        l != null &&
          (l.unstable_strictMode === !0 && (a = !0),
          l.identifierPrefix !== void 0 && (n = l.identifierPrefix),
          l.onUncaughtError !== void 0 && (u = l.onUncaughtError),
          l.onCaughtError !== void 0 && (c = l.onCaughtError),
          l.onRecoverableError !== void 0 && (s = l.onRecoverableError),
          l.unstable_transitionCallbacks !== void 0 &&
            (m = l.unstable_transitionCallbacks),
          l.formState !== void 0 && (p = l.formState)),
        (e = Od(t, 1, !0, e, l ?? null, a, n, u, c, s, m, p)),
        (e.context = _d(null)),
        (l = e.current),
        (a = ve()),
        (a = ri(a)),
        (n = ml(a)),
        (n.callback = null),
        hl(l, n, a),
        (l = a),
        (e.current.lanes = l),
        Za(e, l),
        He(e),
        (t[ea] = e.current),
        ls(t),
        new ai(e)
      );
    }),
    (Gn.version = "19.1.0"),
    Gn
  );
}
var Ld;
function mg() {
  if (Ld) return Es.exports;
  Ld = 1;
  function i() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (o) {
        console.error(o);
      }
  }
  return (i(), (Es.exports = dg()), Es.exports);
}
var hg = mg();
const ws = "http://116.62.231.3:8787";
function Cs(i) {
  return i.trim().replace(/\/+$/, "");
}
function um(i) {
  try {
    const o = new URL(Cs(i));
    return o.protocol === "http:" || o.protocol === "https:";
  } catch {
    return !1;
  }
}
const Vt = {
    usernameRequired: "请填写用户名",
    usernameRule: "用户名需要 3 到 32 位，只能用中文、字母、数字和下划线",
    displayNameRequired: "请填写显示名称",
    displayNameTooLong: "显示名称最多 40 个字符",
    displayNameControl: "显示名称里不能有控制字符",
    passwordRequired: "请填写密码",
    passwordShort: "密码至少 8 位",
    passwordLong: "密码最多 72 个字节",
    passwordMismatch: "两次输入的密码不一致",
    serverUrl: "服务器地址要以 http:// 或 https:// 开头",
    network: "无法连接服务器，请确认服务已启动，且地址可以访问。",
    badResponse: "服务器返回了无法识别的内容。",
    requestFailed: "请求没有成功",
    unauthenticated: "登录已失效，请重新登录。",
  },
  yg = /^[\p{L}\p{N}_]{3,32}$/u;
function gg(i) {
  const o = i.trim().normalize("NFKC");
  return o ? (yg.test(o) ? null : Vt.usernameRule) : Vt.usernameRequired;
}
function vg(i) {
  const o = i.trim().replace(/\s+/g, " ");
  return o
    ? o.length > 40
      ? Vt.displayNameTooLong
      : /[\u0000-\u001F]/.test(o)
        ? Vt.displayNameControl
        : null
    : Vt.displayNameRequired;
}
function bg(i) {
  return i
    ? i.length < 8
      ? Vt.passwordShort
      : new TextEncoder().encode(i).length > 72
        ? Vt.passwordLong
        : null
    : Vt.passwordRequired;
}
class ae extends Error {
  constructor(o, r, f) {
    (super(f), (this.name = "ApiError"), (this.status = o), (this.code = r));
  }
}
async function Ge(i, o, r = {}) {
  var w, E;
  if (!um(i)) throw new ae(0, "BAD_SERVER_URL", Vt.serverUrl);
  const f = {};
  (r.body !== void 0 && (f["content-type"] = "application/json"),
    r.token && (f.authorization = `Bearer ${r.token}`));
  let g;
  try {
    g = await fetch(`${Cs(i)}${o}`, {
      method: r.method ?? (r.body !== void 0 ? "POST" : "GET"),
      cache: "no-store",
      headers: f,
      body: r.body !== void 0 ? JSON.stringify(r.body) : void 0,
    });
  } catch {
    throw new ae(0, "NETWORK", Vt.network);
  }
  const T = await g.text();
  let z = null;
  if (T)
    try {
      z = JSON.parse(T);
    } catch {
      throw new ae(g.status, "BAD_RESPONSE", Vt.badResponse);
    }
  if (!g.ok) {
    const y = z && typeof z == "object" ? z : {};
    throw new ae(
      g.status,
      ((w = y.error) == null ? void 0 : w.code) ?? "REQUEST_FAILED",
      ((E = y.error) == null ? void 0 : E.message) ?? Vt.requestFailed,
    );
  }
  return z;
}
function pg(i, o) {
  return Ge(i, "/api/v1/auth/register", { body: o });
}
function Sg(i, o) {
  return Ge(i, "/api/v1/auth/login", { body: o });
}
function Kd(i, o) {
  return Ge(i, "/api/v1/me", { token: o });
}
function Us(i, o) {
  return Ge(i, "/api/v1/relay/pending", { token: o }).then((r) => ({
    requests: r.requests ?? [],
    blocked: r.blocked ?? [],
  }));
}
function xg(i, o, r) {
  return Ge(i, `/api/v1/relay/requests/${encodeURIComponent(r)}`, { token: o });
}
function Ag(i, o, r, f) {
  return Ge(i, `/api/v1/relay/requests/${encodeURIComponent(r)}/decision`, {
    token: o,
    body: f,
  });
}
function cmfComputerId() {
  const desktop = typeof window !== "undefined" ? window.desktop : null;
  return desktop && typeof desktop.computerId === "string" ? desktop.computerId : "";
}
function cmfComputerBody(body) {
  const computerId = cmfComputerId();
  if (!computerId || !body || typeof body !== "object") return body;
  const desktop = window.desktop;
  const next = { ...body, computerId };
  if (desktop && typeof desktop.hostname === "string" && desktop.hostname) {
    next.hostname = desktop.hostname.slice(0, 63);
  }
  return next;
}
function _s(i, o) {
  const computerId = cmfComputerId();
  const path = computerId
    ? `/api/v1/windows?computerId=${encodeURIComponent(computerId)}`
    : "/api/v1/windows";
  return Ge(i, path, { token: o });
}
function Ns(i, o, r) {
  const computerId = cmfComputerId();
  const query = computerId ? `?computerId=${encodeURIComponent(computerId)}` : "";
  return Ge(i, `/api/v1/windows/${encodeURIComponent(r)}${query}`, {
    token: o,
    method: "DELETE",
  });
}
function Eg(i, o, r) {
  return Ge(i, "/api/v1/windows", { token: o, body: cmfComputerBody(r) });
}
function Tg(i, o, r, f) {
  return Ge(i, `/api/v1/windows/${encodeURIComponent(r)}`, {
    token: o,
    method: "PATCH",
    body: cmfComputerBody(f),
  });
}
const Ye = {
  incompleteUpdatedInput: "缺少完整的 updatedInput，这次同意不算成功",
};
function im(i) {
  return i === "AskUserQuestion" || i === "ExitPlanMode";
}
function kn(i) {
  return typeof i == "object" && i !== null && !Array.isArray(i);
}
function ci(i) {
  return Array.isArray(i)
    ? `[${i.map((o) => ci(o)).join(",")}]`
    : kn(i)
      ? `{${Object.keys(i)
          .sort()
          .map((r) => `${JSON.stringify(r)}:${ci(i[r])}`)
          .join(",")}}`
      : JSON.stringify(i);
}
function zg(i, o, r) {
  if (!im(i)) return r === void 0 || kn(r) ? null : Ye.incompleteUpdatedInput;
  if (!kn(r) || !Rg(o, r)) return Ye.incompleteUpdatedInput;
  const f = Object.keys(r).filter((g) => !(g in o));
  return i === "AskUserQuestion"
    ? f.some((g) => g !== "answers") || !Dg(o, r)
      ? Ye.incompleteUpdatedInput
      : null
    : f.length > 0 ||
        typeof o.plan != "string" ||
        o.plan.trim() === "" ||
        typeof r.plan != "string" ||
        r.plan.trim() === ""
      ? Ye.incompleteUpdatedInput
      : null;
}
function Og(i, o) {
  return { ...i, answers: o };
}
function _g(i) {
  return { ...i };
}
function Jd(i, o, r, f) {
  const g = new Map(i.map((E) => [E.requestId, E])),
    T = new Map(f.map((E) => [E.requestId, E.status])),
    z = new Set(),
    w = [];
  for (const E of o) (z.add(E.requestId), w.push($d(E, "pending", !1, g)));
  for (const E of r)
    z.has(E.requestId) || (z.add(E.requestId), w.push($d(E, "denied", !0, g)));
  for (const E of i) {
    if (z.has(E.requestId)) continue;
    const y = T.get(E.requestId);
    if (!(y === "decided" || y === "denied")) {
      if (y === "expired") {
        w.push({ ...E, status: "expired" });
        continue;
      }
      w.push(E);
    }
  }
  return w;
}
function Ng(i, o) {
  return { ...i, status: "expired", notice: o };
}
function Mg(i, o) {
  return {
    ...i,
    status: i.deniedByRule || i.status === "denied" ? "denied" : i.status,
    deniedByRule: i.deniedByRule || i.status === "denied",
    notice: o,
  };
}
function $d(i, o, r, f) {
  const g = f.get(i.requestId),
    T = g && g.status === o ? g.notice : null;
  return {
    requestId: i.requestId,
    sessionId: i.sessionId,
    sessionLabel: i.sessionLabel,
    summary: i.summary,
    toolName: i.toolName,
    toolInput: i.toolInput,
    status: o,
    deniedByRule: r,
    createdAt: i.createdAt,
    notice: T,
  };
}
function Rg(i, o) {
  return Object.entries(i).every(([r, f]) => ci(o[r]) === ci(f));
}
function Dg(i, o) {
  const r = i.questions;
  if (!Array.isArray(r) || r.length === 0) return !1;
  const f = o.answers;
  return kn(f)
    ? r.every((g) => {
        if (!kn(g) || typeof g.question != "string" || g.question.trim() === "")
          return !1;
        const T = f[g.question];
        return typeof T == "string" && T.trim() !== "";
      })
    : !1;
}
function Wd(i, o) {
  const r = i.createdAt || "",
    f = o.createdAt || "";
  return r !== f ? (r < f ? 1 : -1) : i.id === o.id ? 0 : i.id < o.id ? 1 : -1;
}
function wg(i, o) {
  if (i.hostHwnd && o.hostHwnd)
    return o.hostKind === i.hostKind && o.hostHwnd === i.hostHwnd;
  if (i.hostHwnd && !o.hostHwnd)
    return (i.shellPids && i.shellPids.length > 0 ? i.shellPids : [i.pid]).includes(
      o.pid,
    );
  return i.hostKind &&
    i.hostPid &&
    o.hostKind === i.hostKind &&
    o.hostPid === i.hostPid
    ? !0
    : (i.shellPids && i.shellPids.length > 0 ? i.shellPids : [i.pid]).includes(
        o.pid,
      );
}
function Ug(i, o, liveHwnds) {
  if (o.length === 0) return [];
  const r = new Set(o),
    h = new Set(liveHwnds ?? []);
  return i
    .filter((f) => (f.hostHwnd ? !h.has(f.hostHwnd) : !r.has(f.hostPid ?? f.pid)))
    .map((f) => f.id);
}

function windowStatusLabel(status) {
  return status === "open" ? "窗口开着" : status === "closed" ? "已关闭" : "状态未知";
}
function resolveWindowStatus(row, live) {
  if (!row || !row.windowId) return "unknown";
  const hwnd = row.hostHwnd;
  const pid = row.hostPid ?? row.pid;
  if (!hwnd && !pid) return "unknown";
  if (!live || live.ok === false) return "unknown";
  const hwnds = live.liveHwnds ?? [];
  const pids = live.livePids ?? [];
  if (hwnd) return hwnds.includes(hwnd) ? "open" : "closed";
  return pids.includes(pid) ? "open" : "closed";
}
function windowStatusDot(status) {
  return O.jsx("span", {
    className: "cmf-window-status",
    "data-testid": "window-status",
    "data-window-status": status,
    title: windowStatusLabel(status),
    "aria-label": windowStatusLabel(status),
  });
}
function Ms(i) {
  const o = (i.title ?? "").replace(/\s+/g, " ").trim();
  return o
    ? o.length > 200
      ? o.slice(0, 200)
      : o
    : `${i.shell === "cmd" ? "命令提示符" : "PowerShell"} · 进程 ${i.pid}`;
}
function jg(i) {
  const o = [];
  for (const r of i)
    r.status !== "pending" ||
      !r.sessionId ||
      o.includes(r.sessionId) ||
      o.push(r.sessionId);
  return o;
}
function qg(i, o) {
  return o ? i.filter((r) => r.sessionId === o) : [];
}
function Cg(i, o) {
  const localId = cmfComputerId();
  const r = new Set(i.map((g) => g.sessionId).filter((g) => !!g)),
    f = [];
  for (const g of o) {
    if (!g.sessionId || r.has(g.sessionId) || f.some((T) => T.sessionId === g.sessionId)) continue;
    if (g.computerBound && g.computerId !== localId) continue;
    f.push({
      sessionId: g.sessionId,
      label: g.sessionLabel || `会话 ${g.sessionId}`,
    });
  }
  return f;
}
var Hg = Object.defineProperty,
  Hs = (i, o) => Hg(i, "name", { value: o, configurable: !0 });
function js(i, o) {
  if (typeof i == "function") return i(o);
  i != null && (i.current = o);
}
Hs(js, "setRef");
function cm(...i) {
  return (o) => {
    let r = !1;
    const f = i.map((g) => {
      const T = js(g, o);
      return (!r && typeof T == "function" && (r = !0), T);
    });
    if (r)
      return () => {
        for (let g = 0; g < f.length; g++) {
          const T = f[g];
          typeof T == "function" ? T() : js(i[g], null);
        }
      };
  };
}
Hs(cm, "composeRefs");
function sm(...i) {
  return et.useCallback(cm(...i), i);
}
Hs(sm, "useComposedRefs");
var Bg = Object.defineProperty,
  pe = (i, o) => Bg(i, "name", { value: o, configurable: !0 });
function Bs(i) {
  const o = et.forwardRef((r, f) => {
    let { children: g, ...T } = r,
      z = null,
      w = !1;
    const E = [];
    ((g = hm(g)),
      et.Children.forEach(g, (V) => {
        var lt;
        if (dm(V)) {
          w = !0;
          const rt = V;
          let it = "child" in rt.props ? rt.props.child : rt.props.children;
          for (; Ys(it) && typeof si == "function";) it = si(it._payload);
          ((z = Qg(rt, it)),
            E.push(
              (lt = z == null ? void 0 : z.props) == null
                ? void 0
                : lt.children,
            ));
        } else E.push(V);
      }),
      z
        ? (z = et.cloneElement(z, void 0, E))
        : !w && et.Children.count(g) === 1 && et.isValidElement(g) && (z = g));
    const y = z ? rm(z) : void 0,
      U = sm(f, y);
    if (!z) {
      if (g || g === 0) throw new Error(w ? kg(i) : Zg(i));
      return g;
    }
    const C = om(T, z.props ?? {});
    return (
      z.type !== et.Fragment && (C.ref = f ? U : y),
      et.cloneElement(z, C)
    );
  });
  return ((o.displayName = `${i}.Slot`), o);
}
pe(Bs, "createSlot");
var Yg = Bs("Slot"),
  fm = Symbol.for("radix.slottable");
function Gg(i) {
  const o = pe(
    (r) => ("child" in r ? r.children(r.child) : r.children),
    "Slottable",
  );
  return ((o.displayName = `${i}.Slottable`), (o.__radixId = fm), o);
}
pe(Gg, "createSlottable");
var Qg = pe(
  (i, o) =>
    "child" in i.props
      ? et.isValidElement(o)
        ? et.cloneElement(o, void 0, i.props.children(o.props.children))
        : null
      : et.isValidElement(o)
        ? o
        : null,
  "getSlottableElementFromSlottable",
);
function om(i, o) {
  const r = { ...o };
  for (const f in o) {
    const g = i[f],
      T = o[f];
    /^on[A-Z]/.test(f)
      ? g && T
        ? (r[f] = (...w) => {
            const E = T(...w);
            return (g(...w), E);
          })
        : g && (r[f] = g)
      : f === "style"
        ? (r[f] = { ...g, ...T })
        : f === "className"
          ? (r[f] = [g, T].filter(Boolean).join(" "))
          : f === "aria-describedby" && (r[f] = ym(T, g));
  }
  return { ...i, ...r };
}
pe(om, "mergeProps");
function rm(i) {
  var f, g;
  let o =
      (f = Object.getOwnPropertyDescriptor(i.props, "ref")) == null
        ? void 0
        : f.get,
    r = o && "isReactWarning" in o && o.isReactWarning;
  return r
    ? i.ref
    : ((o =
        (g = Object.getOwnPropertyDescriptor(i, "ref")) == null
          ? void 0
          : g.get),
      (r = o && "isReactWarning" in o && o.isReactWarning),
      r ? i.props.ref : i.props.ref || i.ref);
}
pe(rm, "getElementRef");
function dm(i) {
  return (
    et.isValidElement(i) &&
    typeof i.type == "function" &&
    "__radixId" in i.type &&
    i.type.__radixId === fm
  );
}
pe(dm, "isSlottable");
var Xg = Symbol.for("react.lazy");
function Ys(i) {
  return (
    i != null &&
    typeof i == "object" &&
    "$$typeof" in i &&
    i.$$typeof === Xg &&
    "_payload" in i &&
    mm(i._payload)
  );
}
pe(Ys, "isLazyComponent");
function mm(i) {
  return typeof i == "object" && i !== null && "then" in i;
}
pe(mm, "isPromiseLike");
function hm(i) {
  let o = i;
  for (; Ys(o) && typeof si == "function";) o = si(o._payload);
  return o;
}
pe(hm, "useUnwrappedLazy");
function ym(...i) {
  const o = new Set();
  for (const r of i)
    if (typeof r == "string")
      for (const f of String(r).trim().split(/\s+/)) f && o.add(f);
  return o.size > 0 ? Array.from(o).join(" ") : void 0;
}
pe(ym, "concatAriaDescribedby");
var Zg = pe(
    (i) =>
      `${i} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`,
    "createSlotError",
  ),
  kg = pe(
    (i) =>
      `${i} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`,
    "createSlottableError",
  ),
  si = sg[" use ".trim().toString()];
function gm(i) {
  var o,
    r,
    f = "";
  if (typeof i == "string" || typeof i == "number") f += i;
  else if (typeof i == "object")
    if (Array.isArray(i)) {
      var g = i.length;
      for (o = 0; o < g; o++)
        i[o] && (r = gm(i[o])) && (f && (f += " "), (f += r));
    } else for (r in i) i[r] && (f && (f += " "), (f += r));
  return f;
}
function vm() {
  for (var i, o, r = 0, f = "", g = arguments.length; r < g; r++)
    (i = arguments[r]) && (o = gm(i)) && (f && (f += " "), (f += o));
  return f;
}
const Fd = (i) => (typeof i == "boolean" ? `${i}` : i === 0 ? "0" : i),
  Id = vm,
  Vg = (i, o) => (r) => {
    var f;
    if ((o == null ? void 0 : o.variants) == null)
      return Id(
        i,
        r == null ? void 0 : r.class,
        r == null ? void 0 : r.className,
      );
    const { variants: g, defaultVariants: T } = o,
      z = Object.keys(g).map((y) => {
        const U = r == null ? void 0 : r[y],
          C = T == null ? void 0 : T[y];
        if (U === null) return null;
        const V = Fd(U) || Fd(C);
        return g[y][V];
      }),
      w =
        r &&
        Object.entries(r).reduce((y, U) => {
          let [C, V] = U;
          return (V === void 0 || (y[C] = V), y);
        }, {}),
      E =
        o == null || (f = o.compoundVariants) === null || f === void 0
          ? void 0
          : f.reduce((y, U) => {
              let { class: C, className: V, ...lt } = U;
              return Object.entries(lt).every((rt) => {
                let [it, nt] = rt;
                return Array.isArray(nt)
                  ? nt.includes({ ...T, ...w }[it])
                  : { ...T, ...w }[it] === nt;
              })
                ? [...y, C, V]
                : y;
            }, []);
    return Id(
      i,
      z,
      E,
      r == null ? void 0 : r.class,
      r == null ? void 0 : r.className,
    );
  },
  Lg = (i, o) => {
    const r = new Array(i.length + o.length);
    for (let f = 0; f < i.length; f++) r[f] = i[f];
    for (let f = 0; f < o.length; f++) r[i.length + f] = o[f];
    return r;
  },
  Kg = (i, o) => ({ classGroupId: i, validator: o }),
  bm = (i = new Map(), o = null, r) => ({
    nextPart: i,
    validators: o,
    classGroupId: r,
  }),
  fi = "-",
  Pd = [],
  Jg = "arbitrary..",
  $g = (i) => {
    const o = Fg(i),
      { conflictingClassGroups: r, conflictingClassGroupModifiers: f } = i;
    return {
      getClassGroupId: (z) => {
        if (z.startsWith("[") && z.endsWith("]")) return Wg(z);
        const w = z.split(fi),
          E = w[0] === "" && w.length > 1 ? 1 : 0;
        return pm(w, E, o);
      },
      getConflictingClassGroupIds: (z, w) => {
        if (w) {
          const E = f[z],
            y = r[z];
          return E ? (y ? Lg(y, E) : E) : y || Pd;
        }
        return r[z] || Pd;
      },
    };
  },
  pm = (i, o, r) => {
    if (i.length - o === 0) return r.classGroupId;
    const g = i[o],
      T = r.nextPart.get(g);
    if (T) {
      const y = pm(i, o + 1, T);
      if (y) return y;
    }
    const z = r.validators;
    if (z === null) return;
    const w = o === 0 ? i.join(fi) : i.slice(o).join(fi),
      E = z.length;
    for (let y = 0; y < E; y++) {
      const U = z[y];
      if (U.validator(w)) return U.classGroupId;
    }
  },
  Wg = (i) =>
    i.slice(1, -1).indexOf(":") === -1
      ? void 0
      : (() => {
          const o = i.slice(1, -1),
            r = o.indexOf(":"),
            f = o.slice(0, r);
          return f ? Jg + f : void 0;
        })(),
  Fg = (i) => {
    const { theme: o, classGroups: r } = i;
    return Ig(r, o);
  },
  Ig = (i, o) => {
    const r = bm();
    for (const f in i) {
      const g = i[f];
      Gs(g, r, f, o);
    }
    return r;
  },
  Gs = (i, o, r, f) => {
    const g = i.length;
    for (let T = 0; T < g; T++) {
      const z = i[T];
      Pg(z, o, r, f);
    }
  },
  Pg = (i, o, r, f) => {
    if (typeof i == "string") {
      tv(i, o, r);
      return;
    }
    if (typeof i == "function") {
      ev(i, o, r, f);
      return;
    }
    lv(i, o, r, f);
  },
  tv = (i, o, r) => {
    const f = i === "" ? o : Sm(o, i);
    f.classGroupId = r;
  },
  ev = (i, o, r, f) => {
    if (av(i)) {
      Gs(i(f), o, r, f);
      return;
    }
    (o.validators === null && (o.validators = []), o.validators.push(Kg(r, i)));
  },
  lv = (i, o, r, f) => {
    const g = Object.entries(i),
      T = g.length;
    for (let z = 0; z < T; z++) {
      const [w, E] = g[z];
      Gs(E, Sm(o, w), r, f);
    }
  },
  Sm = (i, o) => {
    let r = i;
    const f = o.split(fi),
      g = f.length;
    for (let T = 0; T < g; T++) {
      const z = f[T];
      let w = r.nextPart.get(z);
      (w || ((w = bm()), r.nextPart.set(z, w)), (r = w));
    }
    return r;
  },
  av = (i) => "isThemeGetter" in i && i.isThemeGetter === !0,
  nv = (i) => {
    if (i < 1) return { get: () => {}, set: () => {} };
    let o = 0,
      r = Object.create(null),
      f = Object.create(null);
    const g = (T, z) => {
      ((r[T] = z), o++, o > i && ((o = 0), (f = r), (r = Object.create(null))));
    };
    return {
      get(T) {
        let z = r[T];
        if (z !== void 0) return z;
        if ((z = f[T]) !== void 0) return (g(T, z), z);
      },
      set(T, z) {
        T in r ? (r[T] = z) : g(T, z);
      },
    };
  },
  Zn = "!",
  tm = ":",
  uv = [],
  em = (i, o, r, f, g) => ({
    modifiers: i,
    hasImportantModifier: o,
    baseClassName: r,
    maybePostfixModifierPosition: f,
    isExternal: g,
  }),
  iv = (i) => {
    const { prefix: o, experimentalParseClassName: r } = i;
    let f = (g) => {
      const T = [];
      let z = 0,
        w = 0,
        E = 0,
        y;
      const U = g.length;
      for (let nt = 0; nt < U; nt++) {
        const gt = g[nt];
        if (z === 0 && w === 0) {
          if (gt === tm) {
            (T.push(g.slice(E, nt)), (E = nt + 1));
            continue;
          }
          if (gt === "/") {
            y = nt;
            continue;
          }
        }
        if (gt === "[") z++;
        else if (gt === "]") z--;
        else if (gt === "(") w++;
        else if (gt === ")") w--;
        else if (gt === "\\") nt++;
        else if (gt === '"' || gt === "'")
          for (; ++nt < U;) {
            const j = g[nt];
            if (j === "\\") nt++;
            else if (j === gt) break;
          }
      }
      const C = T.length === 0 ? g : g.slice(E);
      let V = C,
        lt = !1;
      C.endsWith(Zn)
        ? ((V = C.slice(0, -1)), (lt = !0))
        : C.startsWith(Zn) && ((V = C.slice(1)), (lt = !0));
      const rt = lt && C.startsWith(Zn) ? Zn.length : 0,
        it = y && y > E ? y - E - rt : void 0;
      return em(T, lt, V, it);
    };
    if (o) {
      const g = o + tm,
        T = f;
      f = (z) =>
        z.startsWith(g) ? T(z.slice(g.length)) : em(uv, !1, z, void 0, !0);
    }
    if (r) {
      const g = f;
      f = (T) => r({ className: T, parseClassName: g });
    }
    return f;
  },
  cv = (i) => {
    const o = new Map();
    return (
      i.orderSensitiveModifiers.forEach((r, f) => {
        o.set(r, 1e6 + f);
      }),
      (r) => {
        const f = [];
        let g = [];
        for (let T = 0; T < r.length; T++) {
          const z = r[T],
            w = z[0] === "[",
            E = o.has(z);
          w || E
            ? (g.length > 0 && (g.sort(), f.push(...g), (g = [])), f.push(z))
            : g.push(z);
        }
        return (g.length > 0 && (g.sort(), f.push(...g)), f);
      }
    );
  },
  sv = (i) => ({
    cache: nv(i.cacheSize),
    parseClassName: iv(i),
    sortModifiers: cv(i),
    postfixLookupClassGroupIds: fv(i),
    ...$g(i),
  }),
  fv = (i) => {
    const o = Object.create(null),
      r = i.postfixLookupClassGroups;
    if (r) for (let f = 0; f < r.length; f++) o[r[f]] = !0;
    return o;
  },
  ov = /\s+/,
  rv = (i, o) => {
    const {
        parseClassName: r,
        getClassGroupId: f,
        getConflictingClassGroupIds: g,
        sortModifiers: T,
        postfixLookupClassGroupIds: z,
      } = o,
      w = [],
      E = i.trim().split(ov);
    let y = "";
    for (let U = E.length - 1; U >= 0; U -= 1) {
      const C = E[U],
        {
          isExternal: V,
          modifiers: lt,
          hasImportantModifier: rt,
          baseClassName: it,
          maybePostfixModifierPosition: nt,
        } = r(C);
      if (V) {
        y = C + (y.length > 0 ? " " + y : y);
        continue;
      }
      let gt = !!nt,
        j;
      if (gt) {
        const Et = it.substring(0, nt);
        j = f(Et);
        const q = j && z[j] ? f(it) : void 0;
        q && q !== j && ((j = q), (gt = !1));
      } else j = f(it);
      if (!j) {
        if (!gt) {
          y = C + (y.length > 0 ? " " + y : y);
          continue;
        }
        if (((j = f(it)), !j)) {
          y = C + (y.length > 0 ? " " + y : y);
          continue;
        }
        gt = !1;
      }
      const at =
          lt.length === 0 ? "" : lt.length === 1 ? lt[0] : T(lt).join(":"),
        bt = rt ? at + Zn : at,
        Y = bt + j;
      if (w.indexOf(Y) > -1) continue;
      w.push(Y);
      const dt = g(j, gt);
      for (let Et = 0; Et < dt.length; ++Et) {
        const q = dt[Et];
        w.push(bt + q);
      }
      y = C + (y.length > 0 ? " " + y : y);
    }
    return y;
  },
  dv = (...i) => {
    let o = 0,
      r,
      f,
      g = "";
    for (; o < i.length;)
      (r = i[o++]) && (f = xm(r)) && (g && (g += " "), (g += f));
    return g;
  },
  xm = (i) => {
    if (typeof i == "string") return i;
    let o,
      r = "";
    for (let f = 0; f < i.length; f++)
      i[f] && (o = xm(i[f])) && (r && (r += " "), (r += o));
    return r;
  },
  mv = (i, ...o) => {
    let r, f, g, T;
    const z = (E) => {
        const y = o.reduce((U, C) => C(U), i());
        return (
          (r = sv(y)),
          (f = r.cache.get),
          (g = r.cache.set),
          (T = w),
          w(E)
        );
      },
      w = (E) => {
        const y = f(E);
        if (y) return y;
        const U = rv(E, r);
        return (g(E, U), U);
      };
    return ((T = z), (...E) => T(dv(...E)));
  },
  hv = [],
  kt = (i) => {
    const o = (r) => r[i] || hv;
    return ((o.isThemeGetter = !0), (o.themeKey = i), o);
  },
  Am = /^\[(?:(\w[\w-]*):)?(.+)\]$/i,
  Em = /^\((?:(\w[\w-]*):)?(.+)\)$/i,
  yv = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/,
  gv = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
  vv =
    /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/,
  Tm =
    /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i,
  bv =
    /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i,
  pv = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
  Sv =
    /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
  wl = (i) => yv.test(i),
  ft = (i) => !!i && !Number.isNaN(Number(i)),
  Be = (i) => !!i && Number.isInteger(Number(i)),
  Rs = (i) => i.endsWith("%") && ft(i.slice(0, -1)),
  al = (i) => gv.test(i),
  zm = () => !0,
  xv = (i) => vv.test(i) && !Tm.test(i),
  Av = (i) => bv.test(i) && !Tm.test(i),
  Qs = () => !1,
  Ev = (i) => pv.test(i),
  Tv = (i) => Sv.test(i),
  zv = (i) => !G(i) && !X(i),
  Ov = (i) =>
    i.startsWith("@container") &&
    ((i[10] === "/" && i[11] !== void 0) ||
      (i[11] === "s" && i[16] !== void 0 && i.startsWith("-size/", 10)) ||
      (i[11] === "n" && i[18] !== void 0 && i.startsWith("-normal/", 10))),
  _v = (i) => ul(i, Nm, Qs),
  G = (i) => Am.test(i),
  Pl = (i) => ul(i, Mm, xv),
  Nv = (i) => ul(i, Rm, Av),
  Mv = (i) => ul(i, Yv, ft),
  Rv = (i) => ul(i, wm, zm),
  Dv = (i) => ul(i, Dm, Qs),
  wv = (i) => ul(i, Om, Qs),
  Uv = (i) => ul(i, _m, Tv),
  ui = (i) => ul(i, Um, Ev),
  X = (i) => Em.test(i),
  Ga = (i) => Ul(i, Mm),
  jv = (i) => Ul(i, Rm, !0),
  qv = (i) => Ul(i, Dm),
  lm = (i) => Ul(i, Om),
  Cv = (i) => Ul(i, Nm),
  Hv = (i) => Ul(i, _m),
  ii = (i) => Ul(i, Um, !0),
  Bv = (i) => Ul(i, wm, !0),
  ul = (i, o, r) => {
    const f = Am.exec(i);
    return f ? (f[1] ? o(f[1]) : r(f[2])) : !1;
  },
  Ul = (i, o, r = !1) => {
    const f = Em.exec(i);
    return f ? (f[1] ? o(f[1]) : r) : !1;
  },
  Om = (i) => i === "position" || i === "percentage",
  _m = (i) => i === "image" || i === "url",
  Nm = (i) => i === "length" || i === "size" || i === "bg-size",
  Mm = (i) => i === "length",
  Rm = (i) => i !== "color",
  Yv = (i) => i === "number",
  Dm = (i) => i === "family-name",
  wm = (i) => i === "number" || i === "weight",
  Um = (i) => i === "shadow",
  Gv = () => {
    const i = kt("color"),
      o = kt("font"),
      r = kt("text"),
      f = kt("font-weight"),
      g = kt("tracking"),
      T = kt("leading"),
      z = kt("breakpoint"),
      w = kt("container"),
      E = kt("spacing"),
      y = kt("radius"),
      U = kt("shadow"),
      C = kt("inset-shadow"),
      V = kt("text-shadow"),
      lt = kt("drop-shadow"),
      rt = kt("blur"),
      it = kt("perspective"),
      nt = kt("aspect"),
      gt = kt("ease"),
      j = kt("animate"),
      at = () => [
        "auto",
        "avoid",
        "all",
        "avoid-page",
        "page",
        "left",
        "right",
        "column",
      ],
      bt = () => [
        "center",
        "top",
        "bottom",
        "left",
        "right",
        "top-left",
        "left-top",
        "top-right",
        "right-top",
        "bottom-right",
        "right-bottom",
        "bottom-left",
        "left-bottom",
      ],
      Y = () => [...bt(), X, G],
      dt = () => ["auto", "hidden", "clip", "visible", "scroll"],
      Et = () => ["auto", "contain", "none"],
      q = () => [X, G, E],
      xt = () => [wl, "full", "auto", ...q()],
      Z = () => [Be, "none", "subgrid", X, G],
      ct = () => ["auto", { span: ["full", Be, X, G] }, Be, X, G],
      $ = () => [Be, "auto", X, G],
      Ut = () => ["auto", "min", "max", "fr", X, G],
      W = () => [
        "start",
        "end",
        "center",
        "between",
        "around",
        "evenly",
        "stretch",
        "baseline",
        "center-safe",
        "end-safe",
      ],
      mt = () => [
        "start",
        "end",
        "center",
        "stretch",
        "center-safe",
        "end-safe",
      ],
      A = () => ["auto", ...q()],
      D = () => [
        wl,
        "auto",
        "full",
        "dvw",
        "dvh",
        "lvw",
        "lvh",
        "svw",
        "svh",
        "min",
        "max",
        "fit",
        ...q(),
      ],
      Q = () => [
        w,
        wl,
        "screen",
        "full",
        "dvw",
        "lvw",
        "svw",
        "min",
        "max",
        "fit",
        ...q(),
      ],
      vt = () => [
        wl,
        "screen",
        "full",
        "lh",
        "dvh",
        "lvh",
        "svh",
        "min",
        "max",
        "fit",
        ...q(),
      ],
      d = () => [i, X, G],
      R = () => [...bt(), lm, wv, { position: [X, G] }],
      B = () => ["no-repeat", { repeat: ["", "x", "y", "space", "round"] }],
      H = () => ["auto", "cover", "contain", Cv, _v, { size: [X, G] }],
      J = () => [Rs, Ga, Pl],
      P = () => ["", "none", "full", y, X, G],
      L = () => ["", ft, Ga, Pl],
      Lt = () => ["solid", "dashed", "dotted", "double"],
      Mt = () => [
        "normal",
        "multiply",
        "screen",
        "overlay",
        "darken",
        "lighten",
        "color-dodge",
        "color-burn",
        "hard-light",
        "soft-light",
        "difference",
        "exclusion",
        "hue",
        "saturation",
        "color",
        "luminosity",
      ],
      Rt = () => [ft, Rs, jv, Nv],
      ta = () => ["", "none", rt, X, G],
      Qe = () => ["none", ft, X, G],
      il = () => ["none", ft, X, G],
      jl = () => [ft, X, G],
      cl = () => [wl, "full", ...q()];
    return {
      cacheSize: 500,
      theme: {
        animate: ["spin", "ping", "pulse", "bounce"],
        aspect: ["video"],
        blur: [al],
        breakpoint: [al],
        color: [zm],
        container: [al],
        "drop-shadow": [al],
        ease: ["in", "out", "in-out"],
        font: [zv],
        "font-weight": [
          "thin",
          "extralight",
          "light",
          "normal",
          "medium",
          "semibold",
          "bold",
          "extrabold",
          "black",
        ],
        "inset-shadow": [al],
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
        perspective: [
          "dramatic",
          "near",
          "normal",
          "midrange",
          "distant",
          "none",
        ],
        radius: [al],
        shadow: [al],
        spacing: ["px", ft],
        text: [al],
        "text-shadow": [al],
        tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"],
      },
      classGroups: {
        aspect: [{ aspect: ["auto", "square", wl, G, X, nt] }],
        container: ["container"],
        "container-type": [{ "@container": ["", "normal", "size", X, G] }],
        "container-named": [Ov],
        columns: [{ columns: [ft, "auto", G, X, w] }],
        "break-after": [{ "break-after": at() }],
        "break-before": [{ "break-before": at() }],
        "break-inside": [
          { "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"] },
        ],
        "box-decoration": [{ "box-decoration": ["slice", "clone"] }],
        box: [{ box: ["border", "content"] }],
        display: [
          "block",
          "inline-block",
          "inline",
          "flex",
          "inline-flex",
          "table",
          "inline-table",
          "table-caption",
          "table-cell",
          "table-column",
          "table-column-group",
          "table-footer-group",
          "table-header-group",
          "table-row-group",
          "table-row",
          "flow-root",
          "grid",
          "inline-grid",
          "contents",
          "list-item",
          "hidden",
        ],
        sr: ["sr-only"],
        "not-sr": ["not-sr-only"],
        float: [{ float: ["right", "left", "none", "start", "end"] }],
        clear: [{ clear: ["left", "right", "both", "none", "start", "end"] }],
        isolation: ["isolate", "isolation-auto"],
        "object-fit": [
          { object: ["contain", "cover", "fill", "none", "scale-down"] },
        ],
        "object-position": [{ object: Y() }],
        overflow: [{ overflow: dt() }],
        "overflow-x": [{ "overflow-x": dt() }],
        "overflow-y": [{ "overflow-y": dt() }],
        overscroll: [{ overscroll: Et() }],
        "overscroll-x": [{ "overscroll-x": Et() }],
        "overscroll-y": [{ "overscroll-y": Et() }],
        position: ["static", "fixed", "absolute", "relative", "sticky"],
        inset: [{ inset: xt() }],
        "inset-x": [{ "inset-x": xt() }],
        "inset-y": [{ "inset-y": xt() }],
        start: [{ "inset-s": xt(), start: xt() }],
        end: [{ "inset-e": xt(), end: xt() }],
        "inset-bs": [{ "inset-bs": xt() }],
        "inset-be": [{ "inset-be": xt() }],
        top: [{ top: xt() }],
        right: [{ right: xt() }],
        bottom: [{ bottom: xt() }],
        left: [{ left: xt() }],
        visibility: ["visible", "invisible", "collapse"],
        z: [{ z: [Be, "auto", X, G] }],
        basis: [{ basis: [wl, "full", "auto", w, ...q()] }],
        "flex-direction": [
          { flex: ["row", "row-reverse", "col", "col-reverse"] },
        ],
        "flex-wrap": [{ flex: ["nowrap", "wrap", "wrap-reverse"] }],
        flex: [{ flex: [ft, wl, "auto", "initial", "none", X, G] }],
        grow: [{ grow: ["", ft, X, G] }],
        shrink: [{ shrink: ["", ft, X, G] }],
        order: [{ order: [Be, "first", "last", "none", X, G] }],
        "grid-cols": [{ "grid-cols": Z() }],
        "col-start-end": [{ col: ct() }],
        "col-start": [{ "col-start": $() }],
        "col-end": [{ "col-end": $() }],
        "grid-rows": [{ "grid-rows": Z() }],
        "row-start-end": [{ row: ct() }],
        "row-start": [{ "row-start": $() }],
        "row-end": [{ "row-end": $() }],
        "grid-flow": [
          { "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"] },
        ],
        "auto-cols": [{ "auto-cols": Ut() }],
        "auto-rows": [{ "auto-rows": Ut() }],
        gap: [{ gap: q() }],
        "gap-x": [{ "gap-x": q() }],
        "gap-y": [{ "gap-y": q() }],
        "justify-content": [{ justify: [...W(), "normal"] }],
        "justify-items": [{ "justify-items": [...mt(), "normal"] }],
        "justify-self": [{ "justify-self": ["auto", ...mt()] }],
        "align-content": [{ content: ["normal", ...W()] }],
        "align-items": [{ items: [...mt(), { baseline: ["", "last"] }] }],
        "align-self": [{ self: ["auto", ...mt(), { baseline: ["", "last"] }] }],
        "place-content": [{ "place-content": W() }],
        "place-items": [{ "place-items": [...mt(), "baseline"] }],
        "place-self": [{ "place-self": ["auto", ...mt()] }],
        p: [{ p: q() }],
        px: [{ px: q() }],
        py: [{ py: q() }],
        ps: [{ ps: q() }],
        pe: [{ pe: q() }],
        pbs: [{ pbs: q() }],
        pbe: [{ pbe: q() }],
        pt: [{ pt: q() }],
        pr: [{ pr: q() }],
        pb: [{ pb: q() }],
        pl: [{ pl: q() }],
        m: [{ m: A() }],
        mx: [{ mx: A() }],
        my: [{ my: A() }],
        ms: [{ ms: A() }],
        me: [{ me: A() }],
        mbs: [{ mbs: A() }],
        mbe: [{ mbe: A() }],
        mt: [{ mt: A() }],
        mr: [{ mr: A() }],
        mb: [{ mb: A() }],
        ml: [{ ml: A() }],
        "space-x": [{ "space-x": q() }],
        "space-x-reverse": ["space-x-reverse"],
        "space-y": [{ "space-y": q() }],
        "space-y-reverse": ["space-y-reverse"],
        size: [{ size: D() }],
        "inline-size": [{ inline: ["auto", ...Q()] }],
        "min-inline-size": [{ "min-inline": ["auto", ...Q()] }],
        "max-inline-size": [{ "max-inline": ["none", ...Q()] }],
        "block-size": [{ block: ["auto", ...vt()] }],
        "min-block-size": [{ "min-block": ["auto", ...vt()] }],
        "max-block-size": [{ "max-block": ["none", ...vt()] }],
        w: [{ w: [w, "screen", ...D()] }],
        "min-w": [{ "min-w": [w, "screen", "none", ...D()] }],
        "max-w": [
          { "max-w": [w, "screen", "none", "prose", { screen: [z] }, ...D()] },
        ],
        h: [{ h: ["screen", "lh", ...D()] }],
        "min-h": [{ "min-h": ["screen", "lh", "none", ...D()] }],
        "max-h": [{ "max-h": ["screen", "lh", "none", ...D()] }],
        "font-size": [{ text: ["base", r, Ga, Pl] }],
        "font-smoothing": ["antialiased", "subpixel-antialiased"],
        "font-style": ["italic", "not-italic"],
        "font-weight": [{ font: [f, Bv, Rv] }],
        "font-stretch": [
          {
            "font-stretch": [
              "ultra-condensed",
              "extra-condensed",
              "condensed",
              "semi-condensed",
              "normal",
              "semi-expanded",
              "expanded",
              "extra-expanded",
              "ultra-expanded",
              Rs,
              G,
            ],
          },
        ],
        "font-family": [{ font: [qv, Dv, o] }],
        "font-features": [{ "font-features": [G] }],
        "fvn-normal": ["normal-nums"],
        "fvn-ordinal": ["ordinal"],
        "fvn-slashed-zero": ["slashed-zero"],
        "fvn-figure": ["lining-nums", "oldstyle-nums"],
        "fvn-spacing": ["proportional-nums", "tabular-nums"],
        "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
        tracking: [{ tracking: [g, X, G] }],
        "line-clamp": [{ "line-clamp": [ft, "none", X, G] }],
        leading: [{ leading: ["none", T, ...q()] }],
        "list-image": [{ "list-image": ["none", X, G] }],
        "list-style-position": [{ list: ["inside", "outside"] }],
        "list-style-type": [{ list: ["disc", "decimal", "none", X, G] }],
        "text-alignment": [
          { text: ["left", "center", "right", "justify", "start", "end"] },
        ],
        "placeholder-color": [{ placeholder: d() }],
        "text-color": [{ text: d() }],
        "text-decoration": [
          "underline",
          "overline",
          "line-through",
          "no-underline",
        ],
        "text-decoration-style": [{ decoration: [...Lt(), "wavy"] }],
        "text-decoration-thickness": [
          { decoration: [ft, "from-font", "auto", Ga, lm, Pl] },
        ],
        "text-decoration-color": [{ decoration: d() }],
        "underline-offset": [{ "underline-offset": [ft, "auto", X, G] }],
        "text-transform": [
          "uppercase",
          "lowercase",
          "capitalize",
          "normal-case",
        ],
        "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
        "text-wrap": [{ text: ["wrap", "nowrap", "balance", "pretty"] }],
        indent: [{ indent: q() }],
        "tab-size": [{ tab: [Be, X, G] }],
        "vertical-align": [
          {
            align: [
              "baseline",
              "top",
              "middle",
              "bottom",
              "text-top",
              "text-bottom",
              "sub",
              "super",
              X,
              G,
            ],
          },
        ],
        whitespace: [
          {
            whitespace: [
              "normal",
              "nowrap",
              "pre",
              "pre-line",
              "pre-wrap",
              "break-spaces",
            ],
          },
        ],
        break: [{ break: ["normal", "words", "all", "keep"] }],
        wrap: [{ wrap: ["break-word", "anywhere", "normal"] }],
        hyphens: [{ hyphens: ["none", "manual", "auto"] }],
        content: [{ content: ["none", X, G] }],
        "bg-attachment": [{ bg: ["fixed", "local", "scroll"] }],
        "bg-clip": [{ "bg-clip": ["border", "padding", "content", "text"] }],
        "bg-origin": [{ "bg-origin": ["border", "padding", "content"] }],
        "bg-position": [{ bg: R() }],
        "bg-repeat": [{ bg: B() }],
        "bg-size": [{ bg: H() }],
        "bg-image": [
          {
            bg: [
              "none",
              {
                linear: [
                  { to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"] },
                  Be,
                  X,
                  G,
                ],
                radial: ["", X, G],
                conic: ["", Be, X, G],
              },
              Hv,
              Uv,
            ],
          },
        ],
        "bg-color": [{ bg: d() }],
        "gradient-from-pos": [{ from: J() }],
        "gradient-via-pos": [{ via: J() }],
        "gradient-to-pos": [{ to: J() }],
        "gradient-from": [{ from: d() }],
        "gradient-via": [{ via: d() }],
        "gradient-to": [{ to: d() }],
        rounded: [{ rounded: P() }],
        "rounded-s": [{ "rounded-s": P() }],
        "rounded-e": [{ "rounded-e": P() }],
        "rounded-t": [{ "rounded-t": P() }],
        "rounded-r": [{ "rounded-r": P() }],
        "rounded-b": [{ "rounded-b": P() }],
        "rounded-l": [{ "rounded-l": P() }],
        "rounded-ss": [{ "rounded-ss": P() }],
        "rounded-se": [{ "rounded-se": P() }],
        "rounded-ee": [{ "rounded-ee": P() }],
        "rounded-es": [{ "rounded-es": P() }],
        "rounded-tl": [{ "rounded-tl": P() }],
        "rounded-tr": [{ "rounded-tr": P() }],
        "rounded-br": [{ "rounded-br": P() }],
        "rounded-bl": [{ "rounded-bl": P() }],
        "border-w": [{ border: L() }],
        "border-w-x": [{ "border-x": L() }],
        "border-w-y": [{ "border-y": L() }],
        "border-w-s": [{ "border-s": L() }],
        "border-w-e": [{ "border-e": L() }],
        "border-w-bs": [{ "border-bs": L() }],
        "border-w-be": [{ "border-be": L() }],
        "border-w-t": [{ "border-t": L() }],
        "border-w-r": [{ "border-r": L() }],
        "border-w-b": [{ "border-b": L() }],
        "border-w-l": [{ "border-l": L() }],
        "divide-x": [{ "divide-x": L() }],
        "divide-x-reverse": ["divide-x-reverse"],
        "divide-y": [{ "divide-y": L() }],
        "divide-y-reverse": ["divide-y-reverse"],
        "border-style": [{ border: [...Lt(), "hidden", "none"] }],
        "divide-style": [{ divide: [...Lt(), "hidden", "none"] }],
        "border-color": [{ border: d() }],
        "border-color-x": [{ "border-x": d() }],
        "border-color-y": [{ "border-y": d() }],
        "border-color-s": [{ "border-s": d() }],
        "border-color-e": [{ "border-e": d() }],
        "border-color-bs": [{ "border-bs": d() }],
        "border-color-be": [{ "border-be": d() }],
        "border-color-t": [{ "border-t": d() }],
        "border-color-r": [{ "border-r": d() }],
        "border-color-b": [{ "border-b": d() }],
        "border-color-l": [{ "border-l": d() }],
        "divide-color": [{ divide: d() }],
        "outline-style": [{ outline: [...Lt(), "none", "hidden"] }],
        "outline-offset": [{ "outline-offset": [ft, X, G] }],
        "outline-w": [{ outline: ["", ft, Ga, Pl] }],
        "outline-color": [{ outline: d() }],
        shadow: [{ shadow: ["", "inner", "none", U, ii, ui] }],
        "shadow-color": [{ shadow: d() }],
        "inset-shadow": [{ "inset-shadow": ["none", C, ii, ui] }],
        "inset-shadow-color": [{ "inset-shadow": d() }],
        "ring-w": [{ ring: L() }],
        "ring-w-inset": ["ring-inset"],
        "ring-color": [{ ring: d() }],
        "ring-offset-w": [{ "ring-offset": [ft, Pl] }],
        "ring-offset-color": [{ "ring-offset": d() }],
        "inset-ring-w": [{ "inset-ring": L() }],
        "inset-ring-color": [{ "inset-ring": d() }],
        "text-shadow": [{ "text-shadow": ["none", V, ii, ui] }],
        "text-shadow-color": [{ "text-shadow": d() }],
        opacity: [{ opacity: [ft, X, G] }],
        "mix-blend": [
          { "mix-blend": [...Mt(), "plus-darker", "plus-lighter"] },
        ],
        "bg-blend": [{ "bg-blend": Mt() }],
        "mask-clip": [
          {
            "mask-clip": [
              "border",
              "padding",
              "content",
              "fill",
              "stroke",
              "view",
            ],
          },
          "mask-no-clip",
        ],
        "mask-composite": [
          { mask: ["add", "subtract", "intersect", "exclude"] },
        ],
        "mask-image-linear-pos": [{ "mask-linear": [ft] }],
        "mask-image-linear-from-pos": [{ "mask-linear-from": Rt() }],
        "mask-image-linear-to-pos": [{ "mask-linear-to": Rt() }],
        "mask-image-linear-from-color": [{ "mask-linear-from": d() }],
        "mask-image-linear-to-color": [{ "mask-linear-to": d() }],
        "mask-image-t-from-pos": [{ "mask-t-from": Rt() }],
        "mask-image-t-to-pos": [{ "mask-t-to": Rt() }],
        "mask-image-t-from-color": [{ "mask-t-from": d() }],
        "mask-image-t-to-color": [{ "mask-t-to": d() }],
        "mask-image-r-from-pos": [{ "mask-r-from": Rt() }],
        "mask-image-r-to-pos": [{ "mask-r-to": Rt() }],
        "mask-image-r-from-color": [{ "mask-r-from": d() }],
        "mask-image-r-to-color": [{ "mask-r-to": d() }],
        "mask-image-b-from-pos": [{ "mask-b-from": Rt() }],
        "mask-image-b-to-pos": [{ "mask-b-to": Rt() }],
        "mask-image-b-from-color": [{ "mask-b-from": d() }],
        "mask-image-b-to-color": [{ "mask-b-to": d() }],
        "mask-image-l-from-pos": [{ "mask-l-from": Rt() }],
        "mask-image-l-to-pos": [{ "mask-l-to": Rt() }],
        "mask-image-l-from-color": [{ "mask-l-from": d() }],
        "mask-image-l-to-color": [{ "mask-l-to": d() }],
        "mask-image-x-from-pos": [{ "mask-x-from": Rt() }],
        "mask-image-x-to-pos": [{ "mask-x-to": Rt() }],
        "mask-image-x-from-color": [{ "mask-x-from": d() }],
        "mask-image-x-to-color": [{ "mask-x-to": d() }],
        "mask-image-y-from-pos": [{ "mask-y-from": Rt() }],
        "mask-image-y-to-pos": [{ "mask-y-to": Rt() }],
        "mask-image-y-from-color": [{ "mask-y-from": d() }],
        "mask-image-y-to-color": [{ "mask-y-to": d() }],
        "mask-image-radial": [{ "mask-radial": [X, G] }],
        "mask-image-radial-from-pos": [{ "mask-radial-from": Rt() }],
        "mask-image-radial-to-pos": [{ "mask-radial-to": Rt() }],
        "mask-image-radial-from-color": [{ "mask-radial-from": d() }],
        "mask-image-radial-to-color": [{ "mask-radial-to": d() }],
        "mask-image-radial-shape": [{ mask: ["circle", "ellipse"] }],
        "mask-image-radial-size": [
          {
            "mask-radial": [
              { closest: ["side", "corner"], farthest: ["side", "corner"] },
            ],
          },
        ],
        "mask-image-radial-pos": [{ "mask-radial-at": bt() }],
        "mask-image-conic-pos": [{ "mask-conic": [ft] }],
        "mask-image-conic-from-pos": [{ "mask-conic-from": Rt() }],
        "mask-image-conic-to-pos": [{ "mask-conic-to": Rt() }],
        "mask-image-conic-from-color": [{ "mask-conic-from": d() }],
        "mask-image-conic-to-color": [{ "mask-conic-to": d() }],
        "mask-mode": [{ mask: ["alpha", "luminance", "match"] }],
        "mask-origin": [
          {
            "mask-origin": [
              "border",
              "padding",
              "content",
              "fill",
              "stroke",
              "view",
            ],
          },
        ],
        "mask-position": [{ mask: R() }],
        "mask-repeat": [{ mask: B() }],
        "mask-size": [{ mask: H() }],
        "mask-type": [{ "mask-type": ["alpha", "luminance"] }],
        "mask-image": [{ mask: ["none", X, G] }],
        filter: [{ filter: ["", "none", X, G] }],
        blur: [{ blur: ta() }],
        brightness: [{ brightness: [ft, X, G] }],
        contrast: [{ contrast: [ft, X, G] }],
        "drop-shadow": [{ "drop-shadow": ["", "none", lt, ii, ui] }],
        "drop-shadow-color": [{ "drop-shadow": d() }],
        grayscale: [{ grayscale: ["", ft, X, G] }],
        "hue-rotate": [{ "hue-rotate": [ft, X, G] }],
        invert: [{ invert: ["", ft, X, G] }],
        saturate: [{ saturate: [ft, X, G] }],
        sepia: [{ sepia: ["", ft, X, G] }],
        "backdrop-filter": [{ "backdrop-filter": ["", "none", X, G] }],
        "backdrop-blur": [{ "backdrop-blur": ta() }],
        "backdrop-brightness": [{ "backdrop-brightness": [ft, X, G] }],
        "backdrop-contrast": [{ "backdrop-contrast": [ft, X, G] }],
        "backdrop-grayscale": [{ "backdrop-grayscale": ["", ft, X, G] }],
        "backdrop-hue-rotate": [{ "backdrop-hue-rotate": [ft, X, G] }],
        "backdrop-invert": [{ "backdrop-invert": ["", ft, X, G] }],
        "backdrop-opacity": [{ "backdrop-opacity": [ft, X, G] }],
        "backdrop-saturate": [{ "backdrop-saturate": [ft, X, G] }],
        "backdrop-sepia": [{ "backdrop-sepia": ["", ft, X, G] }],
        "border-collapse": [{ border: ["collapse", "separate"] }],
        "border-spacing": [{ "border-spacing": q() }],
        "border-spacing-x": [{ "border-spacing-x": q() }],
        "border-spacing-y": [{ "border-spacing-y": q() }],
        "table-layout": [{ table: ["auto", "fixed"] }],
        caption: [{ caption: ["top", "bottom"] }],
        transition: [
          {
            transition: [
              "",
              "all",
              "colors",
              "opacity",
              "shadow",
              "transform",
              "none",
              X,
              G,
            ],
          },
        ],
        "transition-behavior": [{ transition: ["normal", "discrete"] }],
        duration: [{ duration: [ft, "initial", X, G] }],
        ease: [{ ease: ["linear", "initial", gt, X, G] }],
        delay: [{ delay: [ft, X, G] }],
        animate: [{ animate: ["none", j, X, G] }],
        backface: [{ backface: ["hidden", "visible"] }],
        perspective: [{ perspective: [it, X, G] }],
        "perspective-origin": [{ "perspective-origin": Y() }],
        rotate: [{ rotate: Qe() }],
        "rotate-x": [{ "rotate-x": Qe() }],
        "rotate-y": [{ "rotate-y": Qe() }],
        "rotate-z": [{ "rotate-z": Qe() }],
        scale: [{ scale: il() }],
        "scale-x": [{ "scale-x": il() }],
        "scale-y": [{ "scale-y": il() }],
        "scale-z": [{ "scale-z": il() }],
        "scale-3d": ["scale-3d"],
        skew: [{ skew: jl() }],
        "skew-x": [{ "skew-x": jl() }],
        "skew-y": [{ "skew-y": jl() }],
        transform: [{ transform: [X, G, "", "none", "gpu", "cpu"] }],
        "transform-origin": [{ origin: Y() }],
        "transform-style": [{ transform: ["3d", "flat"] }],
        translate: [{ translate: cl() }],
        "translate-x": [{ "translate-x": cl() }],
        "translate-y": [{ "translate-y": cl() }],
        "translate-z": [{ "translate-z": cl() }],
        "translate-none": ["translate-none"],
        zoom: [{ zoom: [Be, X, G] }],
        accent: [{ accent: d() }],
        appearance: [{ appearance: ["none", "auto"] }],
        "caret-color": [{ caret: d() }],
        "color-scheme": [
          {
            scheme: [
              "normal",
              "dark",
              "light",
              "light-dark",
              "only-dark",
              "only-light",
            ],
          },
        ],
        cursor: [
          {
            cursor: [
              "auto",
              "default",
              "pointer",
              "wait",
              "text",
              "move",
              "help",
              "not-allowed",
              "none",
              "context-menu",
              "progress",
              "cell",
              "crosshair",
              "vertical-text",
              "alias",
              "copy",
              "no-drop",
              "grab",
              "grabbing",
              "all-scroll",
              "col-resize",
              "row-resize",
              "n-resize",
              "e-resize",
              "s-resize",
              "w-resize",
              "ne-resize",
              "nw-resize",
              "se-resize",
              "sw-resize",
              "ew-resize",
              "ns-resize",
              "nesw-resize",
              "nwse-resize",
              "zoom-in",
              "zoom-out",
              X,
              G,
            ],
          },
        ],
        "field-sizing": [{ "field-sizing": ["fixed", "content"] }],
        "pointer-events": [{ "pointer-events": ["auto", "none"] }],
        resize: [{ resize: ["none", "", "y", "x"] }],
        "scroll-behavior": [{ scroll: ["auto", "smooth"] }],
        "scrollbar-thumb-color": [{ "scrollbar-thumb": d() }],
        "scrollbar-track-color": [{ "scrollbar-track": d() }],
        "scrollbar-gutter": [
          { "scrollbar-gutter": ["auto", "stable", "both"] },
        ],
        "scrollbar-w": [{ scrollbar: ["auto", "thin", "none"] }],
        "scroll-m": [{ "scroll-m": q() }],
        "scroll-mx": [{ "scroll-mx": q() }],
        "scroll-my": [{ "scroll-my": q() }],
        "scroll-ms": [{ "scroll-ms": q() }],
        "scroll-me": [{ "scroll-me": q() }],
        "scroll-mbs": [{ "scroll-mbs": q() }],
        "scroll-mbe": [{ "scroll-mbe": q() }],
        "scroll-mt": [{ "scroll-mt": q() }],
        "scroll-mr": [{ "scroll-mr": q() }],
        "scroll-mb": [{ "scroll-mb": q() }],
        "scroll-ml": [{ "scroll-ml": q() }],
        "scroll-p": [{ "scroll-p": q() }],
        "scroll-px": [{ "scroll-px": q() }],
        "scroll-py": [{ "scroll-py": q() }],
        "scroll-ps": [{ "scroll-ps": q() }],
        "scroll-pe": [{ "scroll-pe": q() }],
        "scroll-pbs": [{ "scroll-pbs": q() }],
        "scroll-pbe": [{ "scroll-pbe": q() }],
        "scroll-pt": [{ "scroll-pt": q() }],
        "scroll-pr": [{ "scroll-pr": q() }],
        "scroll-pb": [{ "scroll-pb": q() }],
        "scroll-pl": [{ "scroll-pl": q() }],
        "snap-align": [{ snap: ["start", "end", "center", "align-none"] }],
        "snap-stop": [{ snap: ["normal", "always"] }],
        "snap-type": [{ snap: ["none", "x", "y", "both"] }],
        "snap-strictness": [{ snap: ["mandatory", "proximity"] }],
        touch: [{ touch: ["auto", "none", "manipulation"] }],
        "touch-x": [{ "touch-pan": ["x", "left", "right"] }],
        "touch-y": [{ "touch-pan": ["y", "up", "down"] }],
        "touch-pz": ["touch-pinch-zoom"],
        select: [{ select: ["none", "text", "all", "auto"] }],
        "will-change": [
          { "will-change": ["auto", "scroll", "contents", "transform", X, G] },
        ],
        fill: [{ fill: ["none", ...d()] }],
        "stroke-w": [{ stroke: [ft, Ga, Pl, Mv] }],
        stroke: [{ stroke: ["none", ...d()] }],
        "forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }],
      },
      conflictingClassGroups: {
        "container-named": ["container-type"],
        overflow: ["overflow-x", "overflow-y"],
        overscroll: ["overscroll-x", "overscroll-y"],
        inset: [
          "inset-x",
          "inset-y",
          "inset-bs",
          "inset-be",
          "start",
          "end",
          "top",
          "right",
          "bottom",
          "left",
        ],
        "inset-x": ["start", "end", "right", "left"],
        "inset-y": ["inset-bs", "inset-be", "top", "bottom"],
        flex: ["basis", "grow", "shrink"],
        gap: ["gap-x", "gap-y"],
        "place-content": ["align-content", "justify-content"],
        "place-items": ["align-items", "justify-items"],
        "place-self": ["align-self", "justify-self"],
        p: ["px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl"],
        px: ["ps", "pe", "pr", "pl"],
        py: ["pbs", "pbe", "pt", "pb"],
        m: ["mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml"],
        mx: ["ms", "me", "mr", "ml"],
        my: ["mbs", "mbe", "mt", "mb"],
        size: ["w", "h"],
        "fvn-normal": [
          "fvn-ordinal",
          "fvn-slashed-zero",
          "fvn-figure",
          "fvn-spacing",
          "fvn-fraction",
        ],
        "fvn-ordinal": ["fvn-normal"],
        "fvn-slashed-zero": ["fvn-normal"],
        "fvn-figure": ["fvn-normal"],
        "fvn-spacing": ["fvn-normal"],
        "fvn-fraction": ["fvn-normal"],
        "line-clamp": ["display", "overflow"],
        sr: [
          "not-sr",
          "position",
          "size",
          "w",
          "h",
          "p",
          "px",
          "py",
          "ps",
          "pe",
          "pbs",
          "pbe",
          "pt",
          "pr",
          "pb",
          "pl",
          "m",
          "mx",
          "my",
          "ms",
          "me",
          "mbs",
          "mbe",
          "mt",
          "mr",
          "mb",
          "ml",
          "overflow",
          "overflow-x",
          "overflow-y",
          "whitespace",
        ],
        "not-sr": ["sr"],
        rounded: [
          "rounded-s",
          "rounded-e",
          "rounded-t",
          "rounded-r",
          "rounded-b",
          "rounded-l",
          "rounded-ss",
          "rounded-se",
          "rounded-ee",
          "rounded-es",
          "rounded-tl",
          "rounded-tr",
          "rounded-br",
          "rounded-bl",
        ],
        "rounded-s": ["rounded-ss", "rounded-es"],
        "rounded-e": ["rounded-se", "rounded-ee"],
        "rounded-t": ["rounded-tl", "rounded-tr"],
        "rounded-r": ["rounded-tr", "rounded-br"],
        "rounded-b": ["rounded-br", "rounded-bl"],
        "rounded-l": ["rounded-tl", "rounded-bl"],
        "border-spacing": ["border-spacing-x", "border-spacing-y"],
        "border-w": [
          "border-w-x",
          "border-w-y",
          "border-w-s",
          "border-w-e",
          "border-w-bs",
          "border-w-be",
          "border-w-t",
          "border-w-r",
          "border-w-b",
          "border-w-l",
        ],
        "border-w-x": ["border-w-s", "border-w-e", "border-w-r", "border-w-l"],
        "border-w-y": [
          "border-w-bs",
          "border-w-be",
          "border-w-t",
          "border-w-b",
        ],
        "border-color": [
          "border-color-x",
          "border-color-y",
          "border-color-s",
          "border-color-e",
          "border-color-bs",
          "border-color-be",
          "border-color-t",
          "border-color-r",
          "border-color-b",
          "border-color-l",
        ],
        "border-color-x": [
          "border-color-s",
          "border-color-e",
          "border-color-r",
          "border-color-l",
        ],
        "border-color-y": [
          "border-color-bs",
          "border-color-be",
          "border-color-t",
          "border-color-b",
        ],
        "mask-image-x-from-pos": [
          "mask-image-r-from-pos",
          "mask-image-l-from-pos",
        ],
        "mask-image-x-to-pos": ["mask-image-r-to-pos", "mask-image-l-to-pos"],
        "mask-image-x-from-color": [
          "mask-image-r-from-color",
          "mask-image-l-from-color",
        ],
        "mask-image-x-to-color": [
          "mask-image-r-to-color",
          "mask-image-l-to-color",
        ],
        "mask-image-y-from-pos": [
          "mask-image-t-from-pos",
          "mask-image-b-from-pos",
        ],
        "mask-image-y-to-pos": ["mask-image-t-to-pos", "mask-image-b-to-pos"],
        "mask-image-y-from-color": [
          "mask-image-t-from-color",
          "mask-image-b-from-color",
        ],
        "mask-image-y-to-color": [
          "mask-image-t-to-color",
          "mask-image-b-to-color",
        ],
        translate: ["translate-x", "translate-y", "translate-none"],
        "translate-none": [
          "translate",
          "translate-x",
          "translate-y",
          "translate-z",
        ],
        "scroll-m": [
          "scroll-mx",
          "scroll-my",
          "scroll-ms",
          "scroll-me",
          "scroll-mbs",
          "scroll-mbe",
          "scroll-mt",
          "scroll-mr",
          "scroll-mb",
          "scroll-ml",
        ],
        "scroll-mx": ["scroll-ms", "scroll-me", "scroll-mr", "scroll-ml"],
        "scroll-my": ["scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mb"],
        "scroll-p": [
          "scroll-px",
          "scroll-py",
          "scroll-ps",
          "scroll-pe",
          "scroll-pbs",
          "scroll-pbe",
          "scroll-pt",
          "scroll-pr",
          "scroll-pb",
          "scroll-pl",
        ],
        "scroll-px": ["scroll-ps", "scroll-pe", "scroll-pr", "scroll-pl"],
        "scroll-py": ["scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pb"],
        touch: ["touch-x", "touch-y", "touch-pz"],
        "touch-x": ["touch"],
        "touch-y": ["touch"],
        "touch-pz": ["touch"],
      },
      conflictingClassGroupModifiers: { "font-size": ["leading"] },
      postfixLookupClassGroups: ["container-type"],
      orderSensitiveModifiers: [
        "*",
        "**",
        "after",
        "backdrop",
        "before",
        "details-content",
        "file",
        "first-letter",
        "first-line",
        "marker",
        "placeholder",
        "selection",
      ],
    };
  },
  Qv = mv(Gv);
function Xs(...i) {
  return Qv(vm(i));
}
const Xv = Vg(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none",
  {
    variants: {
      variant: {
        default: "cmf-btn-raised bg-primary text-primary-foreground hover:bg-[#2a2a28]",
        outline: "cmf-btn-raised border-0 bg-white text-foreground hover:bg-white",
        ghost: "hover:bg-black/5",
      },
      size: { default: "h-9 px-5", sm: "h-[30px] px-4 text-sm" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);
function nl({ className: i, variant: o, size: r, asChild: f = !1, ...g }) {
  const T = f ? Yg : "button";
  return O.jsx(T, { className: Xs(Xv({ variant: o, size: r }), i), ...g });
}
function Qn({ className: i, type: o, ...r }) {
  return O.jsx("input", {
    type: o,
    className: Xs(
      "flex h-12 w-full rounded-xl border border-input bg-white px-3 text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
      i,
    ),
    ...r,
  });
}
var Zv = nm(),
  kv = Object.defineProperty,
  Vv = (i, o) => kv(i, "name", { value: o, configurable: !0 }),
  Lv = [
    "a",
    "button",
    "div",
    "form",
    "h2",
    "h3",
    "img",
    "input",
    "label",
    "li",
    "nav",
    "ol",
    "p",
    "select",
    "span",
    "svg",
    "ul",
  ],
  Kv = Lv.reduce((i, o) => {
    const r = Bs(`Primitive.${o}`),
      f = et.forwardRef((g, T) => {
        const { asChild: z, ...w } = g,
          E = z ? r : o;
        return (
          typeof window < "u" && (window[Symbol.for("radix-ui")] = !0),
          O.jsx(E, { ...w, ref: T })
        );
      });
    return ((f.displayName = `Primitive.${o}`), { ...i, [o]: f });
  }, {});
function Jv(i, o) {
  i && Zv.flushSync(() => i.dispatchEvent(o));
}
Vv(Jv, "dispatchDiscreteCustomEvent");
var $v = Object.defineProperty,
  Wv = (i, o) => $v(i, "name", { value: o, configurable: !0 }),
  Fv = et.forwardRef(
    Wv(function (o, r) {
      return O.jsx(Kv.label, {
        ...o,
        ref: r,
        onMouseDown: (f) => {
          var T;
          f.target.closest("button, input, select, textarea") ||
            ((T = o.onMouseDown) == null || T.call(o, f),
            !f.defaultPrevented && f.detail > 1 && f.preventDefault());
        },
      });
    }, "Label"),
  );
function Xn({ className: i, ...o }) {
  return O.jsx(Fv, {
    className: Xs("text-sm font-medium leading-none text-foreground", i),
    ...o,
  });
}
function Iv({ serverUrl: i, token: o, sessionId: r, opened: f, sessionLabel: sheetLabel, sessionDetail: sheetDetail }) {
  window.CmfSummary && window.CmfSummary.setContext({ serverUrl: i, token: o, desktop: true });
  const [g, T] = et.useState(null),
    z = et.useRef([]),
    [w, E] = et.useState(null),
    [y, U] = et.useState(null),
    [C, V] = et.useState({});
  function lt(j) {
    ((z.current = j), T(j));
  }
  et.useEffect(() => {
    let j = !1;
    const at = async () => {
      try {
        const Y = await Us(i, o);
        if (j) return;
        const dt = await am(i, o, z.current, Y.requests, Y.blocked);
        if (j) return;
        (lt(Jd(z.current, Y.requests, Y.blocked, dt)), E(null));
      } catch (Y) {
        j || E(Y instanceof ae ? Y.message : "暂时读不到待审批请求");
      }
    };
    at();
    const bt = setInterval(() => void at(), 3e3);
    return () => {
      ((j = !0), clearInterval(bt));
    };
  }, [i, o]);
  async function rt() {
    const j = await Us(i, o),
      at = await am(i, o, z.current, j.requests, j.blocked);
    lt(Jd(z.current, j.requests, j.blocked, at));
  }
  async function it(j, at, bt) {
    (U(j), E(null));
    try {
      (await Ag(
        i,
        o,
        j,
        bt ? { behavior: at, updatedInput: bt } : { behavior: at },
      ),
        await rt());
    } catch (Y) {
      Y instanceof ae && Y.code === "EXPIRED"
        ? lt(
            z.current.map((dt) =>
              dt.requestId === j ? Ng(dt, Y.message) : dt,
            ),
          )
        : Y instanceof ae &&
            (Y.code === "DENIED_BY_RULE" ||
              Y.code === "INCOMPLETE_UPDATED_INPUT")
          ? lt(
              z.current.map((dt) =>
                dt.requestId === j ? Mg(dt, Y.message) : dt,
              ),
            )
          : E(Y instanceof ae ? Y.message : "这次决定没有送出");
    } finally {
      U(null);
    }
  }
  function nt(j) {
    const at =
        j.toolName === "AskUserQuestion"
          ? Og(j.toolInput, C[j.requestId] ?? {})
          : _g(j.toolInput),
      bt = zg(j.toolName, j.toolInput, at);
    if (bt) {
      lt(
        z.current.map((Y) =>
          Y.requestId === j.requestId ? { ...Y, notice: bt } : Y,
        ),
      );
      return;
    }
    it(j.requestId, "allow", at);
  }
  const gt = g === null ? null : qg(g, r);
  const [dismissed, setDismissed] = et.useState(!1);
  et.useEffect(() => {
    setDismissed(!1);
  }, [r, f]);
  const showSheet = !!(f && r && !dismissed && gt && gt.length > 0);
  if (!showSheet) return null;
  return O.jsx("div", {
    className: "cmf-approval-overlay",
    "data-testid": "approval-modal",
    children: O.jsxs("div", {
      className: "cmf-approval-sheet",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": sheetLabel || "审批",
      children: [
        O.jsxs("div", {
          className: "cmf-approval-sheet-head",
          children: [
            O.jsxs("div", {
              className: "cmf-approval-sheet-titleblock",
              children: [
                O.jsx("p", {
                  className: "cmf-approval-sheet-title",
                  children: sheetLabel || "审批",
                }),
                sheetDetail
                  ? O.jsx("p", {
                      className: "cmf-approval-sheet-detail",
                      children: sheetDetail,
                    })
                  : null,
              ],
            }),
            O.jsx("button", {
              type: "button",
              className: "cmf-approval-close",
              "data-testid": "approval-close",
              onClick: () => setDismissed(!0),
              children: "关闭",
            }),
          ],
        }),
        w
          ? O.jsx("p", {
              role: "alert",
              className:
                "mt-3 rounded-xl bg-[#f8ebe7] px-3 py-2 text-sm text-[#8d342c]",
              children: w,
            })
          : null,
        O.jsx("section", {
          className: "cmf-approval-sheet-body",
          "data-testid": "approval-list",
          "data-session": r ?? "",
          children: O.jsx("ul", {
            className: "cmf-approval-item-list",
            children: gt.map((j) =>
              O.jsxs(
                "li",
                {
                  "data-testid": "approval-item",
                  "data-status": j.status,
                  "data-tool": j.toolName,
                  className: "cmf-approval-item",
                  children: [
                    O.jsxs("div", {
                      className: "cmf-approval-prompt",
                      children: [
                        O.jsxs("div", {
                          className: "cmf-approval-prompt-meta",
                          children: [
                            O.jsx("p", {
                              className: "text-[15px] font-medium",
                              "data-testid": "approval-tool",
                              children: j.toolName,
                            }),
                            j.status === "expired"
                              ? O.jsx("p", {
                                  className:
                                    "shrink-0 rounded-full bg-[#f8ebe7] px-2 py-1 text-xs font-medium text-[#8d342c]",
                                  "data-testid": "approval-status",
                                  children: "已过期",
                                })
                              : null,
                            j.status === "denied"
                              ? O.jsx("p", {
                                  className:
                                    "shrink-0 rounded-full bg-[#f8ebe7] px-2 py-1 text-xs font-medium text-[#8d342c]",
                                  "data-testid": "approval-status",
                                  children: "未批准",
                                })
                              : null,
                          ],
                        }),
                        O.jsx("p", {
                          className:
                            "mt-1 break-all font-mono text-[12px] leading-5",
                          "data-testid": "approval-request-id",
                          children: j.requestId,
                        }),
                        O.jsx("div", {
                          className: "cmf-summary-slot",
                          "data-testid": "summary-area-host",
                          "data-request-id": j.requestId,
                          ref: window.CmfSummary && window.CmfSummary.areaRef(j.requestId),
                        }),
                        O.jsxs("div", {
                          className: "cmf-approval-scroll",
                          "data-approval-scroll": "true",
                          children: [
                            j.toolName === "AskUserQuestion"
                              ? O.jsx(Pv, {
                                  requestId: j.requestId,
                                  toolInput: j.toolInput,
                                  interactive: j.status === "pending",
                                  answers: C[j.requestId] ?? {},
                                  onChange: (at) =>
                                    V((bt) => ({
                                      ...bt,
                                      [j.requestId]: at,
                                    })),
                                })
                              : j.toolName === "ExitPlanMode"
                                ? O.jsx(eb, { toolInput: j.toolInput })
                                : O.jsx(tb, {
                                    toolName: j.toolName,
                                    toolInput: j.toolInput,
                                  }),
                            j.notice
                              ? O.jsx("p", {
                                  role: "alert",
                                  "data-testid": "approval-notice",
                                  className:
                                    "mt-2 text-sm leading-6 text-[#8d342c]",
                                  children: j.notice,
                                })
                              : null,
                          ],
                        }),
                      ],
                    }),
                    O.jsxs("div", {
                      className: "cmf-approval-actions",
                      children: [
                        j.status === "pending" && im(j.toolName)
                          ? O.jsx(nl, {
                              type: "button",
                              "data-testid": "approval-allow",
                              disabled: y === j.requestId,
                              onClick: () => nt(j),
                              children:
                                j.toolName === "ExitPlanMode"
                                  ? "同意计划"
                                  : "提交回答",
                            })
                          : O.jsx(nl, {
                              type: "button",
                              "data-testid": "approval-allow",
                              disabled: y === j.requestId,
                              onClick: () => void it(j.requestId, "allow"),
                              children: "同意",
                            }),
                        O.jsx(nl, {
                          type: "button",
                          variant: "outline",
                          "data-testid": "approval-deny",
                          disabled:
                            y === j.requestId || j.status === "denied",
                          onClick: () => void it(j.requestId, "deny"),
                          children: "拒绝",
                        }),
                      ],
                    }),
                  ],
                },
                j.requestId,
              ),
            ),
          }),
        }),
      ],
    }),
  });
}
function Pv({
  requestId: i,
  toolInput: o,
  interactive: r,
  answers: f,
  onChange: g,
}) {
  const T = Array.isArray(o.questions) ? o.questions : [];
  return T.length === 0
    ? O.jsx("p", {
        className: "mt-2 text-sm leading-6 text-[#8d342c]",
        children: Ye.incompleteUpdatedInput,
      })
    : O.jsx("div", {
        className:
          "mt-3 grid h-[min(60vh,28rem)] gap-3 overflow-x-hidden overflow-y-auto overscroll-contain",
        "data-testid": "approval-input",
        children: T.map((z, w) => {
          const E = typeof z.question == "string" ? z.question : "",
            y = z.multiSelect === !0,
            U = Array.isArray(z.options) ? z.options : [];
          return O.jsxs(
            "fieldset",
            {
              className: "grid gap-2",
              children: [
                O.jsxs("legend", {
                  className:
                    "whitespace-pre-wrap text-sm font-medium leading-6",
                  children: [
                    typeof z.header == "string" && z.header
                      ? `${z.header}：`
                      : "",
                    E || "问题",
                  ],
                }),
                U.length > 0
                  ? U.map((C) => {
                      var rt;
                      const V = typeof C.label == "string" ? C.label : "";
                      if (!V) return null;
                      const lt = y
                        ? (rt = f[E]) == null
                          ? void 0
                          : rt.split(", ").filter(Boolean).includes(V)
                        : f[E] === V;
                      return O.jsxs(
                        "label",
                        {
                          className: "flex items-start gap-2 text-sm leading-5",
                          children: [
                            O.jsx("input", {
                              type: y ? "checkbox" : "radio",
                              name: `${i}-${w}`,
                              className: "mt-1",
                              disabled: !r,
                              checked: lt,
                              onChange: () => {
                                r && g({ ...f, [E]: y ? lb(f[E], V) : V });
                              },
                            }),
                            O.jsxs("span", {
                              className: "whitespace-pre-wrap",
                              children: [
                                V,
                                typeof C.description == "string" &&
                                C.description
                                  ? O.jsx("span", {
                                      className:
                                        "block whitespace-pre-wrap text-xs text-muted-foreground",
                                      children: C.description,
                                    })
                                  : null,
                              ],
                            }),
                          ],
                        },
                        V,
                      );
                    })
                  : O.jsx("input", {
                      className:
                        "h-10 rounded-xl border border-border px-3 text-sm",
                      disabled: !r,
                      value: f[E] ?? "",
                      onChange: (C) => g({ ...f, [E]: C.target.value }),
                    }),
              ],
            },
            `${i}-${w}`,
          );
        }),
      });
}
function tb({ toolName: i, toolInput: o }) {
  return O.jsx("pre", {
    "data-testid": "approval-input",
    className:
      "mt-2 h-[min(60vh,28rem)] overflow-x-auto overflow-y-auto overscroll-contain whitespace-pre-wrap break-words rounded-xl bg-secondary px-3 py-2 font-mono text-[13px] leading-6",
    children: JSON.stringify(o, null, 2),
  });
}
function eb({ toolInput: i }) {
  const o = typeof i.plan == "string" ? i.plan : "",
    r = typeof i.planFilePath == "string" ? i.planFilePath : "";
  return O.jsxs("div", {
    className: "mt-3",
    "data-testid": "approval-plan",
    children: [
      r
        ? O.jsx("p", {
            className:
              "break-all font-mono text-[12px] leading-5 text-muted-foreground",
            children: r,
          })
        : null,
      o
        ? O.jsx("pre", {
            "data-testid": "approval-input",
            className:
              "mt-2 h-[min(60vh,28rem)] overflow-x-auto overflow-y-auto overscroll-contain whitespace-pre-wrap break-words rounded-xl bg-secondary px-3 py-2 font-mono text-[13px] leading-6",
            children: o,
          })
        : O.jsx("p", {
            className: "mt-2 text-sm leading-6 text-[#8d342c]",
            children: Ye.incompleteUpdatedInput,
          }),
    ],
  });
}
function lb(i, o) {
  const r = new Set((i ?? "").split(", ").filter(Boolean));
  return (r.has(o) ? r.delete(o) : r.add(o), [...r].join(", "));
}
async function am(i, o, r, f, g) {
  const T = new Set([...f, ...g].map((E) => E.requestId)),
    z = r.filter((E) => E.status === "pending" && !T.has(E.requestId)),
    w = [];
  for (const E of z)
    try {
      const y = await xg(i, o, E.requestId);
      w.push({ requestId: E.requestId, status: y.status });
    } catch {
      w.push({ requestId: E.requestId, status: "pending" });
    }
  return w;
}
function ab({ serverUrl: i, token: o }) {
  window.CmfSummary && window.CmfSummary.setContext({ serverUrl: i, token: o, desktop: true });
  const [r, f] = et.useState([]),
    [g, T] = et.useState([]),
    [z, w] = et.useState(!1),
    [E, y] = et.useState(!1),
    [U, C] = et.useState(null),
    [V, lt] = et.useState(null),
    [rt, it] = et.useState([]),
    [nt, gt] = et.useState([]),
    [j, at] = et.useState(null),
    [assocMode, setAssocMode] = et.useState("manual"),
    [scanSecs, setScanSecs] = et.useState(5),
    [scanDraft, setScanDraft] = et.useState(5),
    [autoStatus, setAutoStatus] = et.useState(null),
    [scanProgress, setScanProgress] = et.useState(0),
    [liveStatus, setLiveStatus] = et.useState({
      liveHwnds: [],
      livePids: [],
      ok: false,
    });
  const yt = et.useRef(0);
  const settingsTouched = et.useRef(!1);
  const runAutoAssociateRef = et.useRef(null);
  et.useEffect(() => {
    let Z = !1;
    const ct = window.desktop;
    ct &&
      ct.getSettings &&
      ct.getSettings().then(($) => {
        if (Z || !$ || settingsTouched.current) return;
        setAssocMode($.associationMode === "auto" ? "auto" : "manual");
        const Ut = Number($.scanIntervalSeconds);
        if (Number.isFinite(Ut)) {
          const loadedSecs = Math.min(600, Math.max(1, Math.round(Ut)));
          setScanSecs(loadedSecs);
          setScanDraft(loadedSecs);
        }
      });
    return () => {
      Z = !0;
    };
  }, []);
  async function bt() {
    const ht = ++yt.current;
    const [Z, ct] = await Promise.all([_s(i, o), Us(i, o)]);
    return (
      ht === yt.current &&
        (lt(Z.windows),
        it(jg(ct.requests)),
        gt(Cg(Z.windows, [...ct.requests, ...ct.blocked]))),
      Z.windows
    );
  }
  et.useEffect(() => {
    let Z = !1;
    const ct = async () => {
      try {
        await bt();
      } catch (Ut) {
        Z || C(Ut instanceof ae ? Ut.message : "暂时读不到已关联的会话");
      }
    };
    ct();
    const $ = setInterval(() => void ct(), 3e3);
    return () => {
      ((Z = !0), clearInterval($), yt.current++);
    };
  }, [i, o]);
  et.useEffect(() => {
    let stopped = !1;
    const pull = async () => {
      try {
        const api = window.desktop;
        if (!api || !api.getLiveWindowStatus) return;
        const next = await api.getLiveWindowStatus();
        if (!stopped && next) setLiveStatus(next);
      } catch {}
    };
    const onVis = () => {
      if (document.visibilityState === "visible") void pull();
    };
    pull();
    const timer = setInterval(() => void pull(), 5e3);
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("focus", onVis);
    return () => {
      stopped = !0;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("focus", onVis);
    };
  }, [i, o]);
  async function Y() {
    var Z;
    (w(!0), C(null));
    try {
      const ct = (await ((Z = window.desktop) == null
          ? void 0
          : Z.discoverConsoles())) ?? { consoles: [], livePids: [] },
        $ = ct.consoles ?? [];
      let Ut = V ?? (await _s(i, o)).windows;
      const W = Ug(Ut, ct.livePids ?? [], ct.liveHwnds ?? []);
      for (const D of W) await Ns(i, o, D);
      W.length && (Ut = (await _s(i, o)).windows);
      const mt = [];
      let A = 0;
      for (const D of $) {
        const Q = Ut.filter((d) => wg(D, d));
        if (!Q.length) {
          mt.push(D);
          continue;
        }
        const vt = [...Q].sort(Wd).at(-1);
        if (vt) {
          for (const d of Q) d.id !== vt.id && (await Ns(i, o, d.id));
          (await Tg(i, o, vt.id, {
            shell: D.shell,
            pid: D.pid,
            startedAt: D.startedAt,
            label: Ms(D),
            claudePid: D.claudePid,
            commandHint: D.commandHint,
            hostKind: D.hostKind,
            hostPid: D.hostPid,
            hostHwnd: D.hostHwnd,
          }),
            (A += 1));
        }
      }
      (f(mt),
        T([]),
        (A || W.length) && (await bt()),
        $.length || C("没有发现 PowerShell 或 cmd 里的 Claude Code。"));
    } catch (ct) {
      C(ct instanceof Error ? ct.message : "发现失败");
    } finally {
      w(!1);
    }
  }
  async function dt() {
    var ct;
    const Z = r.filter(($) => g.includes(`${$.hostKind}:${$.hostPid}:${$.hostHwnd ?? ""}`));
    if (Z.length) {
      (y(!0), C(null));
      try {
        (ct = window.desktop) != null &&
          ct.installPermissionHook &&
          (await window.desktop.installPermissionHook());
        for (const $ of Z)
          await Eg(i, o, {
            shell: $.shell,
            pid: $.pid,
            startedAt: $.startedAt,
            label: Ms($),
            claudePid: $.claudePid,
            commandHint: $.commandHint,
            hostKind: $.hostKind,
            hostPid: $.hostPid,
            hostHwnd: $.hostHwnd,
            source: "manual",
          });
        T([]);
        const Ut = (await bt()) ?? [];
        f(($) => $.filter((D) => !Ut.some((d) => wg(D, d))));
      } catch ($) {
        C($ instanceof ae ? $.message : "关联失败");
      } finally {
        y(!1);
      }
    }
  }
  async function runAutoAssociate() {
    var Z;
    try {
      const ct = (await ((Z = window.desktop) == null
          ? void 0
          : Z.discoverConsoles())) ?? { consoles: [] },
        $ = ct.consoles ?? [];
      let Ut = (await _s(i, o)).windows;
      const mt = $.filter((D) => !Ut.some((d) => wg(D, d)));
      if (!mt.length) {
        await bt();
        setAutoStatus((prevStatus) => {
          const msg = "已扫描，没有发现新的可关联窗口。";
          return prevStatus === msg ? prevStatus : msg;
        });
        return;
      }
      try {
        (Z = window.desktop) != null &&
          Z.installPermissionHook &&
          (await window.desktop.installPermissionHook());
      } catch {}
      let suppressedCount = 0,
        associatedCount = 0;
      for (const D of mt)
        try {
          await Eg(i, o, {
            shell: D.shell,
            pid: D.pid,
            startedAt: D.startedAt,
            label: Ms(D),
            claudePid: D.claudePid,
            commandHint: D.commandHint,
            hostKind: D.hostKind,
            hostPid: D.hostPid,
            hostHwnd: D.hostHwnd,
            source: "auto",
          });
          associatedCount += 1;
        } catch (Q) {
          if (Q instanceof ae && Q.code === "ASSOCIATION_SUPPRESSED") {
            suppressedCount += 1;
            continue;
          }
          if (Q instanceof ae && (Q.code === "NETWORK" || Q.status === 0))
            return;
          throw Q;
        }
      const A = (await bt()) ?? [];
      f((D) => D.filter((Q) => !A.some((d) => wg(Q, d))));
      if (associatedCount)
        setAutoStatus(null);
      else if (suppressedCount) {
        setAutoStatus((prevStatus) => {
          const msg =
            "有窗口已取消关联，自动模式不会加回。可切到手动后再次关联。";
          return prevStatus === msg ? prevStatus : msg;
        });
      } else {
        setAutoStatus((prevStatus) => {
          const msg = "已扫描，没有发现新的可关联窗口。";
          return prevStatus === msg ? prevStatus : msg;
        });
      }
    } catch (autoErr) {
      if (
        autoErr instanceof ae &&
        (autoErr.code === "NETWORK" || autoErr.status === 0)
      )
        return;
      const msg =
        autoErr instanceof Error ? autoErr.message : "自动关联失败";
      C((prevErr) => (prevErr === msg ? prevErr : msg));
    }
  }
  runAutoAssociateRef.current = runAutoAssociate;
  et.useEffect(() => {
    if (assocMode !== "auto") {
      setScanProgress(0);
      return;
    }
    const committedSecs = Math.min(600, Math.max(1, Number(scanSecs) || 5));
    let stopped = !1,
      cycleStart = Date.now(),
      holdingFull = !1,
      holdUntil = 0,
      scanStartedThisHold = !1;
    setScanProgress(0);
    const tick = () => {
      if (stopped) return;
      const now = Date.now();
      if (holdingFull) {
        setScanProgress(1);
        if (!scanStartedThisHold) {
          scanStartedThisHold = !0;
          const run = runAutoAssociateRef.current;
          run && void run();
        }
        if (now >= holdUntil) {
          holdingFull = !1;
          scanStartedThisHold = !1;
          cycleStart = Date.now();
          setScanProgress(0);
        }
        return;
      }
      const ratio = Math.min(1, (now - cycleStart) / 1000 / committedSecs);
      if (ratio >= 1) {
        setScanProgress(1);
        holdingFull = !0;
        holdUntil = now + 100;
        if (!scanStartedThisHold) {
          scanStartedThisHold = !0;
          const run = runAutoAssociateRef.current;
          run && void run();
        }
        return;
      }
      setScanProgress(ratio);
    };
    tick();
    const $ = setInterval(tick, 100);
    return () => {
      ((stopped = !0), clearInterval($), setScanProgress(0));
    };
  }, [assocMode, scanSecs, i, o]);
  async function saveAssocMode(Z) {
    const ct = Z === "auto" ? "auto" : "manual";
    settingsTouched.current = !0;
    setAssocMode(ct);
    ct !== "auto" && setAutoStatus(null);
    try {
      const $ = window.desktop;
      $ && $.setSettings && (await $.setSettings({ associationMode: ct }));
    } catch {}
  }
  async function saveScanSecs(Z) {
    const ct = Math.min(600, Math.max(1, Math.round(Number(Z) || 5)));
    settingsTouched.current = !0;
    setScanSecs(ct);
    setScanDraft(ct);
    try {
      const $ = window.desktop;
      $ && $.setSettings && (await $.setSettings({ scanIntervalSeconds: ct }));
    } catch {}
  }
  async function Et(Z, ct) {
    if (
      window.confirm(
        `确定删除「${ct}」？这只取消关联，不会批准或拒绝正在等待的审批。`,
      )
    )
      try {
        (await Ns(i, o, Z),
          j === Z && at(null),
          lt(($) => ($ ?? []).filter((Ut) => Ut.id !== Z)));
      } catch ($) {
        C($ instanceof ae ? $.message : "没有删除这个已关联会话");
      }
  }
  const q = [
      [...(V ?? [])]
        .sort(Wd)
        .map((Z) => ({
          key: Z.id,
          windowId: Z.id,
          label: Z.label,
          sessionId: Z.sessionId,
          hostHwnd: Z.hostHwnd,
          hostPid: Z.hostPid,
          pid: Z.pid,
          detail: `${Z.shell === "cmd" ? "命令提示符" : "PowerShell"} · 进程 ${Z.pid}`,
          windowStatus: resolveWindowStatus(
            {
              windowId: Z.id,
              hostHwnd: Z.hostHwnd,
              hostPid: Z.hostPid,
              pid: Z.pid,
            },
            liveStatus,
          ),
        })),
      ...nt.map((Z) => ({
        key: `session:${Z.sessionId}`,
        windowId: null,
        label: Z.label,
        sessionId: Z.sessionId,
        hostHwnd: null,
        hostPid: null,
        pid: null,
        detail: "尚未关联到本机窗口",
        windowStatus: "unknown",
      })),
    ].flat(),
    xt = q.find((Z) => Z.key === j) ?? null;
  return O.jsxs("div", {
    "data-testid": "workspace",
    className: "cmf-workspace",
    children: [
      O.jsx("div", {
        className: "cmf-summary-slot",
        "data-testid": "summary-main-host",
        ref: window.CmfSummary && window.CmfSummary.controlsRef,
      }),
      O.jsxs("section", {
        "data-testid": "association-mode",
        className: "mb-5",
        children: [
          O.jsx("h2", {
            className: "cmf-section-title",
            children: "会话关联模式",
          }),
          O.jsxs("div", {
            className: "cmf-mode-track",
            "data-testid": "association-mode-track",
            children: [
              O.jsx("button", {
                type: "button",
                className:
                  assocMode === "manual"
                    ? "cmf-mode-opt is-selected"
                    : "cmf-mode-opt",
                onClick: () => void saveAssocMode("manual"),
                children: "手动",
              }),
              O.jsx("button", {
                type: "button",
                className:
                  assocMode === "auto"
                    ? "cmf-mode-opt is-selected"
                    : "cmf-mode-opt",
                onClick: () => void saveAssocMode("auto"),
                children: "自动",
              }),
            ],
          }),
          assocMode === "auto"
            ? O.jsxs(et.Fragment, {
                children: [
                  O.jsx("label", {
                    className: "mt-4 block text-sm font-medium",
                    children: "扫描周期（秒）",
                  }),
                  O.jsxs("div", {
                    className: "mt-1 flex items-center gap-3",
                    children: [
                      O.jsx("input", {
                        type: "number",
                        min: 1,
                        max: 600,
                        step: 1,
                        value: scanDraft,
                        onChange: (Z) => setScanDraft(Z.target.value),
                        className:
                          "w-28 rounded-xl border border-border bg-card px-3 py-2 text-sm",
                        "data-testid": "scan-interval",
                      }),
                      O.jsx(nl, {
                        type: "button",
                        onClick: () => void saveScanSecs(scanDraft),
                        "data-testid": "scan-interval-save",
                        children: "保存",
                      }),
                    ],
                  }),
                  O.jsxs("div", {
                    className: "mt-3 flex items-center gap-3",
                    "data-testid": "scan-progress",
                    children: [
                      O.jsx("span", {
                        className: "text-sm leading-6 text-muted-foreground",
                        children: "扫描进度：",
                      }),
                      O.jsx("div", {
                        className: "flex items-center",
                        style: { gap: "3px" },
                        children: Array.from({ length: 10 }, (cell, idx) =>
                          O.jsx(
                            "span",
                            {
                              style: {
                                width: "14px",
                                height: "14px",
                                borderRadius: "3px",
                                background:
                                  idx < Math.floor(Math.min(1, scanProgress) * 10)
                                    ? "#7EC8E8"
                                    : "#ffffff",
                                border:
                                  idx < Math.floor(Math.min(1, scanProgress) * 10)
                                    ? "1px solid #7EC8E8"
                                    : "1px solid #D0D0D0",
                                boxShadow:
                                  idx < Math.floor(Math.min(1, scanProgress) * 10)
                                    ? "0 0 6px rgba(126, 200, 232, 0.85)"
                                    : "none",
                              },
                            },
                            String(idx),
                          ),
                        ),
                      }),
                      O.jsx("span", {
                        className:
                          "text-sm leading-6 text-muted-foreground tabular-nums",
                        children:
                          (Math.min(1, scanProgress) * 100).toFixed(2) + "%",
                      }),
                    ],
                  }),
                  autoStatus
                    ? O.jsx("p", {
                        className:
                          "mt-3 text-sm leading-6 text-muted-foreground",
                        role: "status",
                        children: autoStatus,
                      })
                    : null,
                ],
              })
            : null,
        ],
      }),
      assocMode === "manual"
        ? O.jsxs("section", {
        children: [
          O.jsx("h2", {
            className: "cmf-section-title",
            children: "发现本机会话",
          }),
          O.jsxs("div", {
            className: "cmf-discover-row",
            children: [
              O.jsx(nl, {
                type: "button",
                onClick: () => void Y(),
                disabled: z,
                children: z ? "正在发现…" : "发现",
              }),
              O.jsx(nl, {
                type: "button",
                variant: "outline",
                onClick: () => void dt(),
                disabled: E || g.length === 0,
                children: E ? "正在关联…" : "关联所选",
              }),
            ],
          }),
          r.length > 0
            ? O.jsx("ul", {
                className: "mt-4 grid gap-2",
                children: r.map((Z) => {
                  const ct = Ms(Z);
                  return O.jsxs(
                    "li",
                    {
                      className:
                        "flex items-start gap-3 rounded-2xl border border-border bg-card px-4 py-3",
                      children: [
                        O.jsx("input", {
                          type: "checkbox",
                          className: "mt-1",
                          checked: g.includes(`${Z.hostKind}:${Z.hostPid}:${Z.hostHwnd ?? ""}`),
                          onChange: () => {
                            const $ = `${Z.hostKind}:${Z.hostPid}:${Z.hostHwnd ?? ""}`;
                            T((Ut) =>
                              Ut.includes($)
                                ? Ut.filter((W) => W !== $)
                                : [...Ut, $],
                            );
                          },
                        }),
                        O.jsxs("span", {
                          children: [
                            O.jsx("span", {
                              className:
                                "block whitespace-pre-wrap text-[15px] font-medium",
                              children: ct,
                            }),
                            O.jsxs("span", {
                              className:
                                "mt-1 block text-sm text-muted-foreground",
                              children: [
                                Z.shell === "cmd" ? "命令提示符" : "PowerShell",
                                " · 进程 ",
                                Z.pid,
                              ],
                            }),
                          ],
                        }),
                      ],
                    },
                    `${Z.hostKind}-${Z.hostPid}-${Z.hostHwnd ?? ""}`,
                  );
                }),
              })
            : null,
        ],
      })
        : null,
      O.jsxs("section", {
        className: "mt-8",
        "data-testid": "window-list",
        children: [
          O.jsx("h2", {
            className: "cmf-section-title",
            children: "已关联的会话",
          }),
          U
            ? O.jsx("p", {
                role: "alert",
                className:
                  "mt-3 rounded-xl bg-[#f8ebe7] px-3 py-2 text-sm text-[#8d342c]",
                children: U,
              })
            : null,
          V === null
            ? O.jsx("p", {
                className: "mt-3 text-sm text-muted-foreground",
                children: "正在读取已关联的会话…",
              })
            : q.length === 0
              ? O.jsx("p", {
                  className:
                    "mt-3 rounded-2xl border border-dashed border-border px-4 py-5 text-sm leading-6 text-muted-foreground",
                  children: "还没有关联会话。先发现，再关联所选。",
                })
              : O.jsx("ul", {
                  className: "cmf-session-list",
                  children: q.map((Z) => {
                    const ct = j === Z.key,
                      $ = !!(Z.sessionId && rt.includes(Z.sessionId));
                    return O.jsxs(
                      "li",
                      {
                        "data-testid": "window-item",
                        "data-window-status": Z.windowStatus || "unknown",
                        className: "cmf-session-row",
                        children: [
                          O.jsxs("button", {
                            type: "button",
                            className: "cmf-session-main",
                            "aria-expanded": ct,
                            onClick: () => at(ct ? null : Z.key),
                            children: [
                              windowStatusDot(Z.windowStatus || "unknown"),
                              O.jsxs("span", {
                                className: "min-w-0 flex-1",
                                children: [
                                  O.jsx("span", {
                                    className: "cmf-session-label",
                                    "data-testid": "window-label",
                                    children: Z.label,
                                  }),
                                  O.jsx("span", {
                                    className: "cmf-session-detail",
                                    children: Z.detail,
                                  }),
                                ],
                              }),
                              $
                                ? O.jsx("img", {
                                    "data-testid": "session-pending-dot",
                                    className: "cmf-pending-bubble",
                                    src: "./assets/pending-approval-bubble.png",
                                    alt: "有待审批",
                                    "aria-label": "有待审批",
                                  })
                                : null,
                            ],
                          }),
                          Z.windowId
                            ? O.jsx("button", {
                                type: "button",
                                "data-testid": "window-delete",
                                className: "cmf-session-delete",
                                onClick: () => void Et(Z.windowId, Z.label),
                                children: "删除",
                              })
                            : null,
                        ],
                      },
                      Z.key,
                    );
                  }),
                }),
          O.jsx(Iv, {
            serverUrl: i,
            token: o,
            opened: !!xt,
            sessionId: (xt == null ? void 0 : xt.sessionId) ?? null,
            sessionLabel: (xt == null ? void 0 : xt.label) ?? "",
            sessionDetail: (xt == null ? void 0 : xt.detail) ?? "",
          }),
        ],
      }),
    ],
  });
}
async function nb() {
  if (window.desktop) {
    const i = await window.desktop.getSession();
    return { token: i.token ?? null, serverUrl: i.serverUrl || ws };
  }
  return {
    token: localStorage.getItem("cmf.desktop.token"),
    serverUrl: localStorage.getItem("cmf.desktop.serverUrl") || ws,
  };
}
async function Ds(i, o) {
  if (window.desktop) {
    i
      ? await window.desktop.setSession({ token: i, serverUrl: o })
      : (await window.desktop.clearToken(),
        await window.desktop.setSession({ serverUrl: o }));
    return;
  }
  (localStorage.setItem("cmf.desktop.serverUrl", o),
    i
      ? localStorage.setItem("cmf.desktop.token", i)
      : localStorage.removeItem("cmf.desktop.token"));
}
function ub() {
  const [i] = et.useState(() => typeof window < "u" && !!window.desktop),
    [o, r] = et.useState(!0),
    [f, g] = et.useState(null),
    [T, z] = et.useState(null),
    [w, E] = et.useState(ws),
    [y, U] = et.useState("login"),
    [C, V] = et.useState(""),
    [lt, rt] = et.useState(""),
    [it, nt] = et.useState(""),
    [gt, j] = et.useState(""),
    [at, bt] = et.useState(!1),
    [Y, dt] = et.useState(!1),
    [Et, q] = et.useState(null),
    [xt, Z] = et.useState(!1);
  et.useEffect(() => {
    let W = !1;
    return (
      (async () => {
        const mt = await nb();
        if (!W) {
          if ((E(mt.serverUrl), !mt.token)) {
            r(!1);
            return;
          }
          try {
            const A = await Kd(mt.serverUrl, mt.token);
            if (W) return;
            (z(mt.token), g(A.user));
          } catch (A) {
            if (W) return;
            A instanceof ae && A.status === 401
              ? (await Ds(null, mt.serverUrl), q(Vt.unauthenticated))
              : (z(mt.token),
                Z(!0),
                q(A instanceof ae ? A.message : Vt.network));
          } finally {
            W || r(!1);
          }
        }
      })(),
      () => {
        W = !0;
      }
    );
  }, []);
  async function ct() {
    (await Ds(null, w), z(null), g(null), Z(!1), q(null), nt(""), j(""));
  }
  async function $() {
    if (T) {
      (dt(!0), q(null));
      try {
        const W = await Kd(w, T);
        (g(W.user), Z(!1));
      } catch (W) {
        W instanceof ae && W.status === 401
          ? (await ct(), q(Vt.unauthenticated))
          : q(W instanceof ae ? W.message : Vt.network);
      } finally {
        dt(!1);
      }
    }
  }
  async function Ut(W) {
    if ((W.preventDefault(), q(null), !um(w))) {
      q(Vt.serverUrl);
      return;
    }
    const mt = gg(C);
    if (mt) {
      q(mt);
      return;
    }
    const A = bg(it);
    if (A) {
      q(A);
      return;
    }
    if (y === "register") {
      const Q = vg(lt);
      if (Q) {
        q(Q);
        return;
      }
      if (it !== gt) {
        q(Vt.passwordMismatch);
        return;
      }
    }
    const D = Cs(w);
    dt(!0);
    try {
      const Q =
        y === "register"
          ? await pg(D, { username: C.trim(), displayName: lt, password: it })
          : await Sg(D, { username: C.trim(), password: it });
      (await Ds(Q.token, D), E(D), z(Q.token), g(Q.user), Z(!1));
    } catch (Q) {
      q(Q instanceof ae ? Q.message : Vt.requestFailed);
    } finally {
      dt(!1);
    }
  }
  return O.jsxs("div", {
    className: "flex h-full flex-col bg-background text-foreground",
    children: [
      O.jsxs("header", {
        className:
          "titlebar cmf-titlebar flex shrink-0 items-center justify-between",
        children: [
          O.jsx("span", {
            className: "cmf-titlebar-title",
            children: "ClaudeMessageForwarde",
          }),
          i
            ? O.jsxs("div", {
                className: "no-drag cmf-titlebar-controls",
                children: [
                  O.jsx("button", {
                    type: "button",
                    "aria-label": "最小化",
                    className: "cmf-caption-btn",
                    onClick: () => {
                      var W;
                      return void ((W = window.desktop) == null
                        ? void 0
                        : W.minimize());
                    },
                    children: O.jsx("span", { className: "cmf-caption-icon cmf-caption-icon-min" }),
                  }),
                  O.jsx("button", {
                    type: "button",
                    "aria-label": "最大化",
                    className: "cmf-caption-btn",
                    onClick: () => {
                      var W;
                      return void ((W = window.desktop) == null
                        ? void 0
                        : W.maximize());
                    },
                    children: O.jsx("span", { className: "cmf-caption-icon cmf-caption-icon-max" }),
                  }),
                  O.jsx("button", {
                    type: "button",
                    "aria-label": "关闭",
                    className: "cmf-caption-btn cmf-caption-btn-close",
                    onClick: () => {
                      var W;
                      return void ((W = window.desktop) == null
                        ? void 0
                        : W.close());
                    },
                    children: O.jsx("span", { className: "cmf-caption-icon cmf-caption-icon-close" }),
                  }),
                ],
              })
            : null,
        ],
      }),
      O.jsxs("div", {
        className: "flex min-h-0 flex-1 flex-col",
        children: [
          O.jsx("section", {
            className: "cmf-body min-w-0 flex-1 overflow-auto",
            children: o
              ? O.jsx("p", {
                  className: "text-sm text-muted-foreground",
                  role: "status",
                  children: "正在打开账号…",
                })
              : xt && !f
                ? O.jsxs("div", {
                    role: "alert",
                    className: "max-w-md",
                    children: [
                      O.jsx("h2", {
                        className: "text-3xl font-semibold",
                        children: "暂时连不上服务器",
                      }),
                      O.jsx("p", {
                        className:
                          "mt-3 text-sm leading-6 text-muted-foreground",
                        children: Et,
                      }),
                      O.jsxs("div", {
                        className: "mt-6 flex gap-3",
                        children: [
                          O.jsx(nl, {
                            type: "button",
                            onClick: () => void $(),
                            disabled: Y,
                            children: Y ? "正在重试…" : "重试",
                          }),
                          O.jsx(nl, {
                            type: "button",
                            variant: "outline",
                            onClick: () => void ct(),
                            children: "清除本机登录",
                          }),
                        ],
                      }),
                    ],
                  })
                : f && T
                  ? O.jsxs("div", {
                      "data-testid": "signed-in",
                      children: [
                        O.jsxs("div", {
                          className: "cmf-account",
                          children: [
                            O.jsx("p", {
                              className: "cmf-account-name",
                              "data-testid": "account-name",
                              children: f.displayName,
                            }),
                            O.jsx(nl, {
                              type: "button",
                              variant: "outline",
                              size: "sm",
                              onClick: () => void ct(),
                              children: "退出登录",
                            }),
                          ],
                        }),
                        O.jsx(ab, { serverUrl: w, token: T }),
                      ],
                    })
                  : O.jsxs("div", {
                      className: "max-w-md",
                      children: [
                        O.jsx("h2", {
                          className:
                            "text-[32px] font-semibold leading-tight tracking-tight",
                          children:
                            y === "login" ? "登录同一个账号" : "注册一个账号",
                        }),
                        O.jsx("p", {
                          className:
                            "mt-2 text-sm leading-6 text-muted-foreground",
                          children:
                            "手机网页和这台电脑共用这一套用户名和密码。",
                        }),
                        O.jsxs("div", {
                          className:
                            "mt-6 grid grid-cols-2 gap-1 rounded-xl bg-secondary p-1",
                          children: [
                            O.jsx("button", {
                              type: "button",
                              "data-testid": "switch-login",
                              "aria-pressed": y === "login",
                              className:
                                y === "login"
                                  ? "h-10 rounded-lg bg-card text-sm font-medium shadow-sm"
                                  : "h-10 rounded-lg text-sm font-medium text-muted-foreground",
                              onClick: () => {
                                (U("login"), q(null));
                              },
                              children: "登录",
                            }),
                            O.jsx("button", {
                              type: "button",
                              "data-testid": "switch-register",
                              "aria-pressed": y === "register",
                              className:
                                y === "register"
                                  ? "h-10 rounded-lg bg-card text-sm font-medium shadow-sm"
                                  : "h-10 rounded-lg text-sm font-medium text-muted-foreground",
                              onClick: () => {
                                (U("register"), q(null));
                              },
                              children: "注册",
                            }),
                          ],
                        }),
                        O.jsxs("form", {
                          className: "mt-5 grid gap-4",
                          onSubmit: (W) => void Ut(W),
                          noValidate: !0,
                          children: [
                            O.jsxs("div", {
                              className: "grid gap-2",
                              children: [
                                O.jsx(Xn, {
                                  htmlFor: "username",
                                  children: "用户名",
                                }),
                                O.jsx(Qn, {
                                  id: "username",
                                  "data-testid": "username",
                                  autoComplete: "username",
                                  value: C,
                                  onChange: (W) => V(W.target.value),
                                  placeholder: "例如 linxiao",
                                }),
                              ],
                            }),
                            y === "register"
                              ? O.jsxs("div", {
                                  className: "grid gap-2",
                                  children: [
                                    O.jsx(Xn, {
                                      htmlFor: "display-name",
                                      children: "显示名称",
                                    }),
                                    O.jsx(Qn, {
                                      id: "display-name",
                                      "data-testid": "display-name",
                                      autoComplete: "nickname",
                                      value: lt,
                                      onChange: (W) => rt(W.target.value),
                                      placeholder: "例如 林晓",
                                    }),
                                  ],
                                })
                              : null,
                            O.jsxs("div", {
                              className: "grid gap-2",
                              children: [
                                O.jsxs("div", {
                                  className:
                                    "flex items-center justify-between",
                                  children: [
                                    O.jsx(Xn, {
                                      htmlFor: "password",
                                      children: "密码",
                                    }),
                                    O.jsx("button", {
                                      type: "button",
                                      className:
                                        "text-xs text-muted-foreground",
                                      onClick: () => bt((W) => !W),
                                      children: at ? "隐藏" : "显示",
                                    }),
                                  ],
                                }),
                                O.jsx(Qn, {
                                  id: "password",
                                  "data-testid": "password",
                                  type: at ? "text" : "password",
                                  autoComplete:
                                    y === "register"
                                      ? "new-password"
                                      : "current-password",
                                  value: it,
                                  onChange: (W) => nt(W.target.value),
                                  placeholder: "至少 8 位",
                                }),
                              ],
                            }),
                            y === "register"
                              ? O.jsxs("div", {
                                  className: "grid gap-2",
                                  children: [
                                    O.jsx(Xn, {
                                      htmlFor: "confirm",
                                      children: "再输入一次密码",
                                    }),
                                    O.jsx(Qn, {
                                      id: "confirm",
                                      "data-testid": "confirm-password",
                                      type: at ? "text" : "password",
                                      autoComplete: "new-password",
                                      value: gt,
                                      onChange: (W) => j(W.target.value),
                                    }),
                                  ],
                                })
                              : null,
                            O.jsxs("div", {
                              className: "grid gap-2",
                              children: [
                                O.jsx(Xn, {
                                  htmlFor: "server",
                                  children: "服务器",
                                }),
                                O.jsx(Qn, {
                                  id: "server",
                                  "data-testid": "server-url",
                                  inputMode: "url",
                                  value: w,
                                  onChange: (W) => E(W.target.value),
                                }),
                              ],
                            }),
                            Et
                              ? O.jsx("p", {
                                  role: "alert",
                                  "data-testid": "form-error",
                                  className:
                                    "rounded-xl bg-[#f8ebe7] px-3 py-2 text-sm text-[#8d342c]",
                                  children: Et,
                                })
                              : null,
                            O.jsx(nl, {
                              type: "submit",
                              "data-testid": "submit",
                              disabled: Y,
                              children: Y
                                ? y === "register"
                                  ? "正在注册…"
                                  : "正在登录…"
                                : y === "register"
                                  ? "注册"
                                  : "登录",
                            }),
                          ],
                        }),
                      ],
                    }),
          }),
          f && T
            ? O.jsx("footer", {
                className: "cmf-app-footer",
                "data-testid": "app-footer",
                children: "这个会话现在没有审批。",
              })
            : null,
        ],
      }),
    ],
  });
}
hg.createRoot(document.getElementById("root")).render(
  O.jsx(et.StrictMode, { children: O.jsx(ub, {}) }),
);
