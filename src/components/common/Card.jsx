import { jsx } from "react/jsx-runtime";
const Card = ({
  children,
  className = "",
  onClick,
  hoverable = false
}) => {
  return /* @__PURE__ */ jsx(
    "div",
    {
      onClick,
      className: `bg-white/90 backdrop-blur-md border border-white/70 rounded-2xl p-5 shadow-lg shadow-indigo-950/5 transition-all duration-300 ${hoverable ? "hover:border-purple-300/80 hover:shadow-xl hover:shadow-purple-950/10 hover:-translate-y-0.5 cursor-pointer" : ""} ${className}`,
      children
    }
  );
};
export {
  Card
};
