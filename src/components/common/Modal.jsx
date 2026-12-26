import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect } from "react";
import { X } from "lucide-react";
const Modal = ({
  isOpen,
  onClose,
  title,
  description,
  children,
  maxWidth = "md"
}) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);
  if (!isOpen) return null;
  const maxWidthStyles = {
    sm: "max-w-md",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-3xl"
  };
  return /* @__PURE__ */ jsxs("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4", children: [
    /* @__PURE__ */ jsx(
      "div",
      {
        className: "fixed inset-0 bg-slate-950/60 backdrop-blur-sm transition-opacity",
        onClick: onClose,
        "aria-hidden": "true"
      }
    ),
    /* @__PURE__ */ jsxs(
      "div",
      {
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "modal-title",
        className: `relative w-full ${maxWidthStyles[maxWidth]} bg-white/95 backdrop-blur-2xl rounded-3xl border border-white/80 shadow-2xl shadow-purple-950/35 overflow-hidden z-10 transition-all`,
        children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-start justify-between p-6 border-b border-purple-100/80 bg-purple-50/30", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("h2", { id: "modal-title", className: "text-base sm:text-lg font-bold text-slate-900", children: title }),
              description && /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-500 mt-1", children: description })
            ] }),
            /* @__PURE__ */ jsx(
              "button",
              {
                onClick: onClose,
                "aria-label": "Close modal",
                className: "text-slate-400 hover:text-slate-600 hover:bg-white/80 rounded-xl p-1.5 transition-colors",
                children: /* @__PURE__ */ jsx(X, { className: "w-5 h-5" })
              }
            )
          ] }),
          /* @__PURE__ */ jsx("div", { className: "p-6 max-h-[80vh] overflow-y-auto", children })
        ]
      }
    )
  ] });
};
export {
  Modal
};
