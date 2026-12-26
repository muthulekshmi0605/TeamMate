import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FolderGit2,
  Plus,
  KanbanSquare,
  MessageSquare,
  Calendar
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import { PageHeader } from "../../components/common/PageHeader";
import { Button } from "../../components/common/Button";
import { Badge } from "../../components/common/Badge";
import { Card } from "../../components/common/Card";
import { EmptyState } from "../../components/common/EmptyState";
const MyProjectsPage = () => {
  const { projects, currentUser } = useApp();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("all");
  const myLeading = projects.filter((p) => p.leadId === currentUser.id);
  const myJoined = projects.filter((p) => p.leadId !== currentUser.id && p.members.some((m) => m.studentId === currentUser.id));
  const myBookmarked = projects.filter((p) => p.isBookmarked);
  const displayedProjects = activeTab === "all" ? projects.filter((p) => p.members.some((m) => m.studentId === currentUser.id)) : activeTab === "leading" ? myLeading : activeTab === "joined" ? myJoined : myBookmarked;
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsx(
      PageHeader,
      {
        title: "My Projects",
        description: "Monitor projects you lead or contribute to as an active team member.",
        breadcrumbs: [
          { label: "Workspace", href: "/dashboard" },
          { label: "My Projects" }
        ],
        action: /* @__PURE__ */ jsx(Link, { to: "/projects/new", children: /* @__PURE__ */ jsx(Button, { size: "sm", icon: /* @__PURE__ */ jsx(Plus, { className: "w-4 h-4" }), children: "Create Project" }) })
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 border-b border-slate-200 pb-2 overflow-x-auto", children: [
      /* @__PURE__ */ jsxs(
        "button",
        {
          onClick: () => setActiveTab("all"),
          className: `px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${activeTab === "all" ? "bg-indigo-600 text-white" : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"}`,
          children: [
            "All Active (",
            projects.filter((p) => p.members.some((m) => m.studentId === currentUser.id)).length,
            ")"
          ]
        }
      ),
      /* @__PURE__ */ jsxs(
        "button",
        {
          onClick: () => setActiveTab("leading"),
          className: `px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${activeTab === "leading" ? "bg-indigo-600 text-white" : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"}`,
          children: [
            "Leading (",
            myLeading.length,
            ")"
          ]
        }
      ),
      /* @__PURE__ */ jsxs(
        "button",
        {
          onClick: () => setActiveTab("joined"),
          className: `px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${activeTab === "joined" ? "bg-indigo-600 text-white" : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"}`,
          children: [
            "Contributing (",
            myJoined.length,
            ")"
          ]
        }
      ),
      /* @__PURE__ */ jsxs(
        "button",
        {
          onClick: () => setActiveTab("bookmarked"),
          className: `px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${activeTab === "bookmarked" ? "bg-indigo-600 text-white" : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"}`,
          children: [
            "Saved Bookmarks (",
            myBookmarked.length,
            ")"
          ]
        }
      )
    ] }),
    displayedProjects.length === 0 ? /* @__PURE__ */ jsx(
      EmptyState,
      {
        icon: /* @__PURE__ */ jsx(FolderGit2, { className: "w-6 h-6 text-slate-400" }),
        title: activeTab === "bookmarked" ? "No saved projects" : activeTab === "leading" ? "You are not leading any projects yet" : "No projects found in this tab",
        description: "Browse projects to discover open positions, or create your own project to recruit teammates.",
        actionLabel: "Find Projects to Join",
        onAction: () => navigate("/projects")
      }
    ) : /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-5", children: displayedProjects.map((project) => {
      const isLead = project.leadId === currentUser.id;
      const completedMilestones = project.milestones?.filter((m) => m.completed).length || 0;
      const totalMilestones = project.milestones?.length || 1;
      const progressPercent = Math.round(completedMilestones / totalMilestones * 100);
      return /* @__PURE__ */ jsxs(Card, { className: "flex flex-col justify-between", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-start justify-between gap-2 mb-2", children: [
            /* @__PURE__ */ jsx(Badge, { variant: isLead ? "indigo" : "slate", children: isLead ? "Project Lead" : "Collaborator" }),
            /* @__PURE__ */ jsx(Badge, { variant: project.status === "Recruiting" ? "emerald" : "indigo", children: project.status })
          ] }),
          /* @__PURE__ */ jsx(Link, { to: `/projects/${project.id}`, children: /* @__PURE__ */ jsx("h3", { className: "text-base font-bold text-slate-900 hover:text-indigo-600 transition-colors", children: project.title }) }),
          /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed", children: project.tagline }),
          /* @__PURE__ */ jsxs("div", { className: "mt-4 pt-3 border-t border-slate-100", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between text-2xs mb-1", children: [
              /* @__PURE__ */ jsx("span", { className: "text-slate-500 font-medium", children: "Milestone Progress" }),
              /* @__PURE__ */ jsxs("span", { className: "font-mono tabular-nums font-bold text-slate-700", children: [
                progressPercent,
                "%"
              ] })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "w-full bg-slate-100 h-1.5 rounded-full overflow-hidden", children: /* @__PURE__ */ jsx(
              "div",
              {
                className: "bg-indigo-600 h-full rounded-full transition-all duration-300",
                style: { width: `${progressPercent}%` }
              }
            ) })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mt-4 text-2xs text-slate-500", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center -space-x-1.5 overflow-hidden", children: [
              project.members.map((m) => /* @__PURE__ */ jsx(
                "img",
                {
                  src: m.avatar,
                  alt: m.name,
                  title: `${m.name} (${m.role})`,
                  className: "w-7 h-7 rounded-full object-cover ring-2 ring-white"
                },
                m.studentId
              )),
              /* @__PURE__ */ jsxs("span", { className: "pl-2 font-mono text-slate-600", children: [
                project.members.length,
                "/",
                project.maxTeamSize,
                " members"
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1 font-mono text-slate-500", children: [
              /* @__PURE__ */ jsx(Calendar, { className: "w-3.5 h-3.5 text-slate-400" }),
              /* @__PURE__ */ jsx("span", { children: project.deadline })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "mt-5 pt-3 border-t border-slate-100 grid grid-cols-3 gap-2", children: [
          /* @__PURE__ */ jsx(Link, { to: "/tasks", className: "w-full", children: /* @__PURE__ */ jsx(Button, { variant: "outline", size: "sm", className: "w-full text-2xs py-1", icon: /* @__PURE__ */ jsx(KanbanSquare, { className: "w-3 h-3" }), children: "Tasks" }) }),
          /* @__PURE__ */ jsx(Link, { to: "/chat", className: "w-full", children: /* @__PURE__ */ jsx(Button, { variant: "outline", size: "sm", className: "w-full text-2xs py-1", icon: /* @__PURE__ */ jsx(MessageSquare, { className: "w-3 h-3" }), children: "Chat" }) }),
          /* @__PURE__ */ jsx(Link, { to: `/projects/${project.id}`, className: "w-full", children: /* @__PURE__ */ jsx(Button, { variant: "secondary", size: "sm", className: "w-full text-2xs py-1", children: "Details" }) })
        ] })
      ] }, project.id);
    }) })
  ] });
};
export {
  MyProjectsPage
};
