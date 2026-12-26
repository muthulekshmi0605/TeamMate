import { jsx, jsxs } from "react/jsx-runtime";
const Button = ({
  children,
  variant = "primary",
  size = "md",
  icon,
  className = "",
  disabled,
  ...props
}) => {
  const baseStyles = "inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap shrink-0 cursor-pointer active:scale-[0.98]";
  const variantStyles = {
    primary: "bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-md shadow-purple-600/30 hover:shadow-lg hover:shadow-purple-600/40 hover:brightness-110",
    gradient: "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md shadow-indigo-600/30 hover:brightness-110",
    secondary: "bg-purple-100/80 text-purple-900 hover:bg-purple-200/80 border border-purple-200/70",
    outline: "bg-white/80 backdrop-blur-sm text-slate-800 border border-slate-200/90 hover:bg-white hover:border-purple-300 shadow-2xs hover:shadow-xs",
    danger: "bg-gradient-to-r from-rose-600 to-pink-600 text-white hover:brightness-110 shadow-md shadow-rose-600/30",
    ghost: "text-slate-700 hover:text-purple-700 hover:bg-purple-50/80"
  };
  const sizeStyles = {
    sm: "text-xs px-3 py-1.5 gap-1.5",
    md: "text-sm px-4 py-2 gap-2",
    lg: "text-base px-5 py-2.5 gap-2.5"
  };
  return /* @__PURE__ */ jsxs(
    "button",
    {
      className: `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`,
      disabled,
      ...props,
      children: [
        icon && /* @__PURE__ */ jsx("span", { className: "shrink-0", children: icon }),
        children
      ]
    }
  );
};
export {
  Button
};
