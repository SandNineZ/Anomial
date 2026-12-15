// Recovered factory; IDs 34207, 90418. Original names not inferred.
// Bundle: out/_next/static/chunks/12a4_xgy92vup.js
e => {
  "use strict";

  var t = e.i(88752),
    r = e.i(35356),
    n = e.i(64453),
    i = e.i(30488);
  let a = (0, e.i(6927).default)("arrow-big-up", [["path", {
      d: "M9 19a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-6a1 1 0 0 1 1-1h3.293a.707.707 0 0 0 .5-1.207l-7.086-7.086a1 1 0 0 0-1.414 0l-7.086 7.086a.707.707 0 0 0 .5 1.207H8a1 1 0 0 1 1 1z",
      key: "106j91"
    }]]),
    o = {
      Ctrl: "Ctrl",
      Alt: "Alt",
      Shift: "Shift",
      Meta: "Meta",
      "⇧": "Shift",
      "⌥": "Alt",
      "⌃": "Ctrl"
    };
  function l({
    label: e
  }) {
    if ((0, i.isMac)() || !e) return (0, t.jsx)(t.Fragment, {
      children: e
    });
    let r = [],
      n = e;
    for (; n;) {
      let e = /^(Ctrl|Alt|Shift|Meta|⇧|⌥|⌃)\+?/.exec(n);
      if (!e) break;
      r.push(o[e[1]]), n = n.slice(e[0].length);
    }
    return n && r.push(n), (0, t.jsxs)("span", {
      className: "inline-flex shrink-0 items-center gap-0.5 align-middle",
      children: [(0, t.jsx)("span", {
        className: "sr-only",
        children: r.join(" + ")
      }), r.map((e, r) => (0, t.jsx)("span", {
        "aria-hidden": "true",
        className: `inline-flex h-4 min-w-4 items-center justify-center rounded-[5px] [corner-shape:squircle] border border-current/25 font-sans text-[9px] font-medium leading-none tracking-normal ${"Shift" === e ? "w-4 p-0" : "px-1 [&:not(:has(svg))]:pb-px"}`,
        children: "Shift" === e ? (0, t.jsx)(a, {
          className: "size-3",
          fill: "currentColor",
          strokeWidth: 0
        }) : e
      }, r))]
    });
  }
  e.s(["ShortcutHint", 0, l], 90418);
  var s = e.i(47163),
    modContextPortal = e.i(31284);
  // Selection can trigger the preview to seek and redraw. Let the menu reach
  // its first frame first. Any earlier user action consumes the selection once.
  let pendingSelection=null;
  function prepareSelection(){
    const select=pendingSelection;
    pendingSelection=null;
    select?.();
  }
  let u = (0, n.create)(e => ({
    open: !1,
    x: 0,
    y: 0,
    items: [],
    show: (t, r, n) => e({
      open: !0,
      x: t,
      y: r,
      items: n
    }),
    hide: () => {pendingSelection=null;e({open:false,items:[]});}
  }));
  function c({
    label: e,
    children: n,
    scrollable: i = !0
  }) {
    const ref=(0,r.useRef)(null);
    (0,r.useLayoutEffect)(()=>{
      const node=ref.current;if(!node)return;
      const box=node.getBoundingClientRect();
      if(box.right>window.innerWidth-8&&box.left-box.width-8>0){
        node.style.left='auto';node.style.right='100%';
      }
      node.style.top=-Math.min(Math.max(0,box.bottom-window.innerHeight+8),Math.max(0,box.top-8))+'px';
      node.style.visibility='visible';
    },[]);
    return (0,t.jsx)("div",{
      ref,role:"menu","aria-label":e,
      className:(0,s.cn)("absolute left-full -ml-px z-[101] min-w-40 rounded-md border border-border bg-popover p-1 shadow-lg",i&&"editor-scroll max-h-60 overflow-y-auto"),
      style:{top:0,visibility:'hidden'},
      children: n
    });
  }
  let d = "flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-left text-xs";
  function f({
    icon: e
  }) {
    return e ? (0, t.jsx)("span", {
      className: "flex size-3.5 shrink-0 items-center justify-center [&>svg]:size-3.5",
      "aria-hidden": !0,
      children: e
    }) : null;
  }
  function h({
    items: e,
    hide: n
  }) {
    const [hover,setHover]=(0,r.useState)(null);
    const i=hover?.items===e?hover.index:null;
    const a=next=>setHover(prev=>{
      const index=typeof next==='function'?next(prev?.items===e?prev.index:null):next;
      if (index === null) return null;
      return prev?.items === e && prev.index === index ? prev : {items:e,index};
    });
    const children=(0,r.useMemo)(()=>{
      const submenu=i===null?null:e[i];
      return submenu?.type==="submenu"?(typeof submenu.items==="function"?submenu.items():submenu.items):null;
    },[e,i]);
    return (0, t.jsx)(t.Fragment, {
      children: e.map((e, r) => "header" === e.type ? (0, t.jsx)("div", {
        className: "px-2 py-1 text-[10px] font-medium uppercase tracking-wide text-muted-foreground",
        role: "presentation",
        children: e.label
      }, r) : "separator" === e.type ? (0, t.jsx)("div", {
        className: "mx-1 my-1 h-px bg-border",
        role: "separator"
      }, r) : "submenu" === e.type ? (0, t.jsxs)("div", {
        className: "relative",
        onMouseEnter: () => !e.disabled && a(r),
        onMouseLeave: () => a(e => e === r ? null : e),
        children: [(0, t.jsxs)("button", {
          type: "button",
          role: "menuitem",
          "aria-haspopup": "menu",
          "aria-expanded": i === r,
          disabled: e.disabled,
          onClick: () => !e.disabled && a(r),
          className: (0, s.cn)(d, e.disabled ? "cursor-default text-muted-foreground/40" : i === r ? "bg-accent text-accent-foreground" : "text-foreground hover:bg-accent hover:text-accent-foreground"),
          children: [(0, t.jsx)(f, {
            icon: e.icon
          }), (0, t.jsx)("span", {
            className: "flex-1",
            children: e.label
          }), (0, t.jsx)("span", {
            className: "ml-4 text-muted-foreground",
            "aria-hidden": !0,
            children: "›"
          })]
        }), i === r && (0, t.jsx)(c, {
          label: e.label,
          scrollable: !children.some(e => "submenu" === e.type),
          children: (0, t.jsx)(h, {
            items: children,
            hide: n
          })
        })]
      }, r) : "iconRow" === e.type ? (0, t.jsx)("div", {
        className: "flex items-center justify-between gap-0.5 px-1 py-0.5",
        "aria-label": e.label,
        role: "group",
        children: e.options.map(e => (0, t.jsx)("button", {
          type: "button",
          role: "menuitem",
          title: [e.hint??e.label,e.shortcut].filter(Boolean).join(" · "),
          disabled: e.disabled,
          "aria-label": e.label,
          "aria-pressed": e.active,
          onClick: () => {
            n(), e.onSelect();
          },
          className: (0, s.cn)("flex size-7 items-center justify-center rounded-sm disabled:opacity-35 [&>svg]:size-3.5", e.active ? "bg-primary/20 text-primary" : "text-foreground/80 hover:bg-accent hover:text-accent-foreground"),
          children: e.icon
        }, e.label))
      }, r) : (0, t.jsxs)("button", {
        type: "button",
        role: "menuitem",
        disabled: e.disabled,
        onClick: () => {
          n(), e.onSelect();
        },
        className: (0, s.cn)(d, e.disabled ? "cursor-default text-muted-foreground/40" : "danger" in e && e.danger ? "text-destructive hover:bg-destructive/10" : "text-foreground hover:bg-accent hover:text-accent-foreground"),
        children: [(0, t.jsx)(f, {
          icon: e.icon
        }), (0, t.jsx)("span", {
          className: "flex-1",
          children: e.label
        }), "shortcut" in e && e.shortcut && (0, t.jsx)("span", {
          className: "ml-4 font-mono text-[10px] text-muted-foreground",
          children: (0, t.jsx)(l, {
            label: e.shortcut
          })
        })]
      }, r))
    });
  }
  e.s(["ContextMenuHost", 0, (0,r.memo)(function ModContextMenuHost() {
    const {
        open: open,
        x: x,
        y: y,
        items: items,
        hide: hide
      } = u(),
      ref = (0, r.useRef)(null);
    (0, r.useLayoutEffect)(() => {
      if (!open || !ref.current) return;
      const node = ref.current,
        rect = node.getBoundingClientRect();
      const left = Math.max(8, Math.min(x, window.innerWidth - rect.width - 8));
      const top = Math.max(8, Math.min(y, window.innerHeight - rect.height - 8));
      Object.assign(node.style, {
        left: left + 'px',
        top: top + 'px',
        visibility: 'visible',
        pointerEvents: 'auto'
      });
      if(!pendingSelection)return;
      const select=pendingSelection;
      let timer;
      const frame=requestAnimationFrame(()=>{
        timer=setTimeout(()=>{if(pendingSelection===select)prepareSelection();},0);
      });
      return ()=>{cancelAnimationFrame(frame);clearTimeout(timer);};
    }, [open, x, y, items]);
    (0, r.useEffect)(() => {
      if (!open) return;
      const pointer = event => {
          prepareSelection();
          if (ref.current && !ref.current.contains(event.target)) hide();
        },
        key = event => {
          prepareSelection();
          if (event.key === 'Escape') hide();
        },
        scroll = event => {
          if (!(ref.current && event.target instanceof Node && ref.current.contains(event.target))) hide();
        };
      document.addEventListener('pointerdown', pointer, true);
      document.addEventListener('keydown', key,true);
      window.addEventListener('scroll', scroll, true);
      window.addEventListener('resize', hide);
      return () => {
        document.removeEventListener('pointerdown', pointer, true);
        document.removeEventListener('keydown', key,true);
        window.removeEventListener('scroll', scroll, true);
        window.removeEventListener('resize', hide);
      };
    }, [open, hide]);
    if (!open) return null;
    const scrollable = !items.some(item => item.type === 'submenu');
    return (0, modContextPortal.createPortal)((0, t.jsx)('div', {
      ref: ref,
      role: 'menu',
      'aria-label': 'Context menu',
      'data-context-menu-root': true,
      className: (0, s.cn)('fixed z-[100] min-w-44 rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-lg', scrollable && 'editor-scroll max-h-60 overflow-y-auto'),
      style: {
        left: x,
        top: y,
        width: 'max-content',
        height: 'auto',
        maxWidth: 'calc(100vw - 16px)',
        visibility: 'hidden',
        pointerEvents: 'none',
        transition: 'none',
        animation: 'none'
      },
      onClickCapture: prepareSelection,
      onContextMenu: event => event.preventDefault(),
      children: (0, t.jsx)(h, {
        items: items,
        hide: hide
      })
    }), document.body);
  }), "SubmenuFlyout", 0, c, "modKey", 0, function () {
    return (0, i.isMac)() ? "⌘" : "Ctrl+";
  }, "openContextMenu", 0, function (e, t, select) {
    pendingSelection=select??null;
    e.preventDefault(), e.stopPropagation(), u.getState().show(e.clientX, e.clientY, t);
  }], 34207);
}
