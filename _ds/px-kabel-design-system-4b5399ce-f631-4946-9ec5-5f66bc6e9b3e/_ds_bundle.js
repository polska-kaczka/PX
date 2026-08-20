/* @ds-bundle: {"format":4,"namespace":"PxKabelDesignSystem_4b5399","components":[{"name":"Wordmark","sourcePath":"components/brand/Wordmark.jsx"},{"name":"ConfiguratorChip","sourcePath":"components/commerce/ConfiguratorChip.jsx"},{"name":"ProductShot","sourcePath":"components/commerce/ProductShot.jsx"},{"name":"SearchInput","sourcePath":"components/commerce/SearchInput.jsx"},{"name":"StickyBar","sourcePath":"components/commerce/StickyBar.jsx"},{"name":"StoreCard","sourcePath":"components/commerce/StoreCard.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"ICON_BASE","sourcePath":"components/core/Icon.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"TextLink","sourcePath":"components/core/TextLink.jsx"},{"name":"Footer","sourcePath":"components/navigation/Footer.jsx"},{"name":"GlobalNav","sourcePath":"components/navigation/GlobalNav.jsx"},{"name":"SubNav","sourcePath":"components/navigation/SubNav.jsx"},{"name":"ProductTile","sourcePath":"components/sections/ProductTile.jsx"},{"name":"QuoteCard","sourcePath":"components/sections/QuoteCard.jsx"}],"sourceHashes":{"components/brand/Wordmark.jsx":"8122cdadbec6","components/commerce/ConfiguratorChip.jsx":"0039281c166c","components/commerce/ProductShot.jsx":"f768c0bcafeb","components/commerce/SearchInput.jsx":"2fa1ccb24278","components/commerce/StickyBar.jsx":"57a4d1c2f07e","components/commerce/StoreCard.jsx":"0936a11b2a7c","components/core/Button.jsx":"e5ec5f5ccf5f","components/core/Icon.jsx":"a4ea5f3c8a55","components/core/IconButton.jsx":"bbedbffbdf83","components/core/TextLink.jsx":"ed3d6e44467c","components/navigation/Footer.jsx":"e8e1979feb05","components/navigation/GlobalNav.jsx":"eba740b8579e","components/navigation/SubNav.jsx":"958746c7fa47","components/sections/ProductTile.jsx":"8bad9088823d","components/sections/QuoteCard.jsx":"97bde3e3cef1","ui_kits/marketing-site/HomeScreen.jsx":"3eeffe4c33b2","ui_kits/marketing-site/ProductScreen.jsx":"f39b8bc2cb68","ui_kits/store/CatalogScreen.jsx":"943a06db7373","ui_kits/store/ConfiguratorScreen.jsx":"57bffba9335b"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

  const __ds_ns = (window.PxKabelDesignSystem_4b5399 = window.PxKabelDesignSystem_4b5399 || {});

  const __ds_scope = {};

  (__ds_ns.__errors = __ds_ns.__errors || []);

  // components/brand/Wordmark.jsx
  try {
    (() => {
      function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
      /* No logo file was supplied with the brand material, so the mark IS the name set in type.
         Do not draw a symbol — see readme.md › Brand mark. */
      function Wordmark({
        size = 17,
        onDark,
        style,
        ...rest
      }) {
        return /*#__PURE__*/React.createElement("span", _extends({}, rest, {
          style: {
            fontFamily: "var(--font-display)",
            fontSize: size,
            fontWeight: 600,
            letterSpacing: `${(-0.008 * size).toFixed(2)}px`,
            lineHeight: 1,
            color: onDark ? "var(--on-dark)" : "var(--ink)",
            display: "inline-flex",
            alignItems: "baseline",
            gap: `${Math.max(2, size * 0.16)}px`,
            ...style
          }
        }), /*#__PURE__*/React.createElement("span", null, "Px"), /*#__PURE__*/React.createElement("span", {
          style: {
            fontWeight: 300
          }
        }, "Kabel"));
      }
      Object.assign(__ds_scope, { Wordmark });
    })();
  } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Wordmark.jsx", error: String((e && e.message) || e) }); }

  // components/commerce/ConfiguratorChip.jsx
  try {
    (() => {
      function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
      function ConfiguratorChip({
        label,
        delta,
        thumb,
        selected,
        disabled,
        onClick,
        style,
        ...rest
      }) {
        return /*#__PURE__*/React.createElement("button", _extends({
          onClick: disabled ? undefined : onClick,
          "aria-pressed": !!selected
        }, rest, {
          style: {
            display: "flex",
            alignItems: "center",
            gap: "var(--space-sm)",
            textAlign: "left",
            background: "var(--canvas)",
            color: disabled ? "var(--ink-muted-48)" : "var(--ink)",
            border: selected ? "2px solid var(--action-blue-focus)" : "1px solid var(--hairline)",
            borderRadius: "var(--radius-pill)",
            padding: selected ? "11px 15px" : "12px 16px",
            fontFamily: "var(--font-text)",
            fontSize: "var(--fs-caption)",
            lineHeight: "var(--lh-caption)",
            letterSpacing: "var(--ls-caption)",
            cursor: disabled ? "default" : "pointer",
            transition: "border-color .15s ease",
            ...style
          }
        }), thumb ? /*#__PURE__*/React.createElement("span", {
          style: {
            width: 22,
            height: 22,
            borderRadius: "var(--radius-full)",
            background: thumb,
            flex: "none",
            border: "1px solid var(--hairline-alpha)"
          }
        }) : null, /*#__PURE__*/React.createElement("span", {
          style: {
            display: "flex",
            flexDirection: "column"
          }
        }, /*#__PURE__*/React.createElement("span", null, label), delta ? /*#__PURE__*/React.createElement("span", {
          style: {
            color: "var(--ink-muted-48)"
          }
        }, delta) : null));
      }
      Object.assign(__ds_scope, { ConfiguratorChip });
    })();
  } catch (e) { __ds_ns.__errors.push({ path: "components/commerce/ConfiguratorChip.jsx", error: String((e && e.message) || e) }); }

  // components/commerce/ProductShot.jsx
  try {
    (() => {
      function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
      /* No product photography was supplied with the brand material. With no `src`,
         this renders an honest neutral placeholder at the right aspect ratio and
         carries the system's single drop-shadow. Drop real renders in via `src`. */
      function ProductShot({
        src,
        alt = "",
        ratio = "4 / 3",
        width = "100%",
        shadow = true,
        radius = "var(--radius-none)",
        label = "Product photography",
        onDark,
        style,
        ...rest
      }) {
        const frame = {
          width,
          aspectRatio: ratio,
          borderRadius: radius,
          overflow: "hidden",
          filter: shadow ? "drop-shadow(3px 5px 30px rgba(0,0,0,.22))" : "none",
          ...style
        };
        if (src) return /*#__PURE__*/React.createElement("img", _extends({
          src: src,
          alt: alt
        }, rest, {
          style: {
            ...frame,
            objectFit: "contain",
            display: "block"
          }
        }));
        return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
          style: {
            ...frame,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: onDark ? "rgba(255,255,255,.06)" : "var(--canvas-parchment)",
            border: `1px solid ${onDark ? "rgba(255,255,255,.12)" : "var(--hairline)"}`,
            color: onDark ? "var(--on-dark-muted)" : "var(--ink-muted-48)",
            fontFamily: "var(--font-text)",
            fontSize: "var(--fs-caption)",
            letterSpacing: "var(--ls-caption)"
          }
        }), label);
      }
      Object.assign(__ds_scope, { ProductShot });
    })();
  } catch (e) { __ds_ns.__errors.push({ path: "components/commerce/ProductShot.jsx", error: String((e && e.message) || e) }); }

  // components/core/Icon.jsx
  try {
    (() => {
      function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
      /* Lucide (CDN, lucide-static) wrapped as a mask so the glyph inherits currentColor.
         Substitution: no icon set was supplied with the brand material — Lucide's 2px
         stroke outline set is the closest match to the source's thin utility glyphs. */
      const ICON_BASE = "https://unpkg.com/lucide-static@0.469.0/icons/";
      function Icon({
        name,
        size = 16,
        strokeWidth,
        style,
        ...rest
      }) {
        return /*#__PURE__*/React.createElement("span", _extends({
          "aria-hidden": "true"
        }, rest, {
          style: {
            display: "inline-block",
            width: size,
            height: size,
            flex: "none",
            background: "currentColor",
            WebkitMaskImage: `url(${ICON_BASE}${name}.svg)`,
            maskImage: `url(${ICON_BASE}${name}.svg)`,
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
            WebkitMaskPosition: "center",
            maskPosition: "center",
            WebkitMaskSize: "contain",
            maskSize: "contain",
            ...style
          }
        }));
      }
      Object.assign(__ds_scope, { ICON_BASE, Icon });
    })();
  } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

  // components/commerce/SearchInput.jsx
  try {
    (() => {
      function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
      function SearchInput({
        value,
        onChange,
        placeholder = "Search cables",
        width = 320,
        style,
        ...rest
      }) {
        return /*#__PURE__*/React.createElement("label", {
          style: {
            display: "inline-flex",
            alignItems: "center",
            gap: "var(--space-xs)",
            height: 44,
            width,
            padding: "12px 20px",
            background: "var(--canvas)",
            border: "1px solid var(--hairline-alpha)",
            borderRadius: "var(--radius-pill)",
            color: "var(--ink)",
            ...style
          }
        }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
          name: "search",
          size: 14,
          style: {
            opacity: 0.45
          }
        }), /*#__PURE__*/React.createElement("input", _extends({
          value: value,
          onChange: onChange,
          placeholder: placeholder
        }, rest, {
          style: {
            flex: 1,
            minWidth: 0,
            border: "none",
            outline: "none",
            background: "transparent",
            fontFamily: "var(--font-text)",
            fontSize: "var(--fs-body)",
            lineHeight: "var(--lh-body)",
            letterSpacing: "var(--ls-body)",
            color: "var(--ink)"
          }
        })));
      }
      Object.assign(__ds_scope, { SearchInput });
    })();
  } catch (e) { __ds_ns.__errors.push({ path: "components/commerce/SearchInput.jsx", error: String((e && e.message) || e) }); }

  // components/core/Button.jsx
  try {
    (() => {
      function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
      const base = {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        fontFamily: "var(--font-text)",
        border: "none",
        cursor: "pointer",
        transition: "transform .15s ease, opacity .15s ease, background-color .15s ease",
        textDecoration: "none",
        whiteSpace: "nowrap"
      };
      const variants = {
        primary: {
          background: "var(--action-blue)",
          color: "var(--on-primary)",
          fontSize: "var(--fs-body)",
          fontWeight: "var(--fw-body)",
          lineHeight: "var(--lh-body)",
          letterSpacing: "var(--ls-body)",
          borderRadius: "var(--radius-pill)",
          padding: "11px 22px"
        },
        secondary: {
          background: "transparent",
          color: "var(--action-blue)",
          border: "1px solid var(--action-blue)",
          fontSize: "var(--fs-body)",
          fontWeight: "var(--fw-body)",
          lineHeight: "var(--lh-body)",
          letterSpacing: "var(--ls-body)",
          borderRadius: "var(--radius-pill)",
          padding: "11px 22px"
        },
        "dark-utility": {
          background: "var(--ink)",
          color: "var(--on-dark)",
          fontSize: "var(--fs-button-utility)",
          fontWeight: 400,
          lineHeight: "var(--lh-button-utility)",
          letterSpacing: "var(--ls-button-utility)",
          borderRadius: "var(--radius-sm)",
          padding: "8px 15px"
        },
        "pearl-capsule": {
          background: "var(--surface-pearl)",
          color: "var(--ink-muted-80)",
          border: "3px solid var(--divider-soft)",
          fontSize: "var(--fs-caption)",
          fontWeight: 400,
          lineHeight: "var(--lh-caption)",
          letterSpacing: "var(--ls-caption)",
          borderRadius: "var(--radius-md)",
          padding: "8px 14px"
        },
        "store-hero": {
          background: "var(--action-blue)",
          color: "var(--on-primary)",
          fontSize: "var(--fs-button-large)",
          fontWeight: "var(--fw-button-large)",
          lineHeight: "var(--lh-button-large)",
          borderRadius: "var(--radius-pill)",
          padding: "14px 28px"
        }
      };
      function Button({
        variant = "primary",
        icon,
        iconAfter,
        disabled,
        as,
        href,
        children,
        style,
        onClick,
        ...rest
      }) {
        const [pressed, setPressed] = React.useState(false);
        const Tag = as || (href ? "a" : "button");
        const v = variants[variant] || variants.primary;
        return /*#__PURE__*/React.createElement(Tag, _extends({
          href: href,
          onClick: disabled ? undefined : onClick,
          "aria-disabled": disabled || undefined,
          onPointerDown: () => setPressed(true),
          onPointerUp: () => setPressed(false),
          onPointerLeave: () => setPressed(false)
        }, rest, {
          style: {
            ...base,
            ...v,
            transform: pressed && !disabled ? "scale(var(--press-scale))" : "scale(1)",
            opacity: disabled ? 0.42 : 1,
            color: disabled ? "var(--ink-muted-48)" : v.color,
            cursor: disabled ? "default" : "pointer",
            ...style
          }
        }), icon ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
          name: icon,
          size: variant === "dark-utility" || variant === "pearl-capsule" ? 14 : 16
        }) : null, children, iconAfter ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
          name: iconAfter,
          size: 14
        }) : null);
      }
      Object.assign(__ds_scope, { Button });
    })();
  } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

  // components/commerce/StickyBar.jsx
  try {
    (() => {
      function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
      function StickyBar({
        summary,
        price,
        cta = "Add to Bag",
        onCta,
        visible = true,
        style,
        ...rest
      }) {
        return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
          style: {
            position: "sticky",
            bottom: 0,
            zIndex: 30,
            height: "var(--sticky-bar-height)",
            padding: "12px 32px",
            background: "rgba(245,245,247,.8)",
            backdropFilter: "var(--blur-frosted)",
            WebkitBackdropFilter: "var(--blur-frosted)",
            borderTop: "1px solid var(--hairline-alpha)",
            display: "flex",
            alignItems: "center",
            gap: "var(--space-md)",
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(100%)",
            transition: "opacity .25s ease, transform .25s ease",
            ...style
          }
        }), /*#__PURE__*/React.createElement("div", {
          style: {
            display: "flex",
            flexDirection: "column"
          }
        }, summary ? /*#__PURE__*/React.createElement("span", {
          style: {
            fontFamily: "var(--font-text)",
            fontSize: "var(--fs-caption)",
            letterSpacing: "var(--ls-caption)",
            color: "var(--ink-muted-48)"
          }
        }, summary) : null, /*#__PURE__*/React.createElement("span", {
          style: {
            fontFamily: "var(--font-text)",
            fontSize: "var(--fs-body)",
            lineHeight: "var(--lh-body)",
            letterSpacing: "var(--ls-body)",
            color: "var(--ink)"
          }
        }, price)), /*#__PURE__*/React.createElement("span", {
          style: {
            flex: 1
          }
        }), /*#__PURE__*/React.createElement(__ds_scope.Button, {
          variant: "primary",
          onClick: onCta
        }, cta));
      }
      Object.assign(__ds_scope, { StickyBar });
    })();
  } catch (e) { __ds_ns.__errors.push({ path: "components/commerce/StickyBar.jsx", error: String((e && e.message) || e) }); }

  // components/core/IconButton.jsx
  try {
    (() => {
      function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
      function IconButton({
        icon,
        size = 44,
        label,
        onDark,
        style,
        ...rest
      }) {
        const [pressed, setPressed] = React.useState(false);
        return /*#__PURE__*/React.createElement("button", _extends({
          "aria-label": label,
          onPointerDown: () => setPressed(true),
          onPointerUp: () => setPressed(false),
          onPointerLeave: () => setPressed(false)
        }, rest, {
          style: {
            width: size,
            height: size,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            border: "none",
            borderRadius: "var(--radius-full)",
            cursor: "pointer",
            background: onDark ? "rgba(255,255,255,.18)" : "var(--surface-chip-translucent-64)",
            color: onDark ? "var(--on-dark)" : "var(--ink)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            transform: pressed ? "scale(var(--press-scale))" : "scale(1)",
            transition: "transform .15s ease, background-color .15s ease",
            ...style
          }
        }), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
          name: icon,
          size: Math.round(size * 0.4)
        }));
      }
      Object.assign(__ds_scope, { IconButton });
    })();
  } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

  // components/core/TextLink.jsx
  try {
    (() => {
      function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
      function TextLink({
        onDark,
        chevron,
        size = "body",
        href = "#",
        children,
        style,
        ...rest
      }) {
        const scale = size === "caption" ? {
          fontSize: "var(--fs-caption)",
          lineHeight: "var(--lh-caption)",
          letterSpacing: "var(--ls-caption)"
        } : {
          fontSize: "var(--fs-body)",
          lineHeight: "var(--lh-body)",
          letterSpacing: "var(--ls-body)"
        };
        return /*#__PURE__*/React.createElement("a", _extends({
          href: href
        }, rest, {
          style: {
            display: "inline-flex",
            alignItems: "center",
            gap: 4,
            fontFamily: "var(--font-text)",
            fontWeight: 400,
            color: onDark ? "var(--action-blue-on-dark)" : "var(--action-blue)",
            textDecoration: "none",
            ...scale,
            ...style
          }
        }), children, chevron ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
          name: "chevron-right",
          size: size === "caption" ? 12 : 14
        }) : null);
      }
      Object.assign(__ds_scope, { TextLink });
    })();
  } catch (e) { __ds_ns.__errors.push({ path: "components/core/TextLink.jsx", error: String((e && e.message) || e) }); }

  // components/commerce/StoreCard.jsx
  try {
    (() => {
      function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
      function StoreCard({
        name,
        price,
        note,
        badge,
        image,
        link = "Buy",
        secondary,
        onClick,
        style,
        ...rest
      }) {
        return /*#__PURE__*/React.createElement("article", _extends({}, rest, {
          style: {
            background: "var(--canvas)",
            border: "1px solid var(--hairline)",
            borderRadius: "var(--radius-lg)",
            padding: "var(--card-padding)",
            display: "flex",
            flexDirection: "column",
            gap: "var(--space-sm)",
            ...style
          }
        }), badge ? /*#__PURE__*/React.createElement("div", {
          style: {
            fontFamily: "var(--font-text)",
            fontSize: "var(--fs-caption)",
            fontWeight: "var(--fw-caption-strong)",
            letterSpacing: "var(--ls-caption)",
            color: "var(--action-blue)"
          }
        }, badge) : null, /*#__PURE__*/React.createElement("div", {
          style: {
            display: "flex",
            justifyContent: "center",
            padding: "var(--space-xs) 0 var(--space-md)"
          }
        }, image || /*#__PURE__*/React.createElement(__ds_scope.ProductShot, {
          ratio: "1 / 1",
          width: "72%",
          radius: "var(--radius-sm)",
          label: "1:1 render"
        })), /*#__PURE__*/React.createElement("div", {
          style: {
            fontFamily: "var(--font-text)",
            fontSize: "var(--fs-body)",
            fontWeight: "var(--fw-body-strong)",
            lineHeight: "var(--lh-body-strong)",
            letterSpacing: "var(--ls-body)",
            color: "var(--ink)"
          }
        }, name), note ? /*#__PURE__*/React.createElement("div", {
          style: {
            fontFamily: "var(--font-text)",
            fontSize: "var(--fs-caption)",
            lineHeight: "var(--lh-caption)",
            letterSpacing: "var(--ls-caption)",
            color: "var(--ink-muted-48)"
          }
        }, note) : null, price ? /*#__PURE__*/React.createElement("div", {
          style: {
            fontFamily: "var(--font-text)",
            fontSize: "var(--fs-body)",
            lineHeight: "var(--lh-body)",
            letterSpacing: "var(--ls-body)",
            color: "var(--ink)"
          }
        }, price) : null, /*#__PURE__*/React.createElement("div", {
          style: {
            marginTop: "auto",
            paddingTop: "var(--space-sm)",
            display: "flex",
            alignItems: "center",
            gap: "var(--space-sm)"
          }
        }, secondary ? /*#__PURE__*/React.createElement(__ds_scope.Button, {
          variant: "pearl-capsule",
          onClick: onClick
        }, secondary) : null, link ? /*#__PURE__*/React.createElement(__ds_scope.TextLink, {
          size: "caption",
          onClick: onClick
        }, link) : null));
      }
      Object.assign(__ds_scope, { StoreCard });
    })();
  } catch (e) { __ds_ns.__errors.push({ path: "components/commerce/StoreCard.jsx", error: String((e && e.message) || e) }); }

  // components/navigation/Footer.jsx
  try {
    (() => {
      function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
      function Footer({
        columns = [],
        legal,
        links = [],
        style,
        ...rest
      }) {
        return /*#__PURE__*/React.createElement("footer", _extends({}, rest, {
          style: {
            background: "var(--canvas-parchment)",
            color: "var(--ink-muted-80)",
            padding: "var(--footer-padding-y) 22px",
            ...style
          }
        }), /*#__PURE__*/React.createElement("div", {
          style: {
            maxWidth: "var(--container-grid)",
            margin: "0 auto"
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            display: "grid",
            gridTemplateColumns: `repeat(${Math.max(1, columns.length)}, minmax(0,1fr))`,
            gap: "var(--gutter-grid)"
          }
        }, columns.map(col => {
          const colSec = /prod|cable|hdmi|usb/i.test(col.title) ? "products" : (/dist|lead|logis/i.test(col.title) ? "logistics" : (/cert|comp/i.test(col.title) ? "certificates" : (/comp|about|contact/i.test(col.title) ? "contact" : "top")));
          return /*#__PURE__*/React.createElement("div", {
            key: col.title
          }, /*#__PURE__*/React.createElement("a", {
            href: "#" + colSec,
            onClick: e => {
              e.preventDefault();
              const el = document.getElementById(colSec);
              if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
            },
            style: {
              display: "block",
              fontFamily: "var(--font-text)",
              fontSize: "var(--fs-caption)",
              fontWeight: "var(--fw-caption-strong)",
              lineHeight: "var(--lh-caption-strong)",
              letterSpacing: "var(--ls-caption)",
              color: "var(--ink)",
              marginBottom: 8,
              textDecoration: "none",
              cursor: "pointer"
            }
          }, col.title), /*#__PURE__*/React.createElement("ul", {
            style: {
              listStyle: "none",
              margin: 0,
              padding: 0
            }
          }, col.items.map(it => {
            const t = String(it || "").toLowerCase();
            const sec = /power|data|video|network|product|usb|hdmi|ethernet|adapter/i.test(t) ? "products" : (/lead|distribution|logistics|order|label|packaging/i.test(t) ? "logistics" : (/cert|compliance|test|material|warranty/i.test(t) ? "certificates" : (/contact|quote|about|career|press/i.test(t) ? "contact" : "top")));
            return /*#__PURE__*/React.createElement("li", {
              key: it,
              style: {
                fontFamily: "var(--font-text)",
                fontSize: "var(--fs-dense-link)",
                lineHeight: "var(--lh-dense-link)",
                letterSpacing: "var(--ls-dense-link)",
                marginBottom: 6
              }
            }, /*#__PURE__*/React.createElement("a", {
              href: "#" + sec,
              onClick: e => {
                e.preventDefault();
                const el = document.getElementById(sec);
                if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
              },
              style: {
                color: "var(--ink-muted-80)",
                textDecoration: "none",
                cursor: "pointer",
                transition: "color .15s ease"
              }
            }, it));
          })));
        })), /*#__PURE__*/React.createElement("div", {
          style: {
            borderTop: "1px solid var(--hairline)",
            marginTop: "var(--space-xl)",
            paddingTop: "var(--space-md)",
            display: "flex",
            gap: "var(--space-md)",
            flexWrap: "wrap",
            alignItems: "center"
          }
        }, /*#__PURE__*/React.createElement("span", {
          style: {
            fontFamily: "var(--font-text)",
            fontSize: "var(--fs-fine-print)",
            lineHeight: 1.6,
            letterSpacing: "var(--ls-fine-print)",
            color: "var(--ink-muted-48)"
          }
        }, legal), /*#__PURE__*/React.createElement("span", {
          style: {
            flex: 1
          }
        }), links.map(l => /*#__PURE__*/React.createElement("a", {
          key: l,
          href: "#top",
          onClick: e => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          },
          style: {
            fontFamily: "var(--font-text)",
            fontSize: "var(--fs-fine-print)",
            letterSpacing: "var(--ls-fine-print)",
            color: "var(--ink-muted-48)",
            textDecoration: "none",
            cursor: "pointer"
          }
        }, l)))));
      }
      Object.assign(__ds_scope, { Footer });
    })();
  } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Footer.jsx", error: String((e && e.message) || e) }); }

  // components/navigation/GlobalNav.jsx
  try {
    (() => {
      function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
      function GlobalNav({
        items = [],
        active,
        onNavigate,
        bagCount = 0,
        style,
        ...rest
      }) {
        return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
          style: {
            height: "var(--nav-height)",
            background: "var(--surface-black)",
            color: "var(--on-dark)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            ...style
          }
        }), /*#__PURE__*/React.createElement("nav", {
          style: {
            width: "100%",
            maxWidth: "var(--container-grid)",
            minWidth: 0,
            padding: "0 22px",
            display: "flex",
            alignItems: "center",
            gap: 22,
            overflowX: "auto",
            WebkitOverflowScrolling: "touch",
            scrollbarWidth: "none",
            fontFamily: "var(--font-text)",
            fontSize: "var(--fs-nav-link)",
            lineHeight: "var(--lh-nav-link)",
            letterSpacing: "var(--ls-nav-link)"
          }
        }, /*#__PURE__*/React.createElement(__ds_scope.Wordmark, {
          size: 13,
          onDark: true,
          style: {
            marginRight: 10,
            flexShrink: 0
          }
        }), items.map(it => {
          const secId = { Metrics: "metrics", Anatomy: "anatomy", Products: "products", Logistics: "logistics", Certificates: "certificates", Contact: "contact" }[it] || String(it).toLowerCase();
          return /*#__PURE__*/React.createElement("a", {
            key: it,
            href: "#" + secId,
            onClick: e => {
              e.preventDefault();
              if (onNavigate) onNavigate(it);
              const targetEl = document.getElementById(secId);
              if (targetEl) {
                targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
              }
            },
            style: {
              color: "var(--on-dark)",
              textDecoration: "none",
              opacity: active === it ? 1 : 0.82,
              cursor: "pointer",
              flexShrink: 0,
              whiteSpace: "nowrap"
            }
          }, it);
        }), /*#__PURE__*/React.createElement("span", {
          style: {
            flex: 1,
            minWidth: 12
          }
        }), /*#__PURE__*/React.createElement("a", {
          href: "#",
          "aria-label": "Search",
          style: {
            color: "var(--on-dark)",
            opacity: 0.82,
            display: "flex",
            flexShrink: 0
          }
        }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
          name: "search",
          size: 14
        })), /*#__PURE__*/React.createElement("a", {
          href: "#",
          "aria-label": "Bag",
          style: {
            color: "var(--on-dark)",
            opacity: 0.82,
            display: "flex",
            alignItems: "center",
            gap: 4,
            flexShrink: 0
          }
        }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
          name: "shopping-bag",
          size: 14
        }), bagCount > 0 ? /*#__PURE__*/React.createElement("span", {
          style: {
            fontSize: 10
          }
        }, bagCount) : null)));
      }
      Object.assign(__ds_scope, { GlobalNav });
    })();
  } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/GlobalNav.jsx", error: String((e && e.message) || e) }); }

  // components/navigation/SubNav.jsx
  try {
    (() => {
      function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
      function SubNav({
        category,
        links = [],
        active,
        onDark,
        onNavigate,
        cta,
        onCta,
        price,
        style,
        ...rest
      }) {
        const [isDark, setIsDark] = React.useState(!!onDark);

        React.useEffect(() => {
          const updateTheme = () => {
            const darkElements = Array.from(document.querySelectorAll("#top, #logistics, [data-dark='true'], .px-dark-section"));
            let dark = false;
            const subnavHeight = 54;
            const checkY = 26;

            for (const el of darkElements) {
              const r = el.getBoundingClientRect();
              if (r.top <= subnavHeight && r.bottom >= checkY) {
                dark = true;
                break;
              }
            }
            setIsDark(dark);
            const host = document.getElementById("px-sticky-subnav");
            if (host) host.setAttribute("data-subnav-theme", dark ? "dark" : "light");
          };

          window.addEventListener("scroll", updateTheme, { passive: true });
          updateTheme();
          return () => window.removeEventListener("scroll", updateTheme);
        }, []);

        const effectiveDark = isDark || !!onDark;

        return /*#__PURE__*/React.createElement("div", _extends({
          id: "px-sticky-subnav",
          "data-subnav-theme": effectiveDark ? "dark" : "light"
        }, rest, {
          style: {
            height: "var(--subnav-height)",
            position: "sticky",
            top: 0,
            zIndex: 40,
            background: effectiveDark ? "rgba(24, 24, 27, 0.85)" : "rgba(255, 255, 255, 0.85)",
            backdropFilter: "var(--blur-frosted)",
            WebkitBackdropFilter: "var(--blur-frosted)",
            borderBottom: effectiveDark ? "1px solid rgba(255, 255, 255, 0.12)" : "1px solid rgba(0, 0, 0, 0.08)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "background 0.3s cubic-bezier(0.22, 0.61, 0.36, 1), border-color 0.3s ease, color 0.3s ease",
            ...style
          }
        }), /*#__PURE__*/React.createElement("div", {
          style: {
            width: "100%",
            maxWidth: "var(--container-grid)",
            minWidth: 0,
            padding: "0 22px",
            display: "flex",
            alignItems: "center",
            gap: 24,
            overflowX: "auto",
            WebkitOverflowScrolling: "touch",
            scrollbarWidth: "none"
          }
        }, /*#__PURE__*/React.createElement("span", {
          style: {
            fontFamily: "var(--font-display)",
            fontSize: "var(--fs-tagline)",
            fontWeight: "var(--fw-tagline)",
            letterSpacing: "var(--ls-tagline)",
            color: effectiveDark ? "#ffffff" : "var(--ink)",
            flexShrink: 0,
            whiteSpace: "nowrap",
            transition: "color 0.3s ease"
          }
        }, category), /*#__PURE__*/React.createElement("span", {
          style: {
            flex: 1,
            minWidth: 12
          }
        }), /*#__PURE__*/React.createElement("div", {
          style: {
            display: "flex",
            alignItems: "center",
            gap: 20,
            flexShrink: 0
          }
        }, links.map(l => {
          const secId = { Metryki: "metrics", Architektura: "anatomy", Produkty: "products", Logistyka: "logistics", Certyfikaty: "certificates", Kontakt: "contact", Metrics: "metrics", Anatomy: "anatomy", Products: "products", Logistics: "logistics", Certificates: "certificates", Contact: "contact" }[l] || String(l).toLowerCase();
          const isAct = active === l;
          return /*#__PURE__*/React.createElement("a", {
            key: l,
            href: "#" + secId,
            onClick: e => {
              e.preventDefault();
              if (onNavigate) onNavigate(l);
              const targetEl = document.getElementById(secId);
              if (targetEl) {
                targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
              }
            },
            style: {
              fontFamily: "var(--font-text)",
              fontSize: "var(--fs-button-utility)",
              lineHeight: "var(--lh-button-utility)",
              letterSpacing: "var(--ls-button-utility)",
              color: effectiveDark ? (isAct ? "#ffffff" : "rgba(255, 255, 255, 0.72)") : (isAct ? "var(--ink)" : "var(--ink-muted-80)"),
              textDecoration: "none",
              fontWeight: isAct ? 600 : 400,
              opacity: isAct ? 1 : 0.85,
              whiteSpace: "nowrap",
              cursor: "pointer",
              transition: "color 0.3s ease, opacity 0.2s ease"
            }
          }, l);
        }), price ? /*#__PURE__*/React.createElement("span", {
          style: {
            fontFamily: "var(--font-text)",
            fontSize: "var(--fs-caption)",
            color: effectiveDark ? "rgba(255, 255, 255, 0.7)" : "var(--ink-muted-80)",
            whiteSpace: "nowrap",
            transition: "color 0.3s ease"
          }
        }, price) : null, cta ? /*#__PURE__*/React.createElement(__ds_scope.Button, {
          variant: "primary",
          href: "#contact",
          onClick: e => {
            if (onCta) onCta(e);
            const targetEl = document.getElementById("contact");
            if (targetEl) {
              targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
            }
          },
          style: {
            padding: "6px 15px",
            fontSize: "var(--fs-caption)",
            whiteSpace: "nowrap"
          }
        }, cta) : null)));
      }
      Object.assign(__ds_scope, { SubNav });
    })();
  } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SubNav.jsx", error: String((e && e.message) || e) }); }

  // components/sections/ProductTile.jsx
  try {
    (() => {
      function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
      const tones = {
        light: {
          background: "var(--canvas)",
          color: "var(--ink)"
        },
        parchment: {
          background: "var(--canvas-parchment)",
          color: "var(--ink)"
        },
        dark: {
          background: "var(--surface-tile-1)",
          color: "var(--on-dark)"
        },
        "dark-2": {
          background: "var(--surface-tile-2)",
          color: "var(--on-dark)"
        },
        "dark-3": {
          background: "var(--surface-tile-3)",
          color: "var(--on-dark)"
        }
      };
      function ProductTile({
        tone = "light",
        eyebrow,
        title,
        tagline,
        primaryCta,
        secondaryCta,
        link,
        onPrimary,
        onSecondary,
        image,
        imageRatio = "16 / 9",
        imageWidth = "min(100%, 780px)",
        hero,
        children,
        style,
        ...rest
      }) {
        const t = tones[tone] || tones.light;
        const onDark = tone.startsWith("dark");
        return /*#__PURE__*/React.createElement("section", _extends({}, rest, {
          style: {
            ...t,
            padding: "var(--tile-padding-y) 22px",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "var(--space-md)",
            ...style
          }
        }), eyebrow ? /*#__PURE__*/React.createElement("div", {
          style: {
            fontFamily: "var(--font-text)",
            fontSize: "var(--fs-caption)",
            fontWeight: "var(--fw-caption-strong)",
            letterSpacing: "var(--ls-caption)",
            color: onDark ? "var(--on-dark-muted)" : "var(--ink-muted-48)"
          }
        }, eyebrow) : null, /*#__PURE__*/React.createElement("h2", {
          style: {
            fontFamily: "var(--font-display)",
            fontSize: hero ? "var(--fs-hero)" : "var(--fs-display-lg)",
            fontWeight: 600,
            lineHeight: hero ? "var(--lh-hero)" : "var(--lh-display-lg)",
            letterSpacing: hero ? "var(--ls-hero)" : "var(--ls-display-lg)",
            maxWidth: 900
          }
        }, title), tagline ? /*#__PURE__*/React.createElement("p", {
          style: {
            fontFamily: "var(--font-display)",
            fontSize: "var(--fs-lead)",
            fontWeight: "var(--fw-lead)",
            lineHeight: "var(--lh-lead)",
            letterSpacing: "var(--ls-lead)",
            maxWidth: 720,
            color: onDark ? "var(--on-dark)" : "var(--ink)"
          }
        }, tagline) : null, primaryCta || secondaryCta || link ? /*#__PURE__*/React.createElement("div", {
          style: {
            display: "flex",
            gap: "var(--space-md)",
            alignItems: "center",
            marginTop: "var(--space-xxs)"
          }
        }, primaryCta ? /*#__PURE__*/React.createElement(__ds_scope.Button, {
          variant: "primary",
          onClick: onPrimary
        }, primaryCta) : null, secondaryCta ? /*#__PURE__*/React.createElement(__ds_scope.Button, {
          variant: "secondary",
          onClick: onSecondary,
          style: onDark ? {
            color: "var(--action-blue-on-dark)",
            borderColor: "var(--action-blue-on-dark)"
          } : undefined
        }, secondaryCta) : null, link ? /*#__PURE__*/React.createElement(__ds_scope.TextLink, {
          chevron: true,
          onDark: onDark
        }, link) : null) : null, image !== undefined ? /*#__PURE__*/React.createElement("div", {
          style: {
            marginTop: "var(--space-xxl)",
            width: imageWidth
          }
        }, image) : null, children);
      }
      Object.assign(__ds_scope, { ProductTile });
    })();
  } catch (e) { __ds_ns.__errors.push({ path: "components/sections/ProductTile.jsx", error: String((e && e.message) || e) }); }

  // components/sections/QuoteCard.jsx
  try {
    (() => {
      function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
      function QuoteCard({
        eyebrow,
        quote,
        attribution,
        cta,
        onCta,
        background,
        style,
        ...rest
      }) {
        return /*#__PURE__*/React.createElement("section", _extends({}, rest, {
          style: {
            padding: "var(--space-section) 22px",
            background: "var(--surface-tile-1)",
            backgroundImage: background ? `url(${background})` : undefined,
            backgroundSize: "cover",
            backgroundPosition: "center",
            color: "var(--on-dark)",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "var(--space-lg)",
            ...style
          }
        }), eyebrow ? /*#__PURE__*/React.createElement("div", {
          style: {
            fontFamily: "var(--font-text)",
            fontSize: "var(--fs-caption)",
            fontWeight: "var(--fw-caption-strong)",
            letterSpacing: "var(--ls-caption)",
            color: "var(--on-dark-muted)"
          }
        }, eyebrow) : null, /*#__PURE__*/React.createElement("blockquote", {
          style: {
            margin: 0,
            maxWidth: "var(--container-text)",
            fontFamily: "var(--font-display)",
            fontSize: "var(--fs-display-lg)",
            fontWeight: 600,
            lineHeight: "var(--lh-display-lg)"
          }
        }, quote), attribution ? /*#__PURE__*/React.createElement("div", {
          style: {
            fontFamily: "var(--font-text)",
            fontSize: "var(--fs-lead-airy)",
            fontWeight: "var(--fw-lead-airy)",
            lineHeight: "var(--lh-lead-airy)",
            color: "var(--on-dark-muted)",
            maxWidth: "var(--container-text)"
          }
        }, attribution) : null, cta ? /*#__PURE__*/React.createElement(__ds_scope.Button, {
          variant: "primary",
          onClick: onCta
        }, cta) : null);
      }
      Object.assign(__ds_scope, { QuoteCard });
    })();
  } catch (e) { __ds_ns.__errors.push({ path: "components/sections/QuoteCard.jsx", error: String((e && e.message) || e) }); }

  // ui_kits/marketing-site/HomeScreen.jsx
  try {
    (() => {
      const {
        GlobalNav,
        SubNav,
        Footer,
        ProductTile,
        ProductShot,
        QuoteCard,
        Button,
        TextLink,
        Icon
      } = window.PxKabelDesignSystem_4b5399;
      const NAV = ["USB-C", "HDMI", "Ethernet", "Audio", "Support"];
      function SiteChrome({
        section,
        onNavigate,
        bagCount,
        children,
        subnav
      }) {
        return /*#__PURE__*/React.createElement("div", {
          style: {
            minHeight: "100%",
            background: "var(--canvas)"
          }
        }, /*#__PURE__*/React.createElement(GlobalNav, {
          items: NAV,
          active: section,
          onNavigate: onNavigate,
          bagCount: bagCount
        }), subnav, children, /*#__PURE__*/React.createElement(Footer, {
          columns: [{
            title: "Shop",
            items: ["USB-C", "HDMI", "Ethernet", "Audio", "Adapters"]
          }, {
            title: "Support",
            items: ["Warranty", "Returns", "Compatibility", "Contact"]
          }, {
            title: "Px Kabel",
            items: ["About", "Sustainability", "Press", "Careers"]
          }, {
            title: "Trade",
            items: ["Bulk orders", "Resellers", "Spec sheets"]
          }],
          legal: "Copyright \xA9 2026 Px Kabel GmbH. All rights reserved. Power and data figures measured under lab conditions.",
          links: ["Privacy", "Terms", "Sitemap"]
        }));
      }
      function SpecStrip({
        items
      }) {
        return /*#__PURE__*/React.createElement("div", {
          style: {
            background: "var(--canvas-parchment)",
            padding: "var(--space-xxl) 22px"
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            maxWidth: "var(--container-grid)",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: `repeat(${items.length}, minmax(0,1fr))`,
            gap: "var(--gutter-grid)"
          }
        }, items.map(it => /*#__PURE__*/React.createElement("div", {
          key: it.label,
          style: {
            display: "flex",
            flexDirection: "column",
            gap: "var(--space-xs)",
            color: "var(--ink)"
          }
        }, /*#__PURE__*/React.createElement(Icon, {
          name: it.icon,
          size: 22
        }), /*#__PURE__*/React.createElement("div", {
          style: {
            fontFamily: "var(--font-display)",
            fontSize: "var(--fs-display-md)",
            fontWeight: 600,
            letterSpacing: "var(--ls-display-md)",
            lineHeight: 1.1
          }
        }, it.value), /*#__PURE__*/React.createElement("div", {
          className: "t-caption",
          style: {
            color: "var(--ink-muted-48)"
          }
        }, it.label)))));
      }
      function HomeScreen({
        onNavigate,
        onBuy
      }) {
        return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(ProductTile, {
          hero: true,
          tone: "light",
          eyebrow: "New \u2014 USB-C Pro",
          title: "Kabel that keeps up.",
          tagline: "240 W. 40 Gb/s. One cable, every port.",
          primaryCta: "Buy",
          secondaryCta: "Learn more",
          onPrimary: onBuy,
          onSecondary: () => onNavigate("USB-C"),
          image: /*#__PURE__*/React.createElement(ProductShot, {
            ratio: "21 / 9",
            label: "Hero product photography \u2014 21:9, full-bleed"
          }),
          imageWidth: "min(100%, 1100px)"
        }), /*#__PURE__*/React.createElement(SpecStrip, {
          items: [{
            icon: "plug-zap",
            value: "240 W",
            label: "USB Power Delivery 3.1"
          }, {
            icon: "usb",
            value: "40 Gb/s",
            label: "USB4 / Thunderbolt 4 certified"
          }, {
            icon: "shield-check",
            value: "25,000",
            label: "Bend cycles, tested"
          }, {
            icon: "recycle",
            value: "92%",
            label: "Recycled copper and jacket"
          }]
        }), /*#__PURE__*/React.createElement(ProductTile, {
          tone: "dark",
          title: "USB-C Pro",
          tagline: "Braided nylon over tinned copper. In three lengths.",
          primaryCta: "Buy",
          link: "Compare cables",
          onPrimary: onBuy,
          image: /*#__PURE__*/React.createElement(ProductShot, {
            onDark: true,
            ratio: "16 / 9",
            label: "Product render on dark surface"
          }),
          imageWidth: "min(100%, 820px)"
        }), /*#__PURE__*/React.createElement(ProductTile, {
          tone: "parchment",
          title: "HDMI 2.1b",
          tagline: "8K60. 48 Gb/s. Nothing dropped.",
          primaryCta: "Buy",
          secondaryCta: "Learn more",
          onPrimary: onBuy,
          image: /*#__PURE__*/React.createElement(ProductShot, {
            ratio: "16 / 9",
            label: "Product render on parchment"
          }),
          imageWidth: "min(100%, 820px)"
        }), /*#__PURE__*/React.createElement("div", {
          style: {
            display: "grid",
            gridTemplateColumns: "1fr 1fr"
          }
        }, /*#__PURE__*/React.createElement(ProductTile, {
          tone: "dark-2",
          title: "Ethernet Cat 6a",
          tagline: "10 Gb/s, shielded.",
          link: "Learn more",
          image: /*#__PURE__*/React.createElement(ProductShot, {
            onDark: true,
            ratio: "4 / 3",
            label: "Render"
          }),
          imageWidth: "min(100%, 360px)",
          style: {
            padding: "var(--space-xxl) 22px"
          }
        }), /*#__PURE__*/React.createElement(ProductTile, {
          tone: "dark-3",
          title: "Audio Kabel",
          tagline: "Oxygen-free, 3.5 mm.",
          link: "Learn more",
          image: /*#__PURE__*/React.createElement(ProductShot, {
            onDark: true,
            ratio: "4 / 3",
            label: "Render"
          }),
          imageWidth: "min(100%, 360px)",
          style: {
            padding: "var(--space-xxl) 22px"
          }
        })), /*#__PURE__*/React.createElement(QuoteCard, {
          eyebrow: "Px Kabel 2030",
          quote: "Every jacket, braid and box, recycled.",
          attribution: "Our cables ship in moulded paper pulp. No plastic clamshells since 2024, and no virgin copper by 2030.",
          cta: "Read the report",
          onCta: () => onNavigate("Sustainability")
        }), /*#__PURE__*/React.createElement("div", {
          style: {
            padding: "var(--space-xxl) 22px",
            textAlign: "center",
            background: "var(--canvas)"
          }
        }, /*#__PURE__*/React.createElement("p", {
          className: "t-body",
          style: {
            color: "var(--ink-muted-80)"
          }
        }, "Not sure which cable fits your port?"), /*#__PURE__*/React.createElement("div", {
          style: {
            marginTop: "var(--space-sm)",
            display: "flex",
            justifyContent: "center",
            gap: "var(--space-md)"
          }
        }, /*#__PURE__*/React.createElement(Button, {
          variant: "store-hero",
          onClick: () => onNavigate("Store")
        }, "Shop all cables"), /*#__PURE__*/React.createElement(TextLink, {
          chevron: true
        }, "Compatibility checker"))));
      }
      Object.assign(window, {
        SiteChrome,
        HomeScreen,
        SpecStrip,
        NAV
      });
    })();
  } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/HomeScreen.jsx", error: String((e && e.message) || e) }); }

  // ui_kits/marketing-site/ProductScreen.jsx
  try {
    (() => {
      const {
        SubNav,
        ProductTile,
        ProductShot,
        IconButton,
        Button,
        TextLink,
        Icon,
        ConfiguratorChip
      } = window.PxKabelDesignSystem_4b5399;
      function ProductScreen({
        onBuy
      }) {
        const [shot, setShot] = React.useState(0);
        return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(SubNav, {
          category: "USB-C",
          links: ["Overview", "Specs", "Compare", "Support"],
          active: "Overview",
          price: "From \u20AC19",
          cta: "Buy",
          onCta: onBuy
        }), /*#__PURE__*/React.createElement(ProductTile, {
          hero: true,
          tone: "light",
          eyebrow: "USB-C Pro",
          title: "One cable. Every port.",
          tagline: "240 W of power and 40 Gb/s of data, at the same time.",
          primaryCta: "Buy",
          secondaryCta: "Compare",
          onPrimary: onBuy,
          image: /*#__PURE__*/React.createElement("div", {
            style: {
              position: "relative",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "var(--space-lg)"
            }
          }, /*#__PURE__*/React.createElement("div", {
            style: {
              position: "relative",
              width: "100%"
            }
          }, /*#__PURE__*/React.createElement(ProductShot, {
            ratio: "16 / 9",
            label: `Product photography — view ${shot + 1} of 3`
          }), /*#__PURE__*/React.createElement("div", {
            style: {
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 var(--space-md)"
            }
          }, /*#__PURE__*/React.createElement(IconButton, {
            icon: "chevron-left",
            label: "Previous view",
            onClick: () => setShot(s => (s + 2) % 3)
          }), /*#__PURE__*/React.createElement(IconButton, {
            icon: "chevron-right",
            label: "Next view",
            onClick: () => setShot(s => (s + 1) % 3)
          }))), /*#__PURE__*/React.createElement("div", {
            style: {
              display: "flex",
              gap: "var(--space-xs)"
            }
          }, [0, 1, 2].map(i => /*#__PURE__*/React.createElement("button", {
            key: i,
            onClick: () => setShot(i),
            "aria-label": `View ${i + 1}`,
            style: {
              width: 44,
              height: 44,
              borderRadius: "var(--radius-sm)",
              background: "var(--canvas-parchment)",
              border: i === shot ? "2px solid var(--action-blue-focus)" : "1px solid var(--hairline)",
              cursor: "pointer"
            }
          })))),
          imageWidth: "min(100%, 900px)"
        }), /*#__PURE__*/React.createElement(ProductTile, {
          tone: "dark",
          title: "Built to outlast the port.",
          tagline: "A braided nylon jacket over tinned copper, tested to 25,000 bends.",
          link: "See the test method",
          image: /*#__PURE__*/React.createElement(ProductShot, {
            onDark: true,
            ratio: "21 / 9",
            label: "Macro photography \u2014 braid detail"
          }),
          imageWidth: "min(100%, 940px)"
        }), /*#__PURE__*/React.createElement("section", {
          style: {
            background: "var(--canvas)",
            padding: "var(--space-section) 22px"
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            maxWidth: "var(--container-text)",
            margin: "0 auto"
          }
        }, /*#__PURE__*/React.createElement("h3", {
          className: "t-display-md",
          style: {
            marginBottom: "var(--space-lg)"
          }
        }, "Specifications"), /*#__PURE__*/React.createElement("dl", {
          style: {
            margin: 0,
            display: "grid",
            gridTemplateColumns: "220px 1fr"
          }
        }, [["Power", "240 W (48 V / 5 A), USB PD 3.1 EPR"], ["Data", "40 Gb/s USB4 Gen 3×2, Thunderbolt 4 certified"], ["Video", "One 8K60 or two 4K60 displays, DisplayPort Alt Mode 2.0"], ["Lengths", "1 m, 2 m, 3 m"], ["Jacket", "Braided nylon, 92% recycled content"], ["Warranty", "Five years"]].map(([k, v]) => /*#__PURE__*/React.createElement(React.Fragment, {
          key: k
        }, /*#__PURE__*/React.createElement("dt", {
          className: "t-caption-strong",
          style: {
            padding: "var(--space-sm) 0",
            borderTop: "1px solid var(--hairline)",
            color: "var(--ink-muted-80)"
          }
        }, k), /*#__PURE__*/React.createElement("dd", {
          className: "t-body",
          style: {
            margin: 0,
            padding: "var(--space-sm) 0",
            borderTop: "1px solid var(--hairline)"
          }
        }, v)))))), /*#__PURE__*/React.createElement("section", {
          style: {
            background: "var(--canvas-parchment)",
            padding: "var(--space-section) 22px",
            textAlign: "center"
          }
        }, /*#__PURE__*/React.createElement("h3", {
          className: "t-display-lg",
          style: {
            marginBottom: "var(--space-md)"
          }
        }, "Which length?"), /*#__PURE__*/React.createElement("p", {
          className: "t-lead-airy",
          style: {
            color: "var(--ink-muted-80)",
            maxWidth: 620,
            margin: "0 auto var(--space-xl)"
          }
        }, "Desk, dock or wall \u2014 the jacket and rating are identical across all three."), /*#__PURE__*/React.createElement("div", {
          style: {
            display: "flex",
            gap: "var(--space-sm)",
            justifyContent: "center",
            flexWrap: "wrap"
          }
        }, /*#__PURE__*/React.createElement(ConfiguratorChip, {
          label: "1 m",
          delta: "\u20AC19"
        }), /*#__PURE__*/React.createElement(ConfiguratorChip, {
          label: "2 m",
          delta: "\u20AC25",
          selected: true
        }), /*#__PURE__*/React.createElement(ConfiguratorChip, {
          label: "3 m",
          delta: "\u20AC31"
        })), /*#__PURE__*/React.createElement("div", {
          style: {
            marginTop: "var(--space-xl)"
          }
        }, /*#__PURE__*/React.createElement(Button, {
          variant: "primary",
          onClick: onBuy
        }, "Buy USB-C Pro"))));
      }
      function SustainabilityScreen() {
        return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(SubNav, {
          category: "Sustainability",
          links: ["Report 2026", "Materials", "Packaging"],
          active: "Report 2026",
          cta: "Download PDF"
        }), /*#__PURE__*/React.createElement("section", {
          style: {
            background: "var(--surface-tile-1)",
            color: "var(--on-dark)",
            padding: "var(--space-section) 22px",
            textAlign: "center"
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            maxWidth: "var(--container-text)",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: "var(--space-lg)",
            alignItems: "center"
          }
        }, /*#__PURE__*/React.createElement("div", {
          className: "t-caption-strong",
          style: {
            color: "var(--on-dark-muted)"
          }
        }, "Px Kabel 2030"), /*#__PURE__*/React.createElement("h1", {
          className: "t-display-lg"
        }, "No virgin copper. No plastic box. No exceptions."), /*#__PURE__*/React.createElement("p", {
          className: "t-lead-airy",
          style: {
            color: "var(--on-dark-muted)"
          }
        }, "We publish the mass of every material in every cable we ship \u2014 copper, tin, nylon, paper \u2014 and the share of it that came from a previous life."), /*#__PURE__*/React.createElement(Button, {
          variant: "primary"
        }, "Read the 2026 report"), /*#__PURE__*/React.createElement("div", {
          style: {
            width: "min(100%, 900px)",
            marginTop: "var(--space-xl)"
          }
        }, /*#__PURE__*/React.createElement(ProductShot, {
          onDark: true,
          ratio: "21 / 9",
          label: "Atmospheric photography \u2014 recycling facility, cool tone",
          shadow: false
        })))), /*#__PURE__*/React.createElement("section", {
          style: {
            background: "var(--canvas)",
            padding: "var(--space-section) 22px"
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            maxWidth: "var(--container-text)",
            margin: "0 auto",
            display: "grid",
            gap: "var(--space-xxl)"
          }
        }, [["Materials", "92% of the copper in a Px Kabel cable is reclaimed from decommissioned industrial wiring. The braid is spun from post-consumer nylon."], ["Packaging", "Moulded paper pulp, printed with water-based ink. We removed the last plastic clamshell from our catalogue in March 2024."], ["Transport", "Sea freight by default. Air freight is used for warranty replacements only, and reported separately."]].map(([h, b]) => /*#__PURE__*/React.createElement("div", {
          key: h
        }, /*#__PURE__*/React.createElement("h3", {
          className: "t-display-md",
          style: {
            marginBottom: "var(--space-xs)"
          }
        }, h), /*#__PURE__*/React.createElement("p", {
          className: "t-body",
          style: {
            color: "var(--ink-muted-80)"
          }
        }, b), /*#__PURE__*/React.createElement("div", {
          style: {
            marginTop: "var(--space-sm)"
          }
        }, /*#__PURE__*/React.createElement(TextLink, {
          chevron: true
        }, "Method and data")))))));
      }
      Object.assign(window, {
        ProductScreen,
        SustainabilityScreen
      });
    })();
  } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/ProductScreen.jsx", error: String((e && e.message) || e) }); }

  // ui_kits/store/CatalogScreen.jsx
  try {
    (() => {
      const {
        GlobalNav,
        SubNav,
        Footer,
        StoreCard,
        SearchInput,
        Button,
        TextLink,
        Icon,
        ProductShot
      } = window.PxKabelDesignSystem_4b5399;
      const CATALOG = [{
        id: "usbc-pro",
        name: "USB-C Pro",
        note: "240 W · 40 Gb/s · braided",
        price: "€25",
        badge: "New",
        cat: "USB-C"
      }, {
        id: "usbc-charge",
        name: "USB-C Charge",
        note: "140 W · 480 Mb/s",
        price: "€15",
        cat: "USB-C"
      }, {
        id: "usbc-right",
        name: "USB-C Right-angle",
        note: "100 W · 10 Gb/s",
        price: "€19",
        cat: "USB-C"
      }, {
        id: "hdmi-21b",
        name: "HDMI 2.1b",
        note: "8K60 · 48 Gb/s",
        price: "€29",
        cat: "HDMI"
      }, {
        id: "hdmi-slim",
        name: "HDMI Slim",
        note: "4K120 · 3.5 mm profile",
        price: "€22",
        cat: "HDMI"
      }, {
        id: "cat6a",
        name: "Ethernet Cat 6a",
        note: "10 Gb/s · shielded",
        price: "€12",
        cat: "Ethernet"
      }, {
        id: "cat8",
        name: "Ethernet Cat 8",
        note: "40 Gb/s · S/FTP",
        price: "€24",
        badge: "New",
        cat: "Ethernet"
      }, {
        id: "audio-mini",
        name: "Audio Kabel 3.5 mm",
        note: "Oxygen-free copper",
        price: "€9",
        cat: "Audio"
      }, {
        id: "audio-xlr",
        name: "Audio Kabel XLR",
        note: "Balanced · 6 m",
        price: "€27",
        cat: "Audio"
      }, {
        id: "adapter-c-a",
        name: "USB-C to A Adapter",
        note: "10 Gb/s",
        price: "€11",
        cat: "Adapters"
      }];
      const CATEGORIES = ["All", "USB-C", "HDMI", "Ethernet", "Audio", "Adapters"];
      function StoreChrome({
        bag,
        onNavigate,
        section,
        children
      }) {
        return /*#__PURE__*/React.createElement("div", {
          style: {
            background: "var(--canvas-parchment)",
            minHeight: "100%"
          }
        }, /*#__PURE__*/React.createElement(GlobalNav, {
          items: ["Store", "USB-C", "HDMI", "Ethernet", "Support"],
          active: section,
          onNavigate: onNavigate,
          bagCount: bag
        }), children, /*#__PURE__*/React.createElement(Footer, {
          columns: [{
            title: "Shop",
            items: ["USB-C", "HDMI", "Ethernet", "Audio"]
          }, {
            title: "Order",
            items: ["Shipping", "Returns", "Track order"]
          }, {
            title: "Support",
            items: ["Warranty", "Compatibility", "Contact"]
          }],
          legal: "Copyright \xA9 2026 Px Kabel GmbH. Prices include VAT. Free shipping over \u20AC40.",
          links: ["Privacy", "Terms"]
        }));
      }
      function CatalogScreen({
        onOpen,
        onAdd
      }) {
        const [q, setQ] = React.useState("");
        const [cat, setCat] = React.useState("All");
        const rows = CATALOG.filter(p => (cat === "All" || p.cat === cat) && (p.name + p.note).toLowerCase().includes(q.toLowerCase()));
        return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(SubNav, {
          category: "Store",
          links: ["Orders", "Trade", "Help"],
          cta: "Bag",
          onCta: () => onOpen("bag")
        }), /*#__PURE__*/React.createElement("section", {
          style: {
            background: "var(--canvas)",
            padding: "var(--space-xxl) 22px var(--space-xl)"
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            maxWidth: "var(--container-grid)",
            margin: "0 auto"
          }
        }, /*#__PURE__*/React.createElement("h1", {
          className: "t-display-lg",
          style: {
            marginBottom: "var(--space-md)"
          }
        }, "Store"), /*#__PURE__*/React.createElement("p", {
          className: "t-lead",
          style: {
            color: "var(--ink-muted-48)",
            marginBottom: "var(--space-xl)"
          }
        }, "Every cable we make, in every length we make it."), /*#__PURE__*/React.createElement("div", {
          style: {
            display: "flex",
            gap: "var(--space-md)",
            alignItems: "center",
            flexWrap: "wrap"
          }
        }, /*#__PURE__*/React.createElement(SearchInput, {
          value: q,
          onChange: e => setQ(e.target.value),
          width: 360,
          placeholder: "Search cables"
        }), /*#__PURE__*/React.createElement("div", {
          style: {
            display: "flex",
            gap: "var(--space-xs)",
            flexWrap: "wrap"
          }
        }, CATEGORIES.map(c => /*#__PURE__*/React.createElement("button", {
          key: c,
          onClick: () => setCat(c),
          className: "t-caption",
          style: {
            padding: "8px 14px",
            borderRadius: "var(--radius-pill)",
            cursor: "pointer",
            background: cat === c ? "var(--ink)" : "var(--canvas)",
            color: cat === c ? "var(--on-dark)" : "var(--ink-muted-80)",
            border: cat === c ? "1px solid var(--ink)" : "1px solid var(--hairline)"
          }
        }, c)))))), /*#__PURE__*/React.createElement("section", {
          style: {
            background: "var(--canvas-parchment)",
            padding: "var(--space-xl) 22px var(--space-section)"
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            maxWidth: "var(--container-grid)",
            margin: "0 auto"
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(238px, 1fr))",
            gap: "var(--gutter-grid)"
          }
        }, rows.map(p => /*#__PURE__*/React.createElement(StoreCard, {
          key: p.id,
          name: p.name,
          note: p.note,
          price: p.price,
          badge: p.badge,
          link: "Buy",
          secondary: "Details",
          onClick: () => onOpen(p.id)
        }))), rows.length === 0 ? /*#__PURE__*/React.createElement("p", {
          className: "t-body",
          style: {
            color: "var(--ink-muted-48)",
            padding: "var(--space-xxl) 0"
          }
        }, "No cables match \u201C", q, "\u201D.") : null, /*#__PURE__*/React.createElement("div", {
          style: {
            marginTop: "var(--space-section)",
            display: "flex",
            gap: "var(--gutter-grid)"
          }
        }, [["truck", "Free shipping over €40", "Delivered in 2–4 working days."], ["shield-check", "Five-year warranty", "Registered automatically with your order."], ["recycle", "Return the old one", "We recycle any brand of cable, free."]].map(([icon, h, b]) => /*#__PURE__*/React.createElement("div", {
          key: h,
          style: {
            flex: 1,
            background: "var(--canvas)",
            border: "1px solid var(--hairline)",
            borderRadius: "var(--radius-lg)",
            padding: "var(--card-padding)",
            color: "var(--ink)"
          }
        }, /*#__PURE__*/React.createElement(Icon, {
          name: icon,
          size: 20
        }), /*#__PURE__*/React.createElement("div", {
          className: "t-body-strong",
          style: {
            marginTop: "var(--space-xs)"
          }
        }, h), /*#__PURE__*/React.createElement("div", {
          className: "t-caption",
          style: {
            color: "var(--ink-muted-48)"
          }
        }, b), /*#__PURE__*/React.createElement("div", {
          style: {
            marginTop: "var(--space-xs)"
          }
        }, /*#__PURE__*/React.createElement(TextLink, {
          size: "caption",
          chevron: true
        }, "Learn more"))))))));
      }
      Object.assign(window, {
        StoreChrome,
        CatalogScreen,
        CATALOG
      });
    })();
  } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/store/CatalogScreen.jsx", error: String((e && e.message) || e) }); }

  // ui_kits/store/ConfiguratorScreen.jsx
  try {
    (() => {
      const {
        SubNav,
        StickyBar,
        ConfiguratorChip,
        ProductShot,
        Button,
        TextLink,
        Icon,
        IconButton
      } = window.PxKabelDesignSystem_4b5399;
      const LENGTHS = [{
        label: "1 m",
        add: 0
      }, {
        label: "2 m",
        add: 6
      }, {
        label: "3 m",
        add: 12
      }];
      const COLORS = [{
        label: "Graphite",
        thumb: "#3a3a3c"
      }, {
        label: "Chalk",
        thumb: "#f2f2f4"
      }, {
        label: "Cobalt",
        thumb: "#0066cc"
      }];
      const ENDS = [{
        label: "C to C",
        add: 0
      }, {
        label: "C to A",
        add: 2
      }, {
        label: "C to Lightning",
        add: 4
      }];
      function ConfiguratorScreen({
        product,
        onAdd,
        onBack
      }) {
        const [len, setLen] = React.useState(1);
        const [color, setColor] = React.useState(0);
        const [ends, setEnds] = React.useState(0);
        const [shot, setShot] = React.useState(0);
        const base = 19;
        const total = (base + LENGTHS[len].add + ENDS[ends].add).toFixed(2);
        const summary = `${product} · ${LENGTHS[len].label} · ${COLORS[color].label} · ${ENDS[ends].label}`;
        return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(SubNav, {
          category: product,
          links: ["Overview", "Specs", "Compare"],
          active: "Overview",
          price: `€${total}`,
          cta: "Add to Bag",
          onCta: () => onAdd(summary)
        }), /*#__PURE__*/React.createElement("section", {
          style: {
            background: "var(--canvas)",
            padding: "var(--space-xxl) 22px var(--space-section)"
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            maxWidth: "var(--container-grid)",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1.1fr 1fr",
            gap: "var(--space-xxl)",
            alignItems: "start"
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            position: "sticky",
            top: 76
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            position: "relative"
          }
        }, /*#__PURE__*/React.createElement(ProductShot, {
          ratio: "1 / 1",
          label: `${COLORS[color].label} · view ${shot + 1}`
        }), /*#__PURE__*/React.createElement("div", {
          style: {
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 var(--space-md)"
          }
        }, /*#__PURE__*/React.createElement(IconButton, {
          icon: "chevron-left",
          label: "Previous view",
          onClick: () => setShot(s => (s + 2) % 3)
        }), /*#__PURE__*/React.createElement(IconButton, {
          icon: "chevron-right",
          label: "Next view",
          onClick: () => setShot(s => (s + 1) % 3)
        }))), /*#__PURE__*/React.createElement("div", {
          style: {
            display: "flex",
            gap: "var(--space-xs)",
            justifyContent: "center",
            marginTop: "var(--space-md)"
          }
        }, [0, 1, 2].map(i => /*#__PURE__*/React.createElement("button", {
          key: i,
          onClick: () => setShot(i),
          "aria-label": `View ${i + 1}`,
          style: {
            width: 44,
            height: 44,
            borderRadius: "var(--radius-sm)",
            background: "var(--canvas-parchment)",
            border: i === shot ? "2px solid var(--action-blue-focus)" : "1px solid var(--hairline)",
            cursor: "pointer"
          }
        })))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
          className: "t-caption-strong",
          style: {
            color: "var(--action-blue)"
          }
        }, "New"), /*#__PURE__*/React.createElement("h1", {
          className: "t-display-md",
          style: {
            margin: "var(--space-xxs) 0 var(--space-xs)"
          }
        }, "Buy ", product), /*#__PURE__*/React.createElement("p", {
          className: "t-body",
          style: {
            color: "var(--ink-muted-80)",
            marginBottom: "var(--space-xl)"
          }
        }, "240 W of power and 40 Gb/s of data, at the same time. Five-year warranty."), [["Length", LENGTHS, len, setLen], ["Jacket", COLORS, color, setColor], ["Connectors", ENDS, ends, setEnds]].map(([title, opts, sel, set]) => /*#__PURE__*/React.createElement("div", {
          key: title,
          style: {
            marginBottom: "var(--space-xl)"
          }
        }, /*#__PURE__*/React.createElement("h3", {
          className: "t-tagline",
          style: {
            marginBottom: "var(--space-sm)"
          }
        }, title), /*#__PURE__*/React.createElement("div", {
          style: {
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0,1fr))",
            gap: "var(--space-sm)"
          }
        }, opts.map((o, i) => /*#__PURE__*/React.createElement(ConfiguratorChip, {
          key: o.label,
          label: o.label,
          thumb: o.thumb,
          delta: o.add ? `+€${o.add}` : o.add === 0 ? "Included" : undefined,
          selected: sel === i,
          onClick: () => set(i)
        }))))), /*#__PURE__*/React.createElement("div", {
          style: {
            borderTop: "1px solid var(--hairline)",
            paddingTop: "var(--space-md)",
            display: "flex",
            flexDirection: "column",
            gap: "var(--space-xs)"
          }
        }, /*#__PURE__*/React.createElement("div", {
          className: "t-body"
        }, "\u20AC", total, " ", /*#__PURE__*/React.createElement("span", {
          style: {
            color: "var(--ink-muted-48)"
          }
        }, "or \u20AC", (total / 12).toFixed(2), "/mo. for 12 mo.")), /*#__PURE__*/React.createElement("div", {
          className: "t-caption",
          style: {
            color: "var(--ink-muted-48)",
            display: "flex",
            gap: 6,
            alignItems: "center"
          }
        }, /*#__PURE__*/React.createElement(Icon, {
          name: "truck",
          size: 14
        }), "In stock \u2014 free delivery Thursday"), /*#__PURE__*/React.createElement("div", {
          style: {
            marginTop: "var(--space-sm)",
            display: "flex",
            gap: "var(--space-sm)",
            alignItems: "center"
          }
        }, /*#__PURE__*/React.createElement(Button, {
          variant: "primary",
          onClick: () => onAdd(summary)
        }, "Add to Bag"), /*#__PURE__*/React.createElement(TextLink, {
          chevron: true,
          onClick: onBack
        }, "Back to store")))))), /*#__PURE__*/React.createElement(StickyBar, {
          summary: summary,
          price: `€${total}`,
          cta: "Add to Bag",
          onCta: () => onAdd(summary)
        }));
      }
      function BagScreen({
        items,
        onRemove,
        onBack
      }) {
        const total = items.length * 25;
        return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(SubNav, {
          category: "Bag",
          links: ["Store", "Orders"],
          cta: "Check Out"
        }), /*#__PURE__*/React.createElement("section", {
          style: {
            background: "var(--canvas)",
            padding: "var(--space-xxl) 22px var(--space-section)",
            minHeight: 420
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            maxWidth: "var(--container-text)",
            margin: "0 auto"
          }
        }, /*#__PURE__*/React.createElement("h1", {
          className: "t-display-md",
          style: {
            marginBottom: "var(--space-lg)"
          }
        }, items.length ? `Your bag total is €${total}.00` : "Your bag is empty."), items.length === 0 ? /*#__PURE__*/React.createElement(TextLink, {
          chevron: true,
          onClick: onBack
        }, "Shop cables") : /*#__PURE__*/React.createElement(React.Fragment, null, items.map((it, i) => /*#__PURE__*/React.createElement("div", {
          key: i,
          style: {
            display: "flex",
            gap: "var(--space-lg)",
            alignItems: "center",
            padding: "var(--space-lg) 0",
            borderTop: "1px solid var(--hairline)"
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            width: 96
          }
        }, /*#__PURE__*/React.createElement(ProductShot, {
          ratio: "1 / 1",
          radius: "var(--radius-sm)",
          shadow: false,
          label: "1:1"
        })), /*#__PURE__*/React.createElement("div", {
          style: {
            flex: 1
          }
        }, /*#__PURE__*/React.createElement("div", {
          className: "t-body-strong"
        }, it.split(" · ")[0]), /*#__PURE__*/React.createElement("div", {
          className: "t-caption",
          style: {
            color: "var(--ink-muted-48)"
          }
        }, it), /*#__PURE__*/React.createElement("div", {
          style: {
            marginTop: 6
          }
        }, /*#__PURE__*/React.createElement(TextLink, {
          size: "caption",
          onClick: () => onRemove(i)
        }, "Remove"))), /*#__PURE__*/React.createElement("div", {
          className: "t-body"
        }, "\u20AC25.00"))), /*#__PURE__*/React.createElement("div", {
          style: {
            borderTop: "1px solid var(--hairline)",
            marginTop: "var(--space-lg)",
            paddingTop: "var(--space-lg)",
            display: "flex",
            justifyContent: "flex-end",
            gap: "var(--space-md)",
            alignItems: "center"
          }
        }, /*#__PURE__*/React.createElement("span", {
          className: "t-body",
          style: {
            color: "var(--ink-muted-48)"
          }
        }, "Free shipping included"), /*#__PURE__*/React.createElement(Button, {
          variant: "primary"
        }, "Check Out"))))));
      }
      Object.assign(window, {
        ConfiguratorScreen,
        BagScreen
      });
    })();
  } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/store/ConfiguratorScreen.jsx", error: String((e && e.message) || e) }); }

  __ds_ns.Wordmark = __ds_scope.Wordmark;

  __ds_ns.ConfiguratorChip = __ds_scope.ConfiguratorChip;

  __ds_ns.ProductShot = __ds_scope.ProductShot;

  __ds_ns.SearchInput = __ds_scope.SearchInput;

  __ds_ns.StickyBar = __ds_scope.StickyBar;

  __ds_ns.StoreCard = __ds_scope.StoreCard;

  __ds_ns.Button = __ds_scope.Button;

  __ds_ns.ICON_BASE = __ds_scope.ICON_BASE;

  __ds_ns.Icon = __ds_scope.Icon;

  __ds_ns.IconButton = __ds_scope.IconButton;

  __ds_ns.TextLink = __ds_scope.TextLink;

  __ds_ns.Footer = __ds_scope.Footer;

  __ds_ns.GlobalNav = __ds_scope.GlobalNav;

  __ds_ns.SubNav = __ds_scope.SubNav;

  __ds_ns.ProductTile = __ds_scope.ProductTile;

  __ds_ns.QuoteCard = __ds_scope.QuoteCard;

})();
