import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import {
  CheckCircle2,
  MessageSquare,
  Send
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import { PageHeader } from "../../components/common/PageHeader";
import { Button } from "../../components/common/Button";
import { Badge } from "../../components/common/Badge";
import { Card } from "../../components/common/Card";
import { Modal } from "../../components/common/Modal";
const MentorDashboardPage = () => {
  const { projects, students } = useApp();
  const [adviceModalProject, setAdviceModalProject] = useState(null);
  const [adviceText, setAdviceText] = useState("");
  const [feedbackNotice, setFeedbackNotice] = useState(null);
  const pendingGuidanceRequests = [
    {
      id: "g-1",
      projectTitle: "EcoTrack: Sustainability & Waste Audit",
      studentName: "Alex Rivera",
      studentAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
      topic: "Architecture Review for Dining Hall Scale",
      submittedAt: "Yesterday",
      urgency: "High"
    },
    {
      id: "g-2",
      projectTitle: "MedVision: Multimodal Chest X-Ray AI",
      studentName: "Maya Chen",
      studentAvatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
      topic: "Dataset De-identification & Ethics Compliance",
      submittedAt: "2 days ago",
      urgency: "Medium"
    }
  ];
  const handleSendAdvice = (e) => {
    e.preventDefault();
    if (!adviceText.trim()) return;
    setFeedbackNotice(`Faculty guidance dispatched to ${adviceModalProject?.studentName} for "${adviceModalProject?.projectTitle}".`);
    setAdviceModalProject(null);
    setAdviceText("");
    setTimeout(() => setFeedbackNotice(null), 3e3);
  };
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsx(
      PageHeader,
      {
        title: "Faculty & Mentor Supervision Portal",
        description: "Review project milestones, technical architectures, and offer guidance to project teams.",
        breadcrumbs: [
          { label: "Workspace", href: "/dashboard" },
          { label: "Mentor Portal" }
        ]
      }
    ),
    feedbackNotice && /* @__PURE__ */ jsxs("div", { className: "p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs flex items-center gap-2", children: [
      /* @__PURE__ */ jsx(CheckCircle2, { className: "w-4 h-4 text-emerald-600 shrink-0" }),
      /* @__PURE__ */ jsx("span", { children: feedbackNotice })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: [
      /* @__PURE__ */ jsxs(Card, { className: "p-5", children: [
        /* @__PURE__ */ jsx("span", { className: "text-2xs font-semibold text-slate-400 uppercase", children: "Supervised Projects" }),
        /* @__PURE__ */ jsx("p", { className: "text-2xl font-bold font-mono tabular-nums text-slate-900 mt-1", children: projects.length }),
        /* @__PURE__ */ jsx("span", { className: "text-2xs text-emerald-600 font-medium", children: "All teams on active sprint tracks" })
      ] }),
      /* @__PURE__ */ jsxs(Card, { className: "p-5", children: [
        /* @__PURE__ */ jsx("span", { className: "text-2xs font-semibold text-slate-400 uppercase", children: "Active Student Cohort" }),
        /* @__PURE__ */ jsxs("p", { className: "text-2xl font-bold font-mono tabular-nums text-slate-900 mt-1", children: [
          students.length,
          " Undergrads"
        ] }),
        /* @__PURE__ */ jsx("span", { className: "text-2xs text-slate-500", children: "Across 6 academic engineering majors" })
      ] }),
      /* @__PURE__ */ jsxs(Card, { className: "p-5", children: [
        /* @__PURE__ */ jsx("span", { className: "text-2xs font-semibold text-slate-400 uppercase", children: "Pending Advice Queue" }),
        /* @__PURE__ */ jsxs("p", { className: "text-2xl font-bold font-mono tabular-nums text-amber-600 mt-1", children: [
          pendingGuidanceRequests.length,
          " Requests"
        ] }),
        /* @__PURE__ */ jsx("span", { className: "text-2xs text-amber-700", children: "Awaiting faculty review" })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [
      /* @__PURE__ */ jsx("div", { className: "lg:col-span-2 space-y-4", children: /* @__PURE__ */ jsxs("div", { className: "bg-white border border-slate-200 rounded-xl p-5 shadow-2xs", children: [
        /* @__PURE__ */ jsx("h3", { className: "text-sm font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100", children: "Department Capstone Progress Overview" }),
        /* @__PURE__ */ jsx("div", { className: "space-y-4", children: projects.map((project) => {
          const completedMilestones = project.milestones?.filter((m) => m.completed).length || 0;
          const totalMilestones = project.milestones?.length || 1;
          const progressPct = Math.round(completedMilestones / totalMilestones * 100);
          return /* @__PURE__ */ jsxs(
            "div",
            {
              className: "p-4 rounded-xl border border-slate-200 hover:border-slate-300 transition-colors bg-white space-y-3",
              children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                  /* @__PURE__ */ jsxs("div", { children: [
                    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsx("h4", { className: "text-xs sm:text-sm font-bold text-slate-900", children: project.title }),
                      /* @__PURE__ */ jsx(Badge, { variant: "indigo", size: "sm", children: project.category })
                    ] }),
                    /* @__PURE__ */ jsxs("p", { className: "text-2xs text-slate-500 mt-1", children: [
                      "Team Lead: ",
                      project.leadName,
                      " (",
                      project.leadDepartment,
                      ")"
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxs("span", { className: "text-xs font-mono font-bold text-indigo-700 tabular-nums", children: [
                    progressPct,
                    "% Complete"
                  ] })
                ] }),
                /* @__PURE__ */ jsx("div", { className: "w-full bg-slate-100 h-2 rounded-full overflow-hidden", children: /* @__PURE__ */ jsx(
                  "div",
                  {
                    className: "bg-indigo-600 h-full rounded-full transition-all duration-300",
                    style: { width: `${progressPct}%` }
                  }
                ) }),
                /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between text-2xs text-slate-500 pt-1", children: [
                  /* @__PURE__ */ jsxs("span", { children: [
                    "Roster: ",
                    project.members.length,
                    "/",
                    project.maxTeamSize,
                    " students"
                  ] }),
                  /* @__PURE__ */ jsxs("span", { className: "font-mono", children: [
                    "Final Due: ",
                    project.deadline
                  ] })
                ] })
              ]
            },
            project.id
          );
        }) })
      ] }) }),
      /* @__PURE__ */ jsx("div", { className: "space-y-6", children: /* @__PURE__ */ jsxs("div", { className: "bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-4", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between pb-2 border-b border-slate-100", children: [
          /* @__PURE__ */ jsx("h3", { className: "text-xs font-bold uppercase tracking-wider text-slate-400", children: "Pending Faculty Advice Requests" }),
          /* @__PURE__ */ jsx(Badge, { variant: "amber", size: "sm", children: pendingGuidanceRequests.length })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "space-y-3", children: pendingGuidanceRequests.map((req) => /* @__PURE__ */ jsxs(
          "div",
          {
            className: "p-3 rounded-lg border border-slate-200 bg-slate-50/50 space-y-2",
            children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsx(
                    "img",
                    {
                      src: req.studentAvatar,
                      alt: req.studentName,
                      className: "w-6 h-6 rounded-full object-cover border border-slate-200"
                    }
                  ),
                  /* @__PURE__ */ jsx("span", { className: "text-xs font-semibold text-slate-800", children: req.studentName })
                ] }),
                /* @__PURE__ */ jsx(Badge, { variant: req.urgency === "High" ? "rose" : "amber", size: "sm", children: req.urgency })
              ] }),
              /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold text-indigo-900", children: req.topic }),
              /* @__PURE__ */ jsx("p", { className: "text-2xs text-slate-500 truncate", children: req.projectTitle }),
              /* @__PURE__ */ jsx("div", { className: "pt-2", children: /* @__PURE__ */ jsx(
                Button,
                {
                  size: "sm",
                  variant: "primary",
                  className: "w-full text-2xs py-1",
                  icon: /* @__PURE__ */ jsx(MessageSquare, { className: "w-3 h-3" }),
                  onClick: () => setAdviceModalProject(req),
                  children: "Provide Faculty Advice"
                }
              ) })
            ]
          },
          req.id
        )) })
      ] }) })
    ] }),
    adviceModalProject && /* @__PURE__ */ jsx(
      Modal,
      {
        isOpen: true,
        onClose: () => setAdviceModalProject(null),
        title: `Faculty Feedback for ${adviceModalProject.studentName}`,
        description: `Topic: ${adviceModalProject.topic}`,
        children: /* @__PURE__ */ jsxs("form", { onSubmit: handleSendAdvice, className: "space-y-4", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "block text-xs font-semibold text-slate-700 mb-1", children: "Faculty Recommendations & Next Action Steps" }),
            /* @__PURE__ */ jsx(
              "textarea",
              {
                rows: 4,
                value: adviceText,
                onChange: (e) => setAdviceText(e.target.value),
                placeholder: "Suggest academic citations, architecture refactoring suggestions, or schedule an in-person lab session...",
                className: "w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500",
                required: true
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex justify-end gap-2 pt-2", children: [
            /* @__PURE__ */ jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                size: "sm",
                onClick: () => setAdviceModalProject(null),
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsx(Button, { type: "submit", size: "sm", icon: /* @__PURE__ */ jsx(Send, { className: "w-3.5 h-3.5" }), children: "Send Feedback to Student" })
          ] })
        ] })
      }
    )
  ] });
};
export {
  MentorDashboardPage
};
