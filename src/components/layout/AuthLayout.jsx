import { jsx, jsxs } from "react/jsx-runtime";
import { Outlet, Link } from "react-router-dom";
import { CosmicWaveBackground } from "./CosmicWaveBackground";
const AuthLayout = () => {
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen relative flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-[#100726] overflow-hidden", children: [
    /* @__PURE__ */ jsx(CosmicWaveBackground, {}),
    /* @__PURE__ */ jsxs("div", { className: "relative z-10 sm:mx-auto sm:w-full sm:max-w-md text-center", children: [
      /* @__PURE__ */ jsxs(Link, { to: "/", className: "inline-flex items-center gap-3", children: [
        /* @__PURE__ */ jsx("div", { className: "w-11 h-11 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 flex items-center justify-center text-white font-extrabold shadow-lg shadow-purple-600/40", children: /* @__PURE__ */ jsx("span", { className: "text-xl", children: "SC" }) }),
        /* @__PURE__ */ jsx("span", { className: "font-extrabold text-white text-2xl tracking-tight drop-shadow-sm", children: "Teammate" })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "mt-2 text-xs sm:text-sm text-purple-200/80 font-medium", children: "Find the Right People. Build Better Projects." })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "relative z-10 mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4 sm:px-0", children: [
      /* @__PURE__ */ jsx("div", { className: "bg-white/95 backdrop-blur-xl py-8 px-6 sm:px-10 border border-white/80 rounded-3xl shadow-2xl shadow-purple-950/30", children: /* @__PURE__ */ jsx(Outlet, {}) }),
      /* @__PURE__ */ jsx("div", { className: "mt-6 text-center", children: /* @__PURE__ */ jsx("p", { className: "text-2xs text-purple-300/60 font-mono", children: "Final-Year Project Frontend Prototype \xB7 Academic Term 2026-2027" }) })
    ] })
  ] });
};
export {
  AuthLayout
};
