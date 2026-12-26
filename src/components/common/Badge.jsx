import { jsx } from "react/jsx-runtime";
const Badge = ({
  children,
  variant = "purple",
  size = "sm",
  className = ""
}) => {
  const variantStyles = {
    indigo: "bg-indigo-50/90 text-indigo-700 border-indigo-200/80 shadow-2xs",
    emerald: "bg-emerald-50/90 text-emerald-700 border-emerald-200/80 shadow-2xs",
    amber: "bg-amber-50/90 text-amber-800 border-amber-200/80 shadow-2xs",
    rose: "bg-rose-50/90 text-rose-700 border-rose-200/80 shadow-2xs",
    cyan: "bg-cyan-50/90 text-cyan-800 border-cyan-200/80 shadow-2xs",
    slate: "bg-slate-100/90 text-slate-700 border-slate-200/80 shadow-2xs",
    purple: "bg-purple-100/90 text-purple-800 border-purple-200/80 shadow-2xs",
    pink: "bg-pink-100/90 text-pink-700 border-pink-200/80 shadow-2xs"
  };
  const sizeStyles = {
    sm: "text-2xs px-2 py-0.5 rounded-md font-semibold",
    md: "text-xs font-semibold px-2.5 py-1 rounded-lg"
  };
  return /* @__PURE__ */ jsx(
    "span",
    {
      className: `inline-flex items-center font-medium border whitespace-nowrap shrink-0 transition-colors ${variantStyles[variant]} ${sizeStyles[size]} ${className}`,
      children
    }
  );
};
export {
  Badge
};
