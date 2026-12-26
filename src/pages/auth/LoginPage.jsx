import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../../components/common/Button";
import { useApp } from "../../context/AppContext";
import { Mail, Lock, AlertCircle, ArrowRight, CheckCircle2 } from "lucide-react";
const LoginPage = () => {
  const { login, students } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState("alex.rivera@campus.edu");
  const [password, setPassword] = useState("password123");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!email.trim() || !password.trim()) {
      setError("Please provide both your email and password.");
      return;
    }
    if (!email.includes("@")) {
      setError("Please enter a valid university email address.");
      return;
    }
    const ok = login(email);
    if (ok) {
      setSuccess("Signed in successfully! Redirecting to workspace...");
      setTimeout(() => {
        navigate("/dashboard");
      }, 400);
    } else setError("No demo profile matches this email. Create an account or choose a demo persona.");
  };
  const handleQuickDemoFill = (demoEmail) => {
    setEmail(demoEmail);
    setPassword("student2026!");
    setError("");
  };
  return /* @__PURE__ */ jsxs("div", { children: [
    /* @__PURE__ */ jsxs("div", { className: "mb-6", children: [
      /* @__PURE__ */ jsx("h2", { className: "text-xl font-bold text-slate-900 tracking-tight", children: "Welcome back" }),
      /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-500 mt-1", children: "Access your collaborative projects, teammates, and tasks." })
    ] }),
    error && /* @__PURE__ */ jsxs("div", { className: "mb-4 p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2", children: [
      /* @__PURE__ */ jsx(AlertCircle, { className: "w-4 h-4 shrink-0" }),
      /* @__PURE__ */ jsx("span", { children: error })
    ] }),
    success && /* @__PURE__ */ jsxs("div", { className: "mb-4 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs flex items-center gap-2", children: [
      /* @__PURE__ */ jsx(CheckCircle2, { className: "w-4 h-4 shrink-0" }),
      /* @__PURE__ */ jsx("span", { children: success })
    ] }),
    /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("label", { className: "block text-xs font-semibold text-slate-700 mb-1", children: "Email address" }),
        /* @__PURE__ */ jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsx(Mail, { className: "w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none" }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "email",
              value: email,
              onChange: (e) => setEmail(e.target.value),
              placeholder: "name@example.com",
              className: "w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500",
              required: true
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-1", children: [
          /* @__PURE__ */ jsx("label", { className: "block text-xs font-semibold text-slate-700", children: "Password" }),
          /* @__PURE__ */ jsx("span", { className: "text-2xs text-slate-400", children: "Demo: any password" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsx(Lock, { className: "w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none" }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "password",
              value: password,
              onChange: (e) => setPassword(e.target.value),
              placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",
              className: "w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500",
              required: true
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsx(Button, { type: "submit", className: "w-full py-2.5 mt-2", icon: /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4" }), children: "Sign in to Teammate" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "mt-6 pt-5 border-t border-slate-100", children: [
      /* @__PURE__ */ jsx("p", { className: "text-2xs font-semibold uppercase tracking-wider text-slate-400 mb-2", children: "Quick Switch Demo Persona" }),
      /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 gap-2", children: students.slice(0, 4).map((s) => /* @__PURE__ */ jsxs(
        "button",
        {
          type: "button",
          onClick: () => handleQuickDemoFill(s.email),
          className: "text-left p-2 rounded-lg border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/40 transition-colors",
          children: [
            /* @__PURE__ */ jsx("p", { className: "text-2xs font-semibold text-slate-800 truncate", children: s.name }),
            /* @__PURE__ */ jsx("p", { className: "text-2xs text-slate-500 truncate", children: s.department.split("&")[0] })
          ]
        },
        s.id
      )) })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "mt-6 text-center", children: /* @__PURE__ */ jsxs("p", { className: "text-xs text-slate-600", children: [
      "New to Teammate?",
      " ",
      /* @__PURE__ */ jsx(Link, { to: "/register", className: "font-semibold text-indigo-600 hover:text-indigo-800", children: "Create an account" })
    ] }) })
  ] });
};
export {
  LoginPage
};
