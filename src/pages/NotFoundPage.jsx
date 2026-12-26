import { jsx, jsxs } from "react/jsx-runtime";
import { Link } from "react-router-dom";
import { Button } from "../components/common/Button";
import { ArrowLeft, Compass } from "lucide-react";
const NotFoundPage = () => {
  return /* @__PURE__ */ jsxs("div", { className: "min-h-[70vh] flex flex-col items-center justify-center text-center px-4", children: [
    /* @__PURE__ */ jsx("div", { className: "w-16 h-16 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mb-4 shadow-xs", children: /* @__PURE__ */ jsx(Compass, { className: "w-8 h-8" }) }),
    /* @__PURE__ */ jsx("span", { className: "font-mono text-xs font-bold text-indigo-600 uppercase tracking-widest", children: "404 Not Found" }),
    /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold text-slate-900 mt-2 mb-2", children: "Workspace Page Not Found" }),
    /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-500 max-w-sm mb-6 leading-relaxed", children: "The project, member profile, or workspace page you were looking for doesn't exist or has moved." }),
    /* @__PURE__ */ jsx(Link, { to: "/dashboard", children: /* @__PURE__ */ jsx(Button, { size: "sm", icon: /* @__PURE__ */ jsx(ArrowLeft, { className: "w-4 h-4" }), children: "Return to Dashboard" }) })
  ] });
};
export {
  NotFoundPage
};
