import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  MessageSquare,
  ShieldAlert,
  UserPlus,
  CheckCircle2,
  Trash2
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import { PageHeader } from "../../components/common/PageHeader";
import { Button } from "../../components/common/Button";
import { Badge } from "../../components/common/Badge";
import { Card } from "../../components/common/Card";
import { Modal } from "../../components/common/Modal";
const TeamPage = () => {
  const { projects, currentUser, students, removeTeamMember } = useApp();
  const userProjects = projects.filter((p) => p.members.some((m) => m.studentId === currentUser.id));
  const [selectedProjectId, setSelectedProjectId] = useState(
    userProjects[0]?.id || projects[0]?.id || ""
  );
  const [memberToRemove, setMemberToRemove] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const activeProject = projects.find((p) => p.id === selectedProjectId) || userProjects[0];
  const isLead = activeProject?.leadId === currentUser.id;
  const handleConfirmRemove = () => {
    if (!memberToRemove || !activeProject) return;
    removeTeamMember(activeProject.id, memberToRemove.studentId);
    setFeedback(`Removed ${memberToRemove.name} from ${activeProject.title}.`);
    setMemberToRemove(null);
    setTimeout(() => setFeedback(null), 3e3);
  };
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsx(
      PageHeader,
      {
        title: "Project Team & Collaborator Roster",
        description: "Coordinate with active teammates, review assigned roles, and manage team roster configurations.",
        breadcrumbs: [
          { label: "Workspace", href: "/dashboard" },
          { label: "Collaboration" },
          { label: "My Team" }
        ],
        action: /* @__PURE__ */ jsx(Link, { to: "/matches", children: /* @__PURE__ */ jsx(Button, { size: "sm", icon: /* @__PURE__ */ jsx(UserPlus, { className: "w-4 h-4" }), children: "Find More Teammates" }) })
      }
    ),
    feedback && /* @__PURE__ */ jsxs("div", { className: "p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs flex items-center gap-2", children: [
      /* @__PURE__ */ jsx(CheckCircle2, { className: "w-4 h-4 text-emerald-600 shrink-0" }),
      /* @__PURE__ */ jsx("span", { children: feedback })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "bg-white border border-slate-200 rounded-xl p-4 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsx("label", { className: "text-xs font-semibold text-slate-700 whitespace-nowrap", children: "Selected Project:" }),
        /* @__PURE__ */ jsx(
          "select",
          {
            value: selectedProjectId,
            onChange: (e) => setSelectedProjectId(e.target.value),
            className: "px-3 py-1.5 text-xs font-semibold border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-indigo-500",
            children: projects.map((p) => /* @__PURE__ */ jsx("option", { value: p.id, children: p.title }, p.id))
          }
        )
      ] }),
      activeProject && /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 text-xs text-slate-500 font-mono", children: [
        /* @__PURE__ */ jsxs("span", { children: [
          "Team: ",
          activeProject.members.length,
          "/",
          activeProject.maxTeamSize
        ] }),
        /* @__PURE__ */ jsx("span", { children: "\xB7" }),
        /* @__PURE__ */ jsxs("span", { children: [
          "Deadline: ",
          activeProject.deadline
        ] })
      ] })
    ] }),
    activeProject && /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxs("h2", { className: "text-sm font-bold text-slate-900", children: [
          "Active Members (",
          activeProject.members.length,
          ")"
        ] }),
        /* @__PURE__ */ jsx(Link, { to: "/chat", children: /* @__PURE__ */ jsx(Button, { size: "sm", variant: "outline", icon: /* @__PURE__ */ jsx(MessageSquare, { className: "w-3.5 h-3.5" }), children: "Open Team Chat" }) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5", children: activeProject.members.map((member) => {
        const studentDetail = students.find((s) => s.id === member.studentId);
        const isCurrent = member.studentId === currentUser.id;
        return /* @__PURE__ */ jsxs(Card, { className: "p-5 flex flex-col justify-between", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("div", { className: "flex items-start justify-between gap-3 mb-3", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsx(
                "img",
                {
                  src: member.avatar,
                  alt: member.name,
                  className: "w-12 h-12 rounded-full object-cover border-2 border-indigo-100 shadow-2xs"
                }
              ),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsx("h3", { className: "text-xs sm:text-sm font-bold text-slate-900", children: member.name }),
                  member.isLead && /* @__PURE__ */ jsx(Badge, { variant: "indigo", size: "sm", children: "Lead" }),
                  isCurrent && /* @__PURE__ */ jsx("span", { className: "text-2xs font-semibold text-slate-400", children: "(You)" })
                ] }),
                /* @__PURE__ */ jsx("p", { className: "text-2xs font-semibold text-indigo-700 mt-0.5", children: member.role })
              ] })
            ] }) }),
            /* @__PURE__ */ jsxs("div", { className: "space-y-1.5 text-2xs text-slate-500 pt-2 border-t border-slate-100", children: [
              /* @__PURE__ */ jsxs("p", { className: "truncate", children: [
                /* @__PURE__ */ jsx("span", { className: "font-semibold text-slate-700", children: "Department:" }),
                " ",
                member.department
              ] }),
              /* @__PURE__ */ jsxs("p", { children: [
                /* @__PURE__ */ jsx("span", { className: "font-semibold text-slate-700", children: "Joined:" }),
                " ",
                member.joinedAt
              ] })
            ] }),
            studentDetail?.skills && /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-1 mt-3", children: studentDetail.skills.slice(0, 3).map((sk) => /* @__PURE__ */ jsx(
              "span",
              {
                className: "text-2xs px-2 py-0.5 rounded bg-slate-100 text-slate-700",
                children: sk.name
              },
              sk.id
            )) })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsx(Link, { to: "/chat", className: "flex-1", children: /* @__PURE__ */ jsx(Button, { size: "sm", variant: "outline", className: "w-full text-2xs", icon: /* @__PURE__ */ jsx(MessageSquare, { className: "w-3 h-3" }), children: "Message" }) }),
            isLead && !member.isLead && !isCurrent && /* @__PURE__ */ jsx(
              Button,
              {
                size: "sm",
                variant: "ghost",
                className: "text-rose-600 hover:bg-rose-50 p-2",
                title: "Remove member",
                onClick: () => setMemberToRemove(member),
                children: /* @__PURE__ */ jsx(Trash2, { className: "w-3.5 h-3.5" })
              }
            )
          ] })
        ] }, member.studentId);
      }) })
    ] }),
    memberToRemove && /* @__PURE__ */ jsxs(
      Modal,
      {
        isOpen: true,
        onClose: () => setMemberToRemove(null),
        title: `Remove ${memberToRemove.name}?`,
        description: `Are you sure you want to remove ${memberToRemove.name} from ${activeProject?.title}? This action updates the project team roster.`,
        children: [
          /* @__PURE__ */ jsxs("div", { className: "p-4 bg-rose-50 border border-rose-100 rounded-lg text-xs text-rose-800 mb-4 flex items-start gap-2", children: [
            /* @__PURE__ */ jsx(ShieldAlert, { className: "w-4 h-4 text-rose-600 shrink-0 mt-0.5" }),
            /* @__PURE__ */ jsx("span", { children: "Removing this student will re-open their role for other applicants." })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex justify-end gap-2", children: [
            /* @__PURE__ */ jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                size: "sm",
                onClick: () => setMemberToRemove(null),
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsx(
              Button,
              {
                type: "button",
                variant: "danger",
                size: "sm",
                onClick: handleConfirmRemove,
                children: "Confirm Removal"
              }
            )
          ] })
        ]
      }
    )
  ] });
};
export {
  TeamPage
};
