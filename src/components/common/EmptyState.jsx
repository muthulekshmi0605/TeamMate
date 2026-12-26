import { jsx, jsxs } from "react/jsx-runtime";
import { Button } from "./Button";
const EmptyState = ({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  className = ""
}) => {
  return /* @__PURE__ */ jsxs(
    "div",
    {
      className: `flex flex-col items-center justify-center text-center p-8 bg-white/90 backdrop-blur-md border border-dashed border-purple-200/80 rounded-2xl shadow-lg shadow-purple-950/5 ${className}`,
      children: [
        icon && /* @__PURE__ */ jsx("div", { className: "w-12 h-12 flex items-center justify-center rounded-2xl bg-purple-50 text-purple-600 mb-3 border border-purple-100 shadow-xs", children: icon }),
        /* @__PURE__ */ jsx("h3", { className: "text-sm font-bold text-slate-900", children: title }),
        /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-500 max-w-sm mt-1 mb-4 leading-relaxed", children: description }),
        actionLabel && onAction && /* @__PURE__ */ jsx(Button, { size: "sm", variant: "primary", onClick: onAction, children: actionLabel })
      ]
    }
  );
};
export {
  EmptyState
};
