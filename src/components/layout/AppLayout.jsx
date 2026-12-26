import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Navbar } from "./Navbar";
import { CosmicWaveBackground } from "./CosmicWaveBackground";
const AppLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen relative flex flex-col antialiased selection:bg-purple-500 selection:text-white overflow-x-hidden bg-[#100726]", children: [
    /* @__PURE__ */ jsx(CosmicWaveBackground, {}),
    /* @__PURE__ */ jsx(Sidebar, { isOpen: isSidebarOpen, onClose: () => setIsSidebarOpen(false) }),
    /* @__PURE__ */ jsx("div", { className: "relative z-10 flex-1 flex flex-col lg:pl-68 transition-all duration-300", children: /* @__PURE__ */ jsxs("div", { className: "p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6", children: [
      /* @__PURE__ */ jsx(
        Navbar,
        {
          isSidebarOpen,
          onToggleSidebar: () => setIsSidebarOpen(!isSidebarOpen)
        }
      ),
      /* @__PURE__ */ jsx("main", { className: "w-full", children: /* @__PURE__ */ jsx(Outlet, {}) })
    ] }) })
  ] });
};
export {
  AppLayout
};
