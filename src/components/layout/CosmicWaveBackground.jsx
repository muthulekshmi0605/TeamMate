import { jsx, jsxs } from "react/jsx-runtime";
const CosmicWaveBackground = () => {
  return /* @__PURE__ */ jsxs("div", { className: "fixed inset-0 pointer-events-none z-0 overflow-hidden select-none", children: [
    /* @__PURE__ */ jsx(
      "div",
      {
        className: "absolute inset-0",
        style: {
          background: `
            radial-gradient(circle at 10% 15%, rgba(99, 102, 241, 0.40) 0%, transparent 45%),
            radial-gradient(circle at 90% 20%, rgba(217, 70, 239, 0.35) 0%, transparent 45%),
            radial-gradient(circle at 50% 90%, rgba(147, 51, 234, 0.40) 0%, transparent 55%),
            radial-gradient(circle at 85% 85%, rgba(6, 182, 212, 0.25) 0%, transparent 50%),
            linear-gradient(135deg, #0e0521 0%, #170932 25%, #29104e 50%, #1c0a3a 75%, #0b031c 100%)
          `
        }
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "absolute inset-0 overflow-hidden", children: [
      /* @__PURE__ */ jsx(
        "div",
        {
          className: "absolute -top-24 -left-20 w-[480px] h-[480px] rounded-full opacity-60 filter blur-3xl animate-blob-1",
          style: {
            background: "radial-gradient(circle at 40% 40%, rgba(139, 92, 246, 0.8) 0%, rgba(79, 70, 229, 0.6) 50%, rgba(36, 20, 78, 0) 75%)"
          }
        }
      ),
      /* @__PURE__ */ jsx(
        "div",
        {
          className: "absolute -top-16 -right-24 w-[520px] h-[520px] rounded-full opacity-55 filter blur-3xl animate-blob-2",
          style: {
            background: "radial-gradient(circle at 40% 40%, rgba(236, 72, 153, 0.75) 0%, rgba(217, 70, 239, 0.5) 45%, rgba(76, 29, 149, 0) 75%)"
          }
        }
      ),
      /* @__PURE__ */ jsx(
        "div",
        {
          className: "absolute top-[40%] right-[10%] w-[420px] h-[420px] rounded-full opacity-45 filter blur-3xl animate-blob-3",
          style: {
            background: "radial-gradient(circle at 35% 35%, rgba(6, 182, 212, 0.65) 0%, rgba(59, 130, 246, 0.45) 50%, rgba(16, 7, 38, 0) 80%)"
          }
        }
      ),
      /* @__PURE__ */ jsx(
        "div",
        {
          className: "absolute -bottom-24 -left-16 w-[560px] h-[560px] rounded-full opacity-50 filter blur-3xl animate-blob-2",
          style: {
            background: "radial-gradient(circle at 45% 45%, rgba(168, 85, 247, 0.7) 0%, rgba(245, 158, 11, 0.25) 40%, rgba(14, 5, 33, 0) 75%)"
          }
        }
      ),
      /* @__PURE__ */ jsx(
        "div",
        {
          className: "absolute -bottom-32 -right-24 w-[600px] h-[600px] rounded-full opacity-55 filter blur-3xl animate-blob-1",
          style: {
            background: "radial-gradient(circle at 40% 40%, rgba(124, 58, 237, 0.75) 0%, rgba(236, 72, 153, 0.35) 50%, rgba(11, 3, 28, 0) 80%)"
          }
        }
      )
    ] }),
    /* @__PURE__ */ jsxs(
      "svg",
      {
        className: "absolute inset-0 w-full h-full opacity-60",
        preserveAspectRatio: "none",
        viewBox: "0 0 1440 900",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        children: [
          /* @__PURE__ */ jsxs("defs", { children: [
            /* @__PURE__ */ jsxs("linearGradient", { id: "waveGrad1", x1: "0%", y1: "0%", x2: "100%", y2: "100%", children: [
              /* @__PURE__ */ jsx("stop", { offset: "0%", stopColor: "#4c1d95", stopOpacity: "0.8" }),
              /* @__PURE__ */ jsx("stop", { offset: "40%", stopColor: "#8b5cf6", stopOpacity: "0.6" }),
              /* @__PURE__ */ jsx("stop", { offset: "70%", stopColor: "#d946ef", stopOpacity: "0.7" }),
              /* @__PURE__ */ jsx("stop", { offset: "100%", stopColor: "#ec4899", stopOpacity: "0.4" })
            ] }),
            /* @__PURE__ */ jsxs("linearGradient", { id: "waveGrad2", x1: "100%", y1: "0%", x2: "0%", y2: "100%", children: [
              /* @__PURE__ */ jsx("stop", { offset: "0%", stopColor: "#3b82f6", stopOpacity: "0.6" }),
              /* @__PURE__ */ jsx("stop", { offset: "50%", stopColor: "#a855f7", stopOpacity: "0.5" }),
              /* @__PURE__ */ jsx("stop", { offset: "100%", stopColor: "#1e1b4b", stopOpacity: "0.8" })
            ] }),
            /* @__PURE__ */ jsxs("linearGradient", { id: "waveGrad3", x1: "0%", y1: "50%", x2: "100%", y2: "50%", children: [
              /* @__PURE__ */ jsx("stop", { offset: "0%", stopColor: "#f43f5e", stopOpacity: "0.3" }),
              /* @__PURE__ */ jsx("stop", { offset: "50%", stopColor: "#fb923c", stopOpacity: "0.35" }),
              /* @__PURE__ */ jsx("stop", { offset: "100%", stopColor: "#c084fc", stopOpacity: "0.2" })
            ] }),
            /* @__PURE__ */ jsxs("linearGradient", { id: "strokeNeon", x1: "0%", y1: "0%", x2: "100%", y2: "100%", children: [
              /* @__PURE__ */ jsx("stop", { offset: "0%", stopColor: "#c084fc" }),
              /* @__PURE__ */ jsx("stop", { offset: "50%", stopColor: "#f472b6" }),
              /* @__PURE__ */ jsx("stop", { offset: "100%", stopColor: "#60a5fa" })
            ] }),
            /* @__PURE__ */ jsx("filter", { id: "waveBlur", x: "-10%", y: "-10%", width: "120%", height: "120%", children: /* @__PURE__ */ jsx("feGaussianBlur", { stdDeviation: "14" }) })
          ] }),
          /* @__PURE__ */ jsx(
            "path",
            {
              d: "M-100 250 C200 400, 450 100, 850 350 C1250 600, 1400 300, 1600 450 L1600 950 L-100 950 Z",
              fill: "url(#waveGrad1)",
              filter: "url(#waveBlur)",
              opacity: "0.45"
            }
          ),
          /* @__PURE__ */ jsx(
            "path",
            {
              d: "M-50 450 C300 650, 600 300, 1000 550 C1300 700, 1450 500, 1550 600 L1550 950 L-50 950 Z",
              fill: "url(#waveGrad2)",
              opacity: "0.55"
            }
          ),
          /* @__PURE__ */ jsx(
            "path",
            {
              d: "M-50 320 C350 480, 700 180, 1100 380 C1350 500, 1480 340, 1550 390",
              stroke: "url(#strokeNeon)",
              strokeWidth: "3.5",
              strokeLinecap: "round",
              opacity: "0.7"
            }
          ),
          /* @__PURE__ */ jsx(
            "path",
            {
              d: "M-100 750 C250 580, 650 820, 1050 680 C1300 590, 1450 720, 1550 690 L1550 950 L-100 950 Z",
              fill: "url(#waveGrad3)",
              opacity: "0.35"
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsx(
      "div",
      {
        className: "absolute -top-12 -left-12 w-64 h-64 sm:w-72 sm:h-72 rounded-full animate-float-slow",
        style: {
          background: "radial-gradient(circle at 35% 30%, #f5d0fe 0%, #c084fc 35%, #7e22ce 70%, #2e0854 100%)",
          boxShadow: "0 25px 50px -10px rgba(126, 34, 206, 0.5), inset -12px -12px 30px rgba(0, 0, 0, 0.55)"
        }
      }
    ),
    /* @__PURE__ */ jsx(
      "div",
      {
        className: "absolute top-36 left-48 w-14 h-14 rounded-full animate-float-reverse opacity-90",
        style: {
          background: "radial-gradient(circle at 35% 30%, #e0e7ff 0%, #818cf8 45%, #4338ca 80%, #1e1b4b 100%)",
          boxShadow: "0 12px 25px rgba(99, 102, 241, 0.6), inset -4px -4px 10px rgba(0, 0, 0, 0.4)"
        }
      }
    ),
    /* @__PURE__ */ jsx(
      "div",
      {
        className: "absolute top-[48%] -left-6 w-24 h-24 rounded-full animate-float-slow opacity-85",
        style: {
          background: "radial-gradient(circle at 35% 30%, #fce7f3 0%, #f472b6 40%, #db2777 75%, #500724 100%)",
          boxShadow: "0 20px 35px rgba(236, 72, 153, 0.45), inset -6px -6px 15px rgba(0, 0, 0, 0.4)"
        }
      }
    ),
    /* @__PURE__ */ jsx(
      "div",
      {
        className: "absolute top-[46%] right-8 sm:right-16 w-24 h-24 sm:w-28 sm:h-28 rounded-full animate-float-slow opacity-85",
        style: {
          background: "radial-gradient(circle at 35% 30%, #fed7aa 0%, #fb7185 45%, #e11d48 80%, #4c0519 100%)",
          boxShadow: "0 20px 40px rgba(244, 63, 94, 0.45), inset -8px -8px 18px rgba(0, 0, 0, 0.45)"
        }
      }
    ),
    /* @__PURE__ */ jsx(
      "div",
      {
        className: "absolute -bottom-20 -right-20 w-80 h-80 sm:w-96 sm:h-96 rounded-full animate-float-reverse opacity-80",
        style: {
          background: "radial-gradient(circle at 35% 30%, #e9d5ff 0%, #a855f7 40%, #6b21a8 75%, #1e053a 100%)",
          boxShadow: "0 35px 70px rgba(147, 51, 234, 0.5), inset -16px -16px 35px rgba(0, 0, 0, 0.6)"
        }
      }
    ),
    /* @__PURE__ */ jsx(
      "div",
      {
        className: "absolute top-[28%] right-[22%] w-5 h-5 rounded-full animate-float-slow opacity-75",
        style: {
          background: "radial-gradient(circle at 35% 35%, #ffffff 0%, #f472b6 60%, #be185d 100%)",
          boxShadow: "0 0 12px rgba(244, 114, 182, 0.8)"
        }
      }
    ),
    /* @__PURE__ */ jsx(
      "div",
      {
        className: "absolute bottom-[32%] left-[28%] w-4 h-4 rounded-full animate-float-reverse opacity-70",
        style: {
          background: "radial-gradient(circle at 35% 35%, #ffffff 0%, #a78bfa 60%, #5b21b6 100%)",
          boxShadow: "0 0 10px rgba(167, 139, 250, 0.8)"
        }
      }
    ),
    /* @__PURE__ */ jsx("div", { className: "absolute top-16 right-20 sm:right-28 animate-float-reverse opacity-90 hidden lg:block transform -rotate-12", children: /* @__PURE__ */ jsxs("svg", { width: "84", height: "84", viewBox: "0 0 100 100", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [
      /* @__PURE__ */ jsx("polygon", { points: "12,48 88,14 44,88 38,56", fill: "#f8fafc" }),
      /* @__PURE__ */ jsx("polygon", { points: "38,56 88,14 44,88", fill: "#e2e8f0" }),
      /* @__PURE__ */ jsx("polygon", { points: "38,56 50,68 44,88", fill: "#cbd5e1" }),
      /* @__PURE__ */ jsx("polygon", { points: "12,48 88,14 38,56", fill: "#ffffff" }),
      /* @__PURE__ */ jsx("ellipse", { cx: "50", cy: "92", rx: "32", ry: "8", fill: "rgba(15, 7, 36, 0.35)", filter: "blur(6px)" })
    ] }) })
  ] });
};
export {
  CosmicWaveBackground
};
