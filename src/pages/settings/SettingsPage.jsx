import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import {
  Bell,
  Eye,
  RotateCcw,
  CheckCircle2,
  Save
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import { PageHeader } from "../../components/common/PageHeader";
import { Button } from "../../components/common/Button";
const SettingsPage = () => {
  const { resetDemoData } = useApp();
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [matchNotifications, setMatchNotifications] = useState(true);
  const [profilePublic, setProfilePublic] = useState(true);
  const [autoMatchEnabled, setAutoMatchEnabled] = useState(true);
  const [saveFeedback, setSaveFeedback] = useState(null);
  const handleSavePreferences = (e) => {
    e.preventDefault();
    setSaveFeedback("Preferences successfully updated.");
    setTimeout(() => setSaveFeedback(null), 2500);
  };
  const handleReset = () => {
    resetDemoData();
    setSaveFeedback("All demo student profiles, projects, and tasks have been reset to factory defaults.");
    setTimeout(() => setSaveFeedback(null), 3e3);
  };
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6 max-w-4xl", children: [
    /* @__PURE__ */ jsx(
      PageHeader,
      {
        title: "Account & Platform Settings",
        description: "Manage collaboration notifications, profile discovery preferences, and test environment reset.",
        breadcrumbs: [
          { label: "Workspace", href: "/dashboard" },
          { label: "Settings" }
        ]
      }
    ),
    saveFeedback && /* @__PURE__ */ jsxs("div", { className: "p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs flex items-center gap-2", children: [
      /* @__PURE__ */ jsx(CheckCircle2, { className: "w-4 h-4 text-emerald-600 shrink-0" }),
      /* @__PURE__ */ jsx("span", { children: saveFeedback })
    ] }),
    /* @__PURE__ */ jsxs("form", { onSubmit: handleSavePreferences, className: "space-y-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-4", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 pb-2 border-b border-slate-100", children: [
          /* @__PURE__ */ jsx(Bell, { className: "w-4 h-4 text-indigo-600" }),
          /* @__PURE__ */ jsx("h2", { className: "text-sm font-bold text-slate-900", children: "Notification Preferences" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxs("label", { className: "flex items-start justify-between gap-4 cursor-pointer", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold text-slate-800", children: "Email Digest for Collab Requests" }),
              /* @__PURE__ */ jsx("p", { className: "text-2xs text-slate-500", children: "Receive email alerts when a collaborator requests to join your project." })
            ] }),
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "checkbox",
                checked: emailAlerts,
                onChange: (e) => setEmailAlerts(e.target.checked),
                className: "w-4 h-4 text-indigo-600 rounded border-slate-300 mt-1"
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("label", { className: "flex items-start justify-between gap-4 cursor-pointer pt-2 border-t border-slate-100", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold text-slate-800", children: "Smart Match Suggestions" }),
              /* @__PURE__ */ jsx("p", { className: "text-2xs text-slate-500", children: "Notify when a high-compatibility teammate (>85% match) registers." })
            ] }),
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "checkbox",
                checked: matchNotifications,
                onChange: (e) => setMatchNotifications(e.target.checked),
                className: "w-4 h-4 text-indigo-600 rounded border-slate-300 mt-1"
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-4", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 pb-2 border-b border-slate-100", children: [
          /* @__PURE__ */ jsx(Eye, { className: "w-4 h-4 text-indigo-600" }),
          /* @__PURE__ */ jsx("h2", { className: "text-sm font-bold text-slate-900", children: "Discovery preferences" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxs("label", { className: "flex items-start justify-between gap-4 cursor-pointer", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold text-slate-800", children: "Public profile" }),
              /* @__PURE__ */ jsx("p", { className: "text-2xs text-slate-500", children: "Allow other enrolled students and faculty mentors to browse your skills." })
            ] }),
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "checkbox",
                checked: profilePublic,
                onChange: (e) => setProfilePublic(e.target.checked),
                className: "w-4 h-4 text-indigo-600 rounded border-slate-300 mt-1"
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("label", { className: "flex items-start justify-between gap-4 cursor-pointer pt-2 border-t border-slate-100", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold text-slate-800", children: "Smart Match Engine Participation" }),
              /* @__PURE__ */ jsx("p", { className: "text-2xs text-slate-500", children: "Permit the compatibility matching to include your profile in candidate searches." })
            ] }),
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "checkbox",
                checked: autoMatchEnabled,
                onChange: (e) => setAutoMatchEnabled(e.target.checked),
                className: "w-4 h-4 text-indigo-600 rounded border-slate-300 mt-1"
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { type: "submit", size: "sm", icon: /* @__PURE__ */ jsx(Save, { className: "w-4 h-4" }), children: "Save Preferences" }) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "bg-white border border-rose-200 rounded-xl p-5 shadow-2xs space-y-3 mt-8", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsx(RotateCcw, { className: "w-4 h-4 text-rose-600" }),
        /* @__PURE__ */ jsx("h2", { className: "text-sm font-bold text-rose-900", children: "Demo State Reset" })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-600 leading-relaxed", children: "Reset all mock datasets (tasks, chat messages, newly added projects, collaboration requests, and edited skills) back to the original demo values." }),
      /* @__PURE__ */ jsx("div", { className: "pt-2", children: /* @__PURE__ */ jsx(
        Button,
        {
          variant: "danger",
          size: "sm",
          icon: /* @__PURE__ */ jsx(RotateCcw, { className: "w-3.5 h-3.5" }),
          onClick: handleReset,
          children: "Reset All Demo Data"
        }
      ) })
    ] })
  ] });
};
export {
  SettingsPage
};
