import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  Calendar,
  Github,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  KanbanSquare,
  MessageSquare,
  Send,
  ExternalLink
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import { PageHeader } from "../../components/common/PageHeader";
import { Button } from "../../components/common/Button";
import { Badge } from "../../components/common/Badge";
import { Modal } from "../../components/common/Modal";
const ProjectDetailPage = () => {
  const { id } = useParams();
  const { projects, currentUser, toggleBookmark, sendRequest, updateProject } = useApp();
  const navigate = useNavigate();
  const project = projects.find((p) => p.id === id);
  const [joinModalOpen, setJoinModalOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState("");
  const [applicationMsg, setApplicationMsg] = useState("");
  const [feedback, setFeedback] = useState(null);
  if (!project) {
    return /* @__PURE__ */ jsxs("div", { className: "py-16 text-center space-y-4", children: [
      /* @__PURE__ */ jsx("h2", { className: "text-lg font-bold text-slate-800", children: "Project Not Found" }),
      /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-500", children: "The project you are looking for may have been removed or does not exist." }),
      /* @__PURE__ */ jsx(Link, { to: "/projects", children: /* @__PURE__ */ jsx(Button, { variant: "outline", size: "sm", children: "Back to Projects" }) })
    ] });
  }
  const isMember = project.members.some((m) => m.studentId === currentUser.id);
  const isLead = project.leadId === currentUser.id;
  const openPositionsCount = Math.max(0, project.maxTeamSize - project.members.length);
  const handleApply = (e) => {
    e.preventDefault();
    sendRequest({
      projectId: project.id,
      receiverId: project.leadId,
      roleRequested: selectedRole || project.openRoles[0] || "Team Collaborator",
      message: applicationMsg || `Hi ${project.leadName}, I would love to contribute my technical background to ${project.title}.`,
      type: "join"
    });
    setFeedback("Collaboration request submitted to project lead!");
    setJoinModalOpen(false);
    setTimeout(() => setFeedback(null), 3e3);
  };
  const handleToggleMilestone = (milestoneId) => {
    if (!project.milestones) return;
    const updated = project.milestones.map(
      (m) => m.id === milestoneId ? { ...m, completed: !m.completed } : m
    );
    updateProject(project.id, { milestones: updated });
  };
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsx(
      PageHeader,
      {
        title: project.title,
        description: project.tagline,
        breadcrumbs: [
          { label: "Workspace", href: "/dashboard" },
          { label: "Projects", href: "/projects" },
          { label: project.category }
        ],
        action: /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              onClick: () => toggleBookmark(project.id),
              className: "p-2 text-slate-400 hover:text-indigo-600 rounded-lg border border-slate-200 bg-white shadow-2xs transition-colors",
              title: "Bookmark",
              children: project.isBookmarked ? /* @__PURE__ */ jsx(BookmarkCheck, { className: "w-4 h-4 text-indigo-600 fill-indigo-600" }) : /* @__PURE__ */ jsx(Bookmark, { className: "w-4 h-4" })
            }
          ),
          isMember ? /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(Link, { to: "/tasks", children: /* @__PURE__ */ jsx(Button, { size: "sm", variant: "outline", icon: /* @__PURE__ */ jsx(KanbanSquare, { className: "w-4 h-4" }), children: "Tasks" }) }),
            /* @__PURE__ */ jsx(Link, { to: "/chat", children: /* @__PURE__ */ jsx(Button, { size: "sm", variant: "primary", icon: /* @__PURE__ */ jsx(MessageSquare, { className: "w-4 h-4" }), children: "Team Chat" }) })
          ] }) : openPositionsCount > 0 ? /* @__PURE__ */ jsx(
            Button,
            {
              size: "sm",
              variant: "primary",
              icon: /* @__PURE__ */ jsx(Send, { className: "w-3.5 h-3.5" }),
              onClick: () => {
                setSelectedRole(project.openRoles[0] || "Technical Contributor");
                setJoinModalOpen(true);
              },
              children: "Request to Join"
            }
          ) : /* @__PURE__ */ jsx(Badge, { variant: "slate", children: "Team Full" })
        ] })
      }
    ),
    feedback && /* @__PURE__ */ jsxs("div", { className: "p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs flex items-center gap-2", children: [
      /* @__PURE__ */ jsx(CheckCircle2, { className: "w-4 h-4 text-emerald-600 shrink-0" }),
      /* @__PURE__ */ jsx("span", { children: feedback })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "lg:col-span-2 space-y-6", children: [
        /* @__PURE__ */ jsxs("div", { className: "bg-white border border-slate-200 rounded-xl p-6 shadow-2xs space-y-4", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between pb-3 border-b border-slate-100 flex-wrap gap-2", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsx(Badge, { variant: project.status === "Recruiting" ? "emerald" : "indigo", children: project.status }),
              /* @__PURE__ */ jsx("span", { className: "text-2xs text-slate-400", children: "\xB7" }),
              /* @__PURE__ */ jsx("span", { className: "text-xs font-semibold text-slate-600", children: project.category })
            ] }),
            project.githubRepo && /* @__PURE__ */ jsxs(
              "a",
              {
                href: project.githubRepo,
                target: "_blank",
                rel: "noreferrer",
                className: "inline-flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-900 font-medium",
                children: [
                  /* @__PURE__ */ jsx(Github, { className: "w-3.5 h-3.5" }),
                  /* @__PURE__ */ jsx("span", { children: "GitHub Repository" }),
                  /* @__PURE__ */ jsx(ExternalLink, { className: "w-3 h-3 text-slate-400" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h3", { className: "text-xs font-bold uppercase tracking-wider text-slate-400 mb-2", children: "Project Scope & Background" }),
            /* @__PURE__ */ jsx("p", { className: "text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line", children: project.description })
          ] }),
          project.deliverables && project.deliverables.length > 0 && /* @__PURE__ */ jsxs("div", { className: "pt-3 border-t border-slate-100", children: [
            /* @__PURE__ */ jsx("h3", { className: "text-xs font-bold uppercase tracking-wider text-slate-400 mb-2", children: "Academic Deliverables" }),
            /* @__PURE__ */ jsx("ul", { className: "space-y-2", children: project.deliverables.map((deliv, idx) => /* @__PURE__ */ jsxs("li", { className: "flex items-start gap-2 text-xs text-slate-700", children: [
              /* @__PURE__ */ jsx(CheckCircle2, { className: "w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" }),
              /* @__PURE__ */ jsx("span", { children: deliv })
            ] }, idx)) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "bg-white border border-slate-200 rounded-xl p-6 shadow-2xs", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-4 pb-2 border-b border-slate-100", children: [
            /* @__PURE__ */ jsx("h3", { className: "text-sm font-bold text-slate-900", children: "Project Milestone Roadmap" }),
            /* @__PURE__ */ jsxs("span", { className: "text-2xs text-slate-500 font-mono", children: [
              "Deadline: ",
              project.deadline
            ] })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "space-y-3", children: project.milestones && project.milestones.length > 0 ? project.milestones.map((m) => /* @__PURE__ */ jsxs(
            "div",
            {
              onClick: () => isMember && handleToggleMilestone(m.id),
              className: `p-3 rounded-lg border transition-colors flex items-center justify-between gap-3 ${isMember ? "cursor-pointer hover:bg-slate-50" : ""} ${m.completed ? "bg-emerald-50/50 border-emerald-200" : "bg-slate-50/50 border-slate-200"}`,
              children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: m.completed,
                      onChange: () => {
                      },
                      disabled: !isMember,
                      className: "w-4 h-4 text-indigo-600 rounded border-slate-300 pointer-events-none"
                    }
                  ),
                  /* @__PURE__ */ jsx("span", { className: `text-xs font-medium ${m.completed ? "text-slate-500 line-through" : "text-slate-900"}`, children: m.title })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5 font-mono text-2xs text-slate-500", children: [
                  /* @__PURE__ */ jsx(Calendar, { className: "w-3 h-3 text-slate-400" }),
                  /* @__PURE__ */ jsx("span", { children: m.dueDate })
                ] })
              ]
            },
            m.id
          )) : /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-400 py-4 text-center", children: "No milestones set yet." }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
        /* @__PURE__ */ jsxs("div", { className: "bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-4", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between pb-2 border-b border-slate-100", children: [
            /* @__PURE__ */ jsxs("h3", { className: "text-xs font-bold uppercase tracking-wider text-slate-400", children: [
              "Team Roster (",
              project.members.length,
              "/",
              project.maxTeamSize,
              ")"
            ] }),
            /* @__PURE__ */ jsx(Link, { to: "/team", className: "text-2xs font-semibold text-indigo-600 hover:text-indigo-800", children: "Manage Team" })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "space-y-3", children: project.members.map((member) => /* @__PURE__ */ jsxs(
            "div",
            {
              className: "flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 transition-colors",
              children: [
                /* @__PURE__ */ jsx(
                  "img",
                  {
                    src: member.avatar,
                    alt: member.name,
                    className: "w-9 h-9 rounded-full object-cover border border-slate-200 shrink-0"
                  }
                ),
                /* @__PURE__ */ jsxs("div", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5", children: [
                    /* @__PURE__ */ jsx("p", { className: "text-xs font-bold text-slate-800 truncate", children: member.name }),
                    member.isLead && /* @__PURE__ */ jsx(Badge, { variant: "indigo", size: "sm", children: "Lead" })
                  ] }),
                  /* @__PURE__ */ jsx("p", { className: "text-2xs text-slate-500 truncate", children: member.role })
                ] })
              ]
            },
            member.studentId
          )) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "bg-white border border-slate-200 rounded-xl p-5 shadow-2xs", children: [
          /* @__PURE__ */ jsxs("h3", { className: "text-xs font-bold uppercase tracking-wider text-slate-400 mb-3", children: [
            "Open Positions (",
            openPositionsCount,
            " available)"
          ] }),
          project.openRoles && project.openRoles.length > 0 ? /* @__PURE__ */ jsx("div", { className: "space-y-2", children: project.openRoles.map((role) => /* @__PURE__ */ jsxs(
            "div",
            {
              className: "p-2.5 rounded-lg border border-indigo-100 bg-indigo-50/40 flex items-center justify-between",
              children: [
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold text-indigo-900", children: role }),
                  /* @__PURE__ */ jsx("span", { className: "text-2xs text-indigo-600 font-medium", children: "Recruiting now" })
                ] }),
                !isMember && /* @__PURE__ */ jsx(
                  Button,
                  {
                    size: "sm",
                    variant: "secondary",
                    onClick: () => {
                      setSelectedRole(role);
                      setJoinModalOpen(true);
                    },
                    children: "Apply"
                  }
                )
              ]
            },
            role
          )) }) : /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-400", children: "All planned positions are filled." })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "bg-white border border-slate-200 rounded-xl p-5 shadow-2xs", children: [
          /* @__PURE__ */ jsx("h3", { className: "text-xs font-bold uppercase tracking-wider text-slate-400 mb-3", children: "Target Skills Required" }),
          /* @__PURE__ */ jsx("div", { className: "space-y-2", children: project.requiredSkills.map((sk) => /* @__PURE__ */ jsxs(
            "div",
            {
              className: "flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-100 text-xs",
              children: [
                /* @__PURE__ */ jsx("span", { className: "font-semibold text-slate-800", children: sk.name }),
                /* @__PURE__ */ jsx(Badge, { variant: "slate", size: "sm", children: sk.level })
              ]
            },
            sk.name
          )) })
        ] })
      ] })
    ] }),
    joinModalOpen && /* @__PURE__ */ jsx(
      Modal,
      {
        isOpen: true,
        onClose: () => setJoinModalOpen(false),
        title: `Apply to join ${project.title}`,
        description: "Send an official collaboration request to the team lead.",
        children: /* @__PURE__ */ jsxs("form", { onSubmit: handleApply, className: "space-y-4", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "block text-xs font-semibold text-slate-700 mb-1", children: "Applying for Role" }),
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "text",
                value: selectedRole,
                onChange: (e) => setSelectedRole(e.target.value),
                className: "w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500",
                required: true
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "block text-xs font-semibold text-slate-700 mb-1", children: "Statement of Interest" }),
            /* @__PURE__ */ jsx(
              "textarea",
              {
                rows: 4,
                value: applicationMsg,
                onChange: (e) => setApplicationMsg(e.target.value),
                placeholder: "Mention your relevant coursework, repo experience, or availability...",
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
                onClick: () => setJoinModalOpen(false),
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsx(Button, { type: "submit", size: "sm", children: "Submit Application" })
          ] })
        ] })
      }
    )
  ] });
};
export {
  ProjectDetailPage
};
