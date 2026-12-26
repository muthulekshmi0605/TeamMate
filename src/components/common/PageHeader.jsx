import { jsx, jsxs } from "react/jsx-runtime";
import React from "react";
const PageHeader = ({
  title,
  description,
  breadcrumbs,
  action
}) => {
  return /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      breadcrumbs && breadcrumbs.length > 0 && /* @__PURE__ */ jsx("nav", { className: "flex items-center gap-1.5 text-xs text-purple-300/80 mb-1.5", "aria-label": "Breadcrumb", children: breadcrumbs.map((b, idx) => /* @__PURE__ */ jsxs(React.Fragment, { children: [
        idx > 0 && /* @__PURE__ */ jsx("span", { className: "text-purple-400/50", children: "/" }),
        b.href ? /* @__PURE__ */ jsx("a", { href: b.href, className: "hover:text-white transition-colors", children: b.label }) : /* @__PURE__ */ jsx("span", { className: "text-white font-semibold", children: b.label })
      ] }, idx)) }),
      /* @__PURE__ */ jsx("h1", { className: "text-xl sm:text-2xl font-extrabold tracking-tight text-white drop-shadow-sm", children: title }),
      description && /* @__PURE__ */ jsx("p", { className: "text-xs sm:text-sm text-purple-200/90 mt-1 max-w-2xl font-medium leading-relaxed", children: description })
    ] }),
    action && /* @__PURE__ */ jsx("div", { className: "shrink-0 flex items-center gap-2", children: action })
  ] });
};
export {
  PageHeader
};
