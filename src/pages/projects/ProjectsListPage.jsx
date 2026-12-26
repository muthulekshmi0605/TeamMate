import { jsx, jsxs } from "react/jsx-runtime";
import { useState, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Search,
  Bookmark,
  BookmarkCheck,
  Users,
  LayoutGrid,
  List,
  CheckCircle2,
  FolderGit2,
  Plus
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import { PageHeader } from "../../components/common/PageHeader";
import { Button } from "../../components/common/Button";
import { Badge } from "../../components/common/Badge";
import { Card } from "../../components/common/Card";
import { Modal } from "../../components/common/Modal";
import { EmptyState } from "../../components/common/EmptyState";
const ProjectsListPage = () => {
  const { projects, toggleBookmark, sendRequest, currentUser } = useApp();
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get("search") || "";
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [viewMode, setViewMode] = useState("grid");
  const [joinModalProject, setJoinModalProject] = useState(null);
  const [joinRole, setJoinRole] = useState("");
  const [joinMessage, setJoinMessage] = useState("");
  const [joinNotice, setJoinNotice] = useState(false);
  const categories = [
    "All",
    "Web Development",
    "Machine Learning",
    "Mobile App",
    "Cybersecurity",
    "Blockchain"
  ];
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      if (selectedCategory !== "All" && project.category !== selectedCategory) {
        return false;
      }
      if (statusFilter !== "All" && project.status !== statusFilter) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = project.title.toLowerCase().includes(q);
        const matchesTagline = project.tagline.toLowerCase().includes(q);
        const matchesLead = project.leadName.toLowerCase().includes(q);
        const matchesSkill = project.requiredSkills.some((s) => s.name.toLowerCase().includes(q));
        if (!matchesTitle && !matchesTagline && !matchesLead && !matchesSkill) {
          return false;
        }
      }
      return true;
    });
  }, [projects, selectedCategory, statusFilter, searchQuery]);
  const handleOpenJoinModal = (project) => {
    setJoinModalProject(project);
    setJoinRole(project.openRoles[0] || "Frontend Developer");
    setJoinMessage(`Hi ${project.leadName}, I would love to collaborate on ${project.title}. My primary skills match your requirements!`);
  };
  const handleSendJoinRequest = (e) => {
    e.preventDefault();
    if (!joinModalProject) return;
    sendRequest({
      projectId: joinModalProject.id,
      receiverId: joinModalProject.leadId,
      roleRequested: joinRole,
      message: joinMessage,
      type: "join"
    });
    setJoinNotice(true);
    setTimeout(() => {
      setJoinNotice(false);
      setJoinModalProject(null);
    }, 1200);
  };
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsx(
      PageHeader,
      {
        title: "Explore projects",
        description: "Discover projects and teams looking for skilled collaborators.",
        breadcrumbs: [
          { label: "Workspace", href: "/dashboard" },
          { label: "Projects" }
        ],
        action: /* @__PURE__ */ jsx(Link, { to: "/projects/new", children: /* @__PURE__ */ jsx(Button, { size: "sm", icon: /* @__PURE__ */ jsx(Plus, { className: "w-4 h-4" }), children: "Create Project" }) })
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "bg-white/95 backdrop-blur-xl border border-white/80 rounded-2xl p-5 shadow-xl shadow-purple-950/10 space-y-4", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3", children: [
        /* @__PURE__ */ jsxs("div", { className: "relative flex-1", children: [
          /* @__PURE__ */ jsx(Search, { className: "w-4 h-4 text-purple-400 absolute left-3 top-2.5 pointer-events-none" }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "text",
              value: searchQuery,
              onChange: (e) => setSearchQuery(e.target.value),
              placeholder: "Search by title, technology (e.g. React, PyTorch), or team lead...",
              className: "w-full pl-9 pr-3 py-2 text-xs bg-purple-50/50 border border-purple-100 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-400/20"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxs(
            "select",
            {
              value: statusFilter,
              onChange: (e) => setStatusFilter(e.target.value),
              className: "px-3 py-2 text-xs border border-purple-100 rounded-xl bg-purple-50/50 focus:outline-none focus:border-purple-500 font-medium",
              children: [
                /* @__PURE__ */ jsx("option", { value: "All", children: "All Statuses" }),
                /* @__PURE__ */ jsx("option", { value: "Recruiting", children: "Recruiting Only" }),
                /* @__PURE__ */ jsx("option", { value: "In Progress", children: "In Progress" })
              ]
            }
          ),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center border border-purple-100 rounded-xl p-0.5 bg-purple-50/50", children: [
            /* @__PURE__ */ jsx(
              "button",
              {
                onClick: () => setViewMode("grid"),
                className: `p-1.5 rounded-lg transition-colors ${viewMode === "grid" ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-xs" : "text-slate-400 hover:text-slate-700"}`,
                "aria-label": "Grid View",
                children: /* @__PURE__ */ jsx(LayoutGrid, { className: "w-4 h-4" })
              }
            ),
            /* @__PURE__ */ jsx(
              "button",
              {
                onClick: () => setViewMode("list"),
                className: `p-1.5 rounded-lg transition-colors ${viewMode === "list" ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-xs" : "text-slate-400 hover:text-slate-700"}`,
                "aria-label": "List View",
                children: /* @__PURE__ */ jsx(List, { className: "w-4 h-4" })
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "flex items-center gap-1.5 overflow-x-auto pb-1 pt-1 border-t border-purple-50", children: categories.map((cat) => /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => setSelectedCategory(cat),
          className: `px-3 py-1.5 text-xs font-semibold rounded-xl whitespace-nowrap transition-all cursor-pointer ${selectedCategory === cat ? "bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-600 text-white shadow-md shadow-purple-600/30" : "bg-purple-50/60 text-purple-900/80 hover:bg-purple-100 hover:text-purple-950"}`,
          children: cat
        },
        cat
      )) })
    ] }),
    filteredProjects.length === 0 ? /* @__PURE__ */ jsx(
      EmptyState,
      {
        icon: /* @__PURE__ */ jsx(FolderGit2, { className: "w-6 h-6 text-slate-400" }),
        title: "No projects match your filter",
        description: "Try broadening your search term or exploring different engineering categories.",
        actionLabel: "Clear all filters",
        onAction: () => {
          setSearchQuery("");
          setSelectedCategory("All");
          setStatusFilter("All");
        }
      }
    ) : viewMode === "grid" ? /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5", children: filteredProjects.map((project) => {
      const isMember = project.members.some((m) => m.studentId === currentUser.id);
      const openSpots = Math.max(0, project.maxTeamSize - project.members.length);
      return /* @__PURE__ */ jsxs(
        Card,
        {
          hoverable: true,
          className: "flex flex-col justify-between group h-full",
          children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-start justify-between gap-2 mb-3", children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsx(
                    "img",
                    {
                      src: project.leadAvatar,
                      alt: project.leadName,
                      className: "w-7 h-7 rounded-full object-cover border border-slate-200"
                    }
                  ),
                  /* @__PURE__ */ jsxs("div", { children: [
                    /* @__PURE__ */ jsx("p", { className: "text-2xs font-semibold text-slate-800 leading-none", children: project.leadName }),
                    /* @__PURE__ */ jsx("p", { className: "text-2xs text-slate-400 mt-0.5", children: project.leadDepartment.split("&")[0] })
                  ] })
                ] }),
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    onClick: (e) => {
                      e.stopPropagation();
                      toggleBookmark(project.id);
                    },
                    className: "text-slate-400 hover:text-indigo-600 p-1 rounded-md transition-colors",
                    title: project.isBookmarked ? "Remove bookmark" : "Bookmark project",
                    children: project.isBookmarked ? /* @__PURE__ */ jsx(BookmarkCheck, { className: "w-4 h-4 text-indigo-600 fill-indigo-600" }) : /* @__PURE__ */ jsx(Bookmark, { className: "w-4 h-4" })
                  }
                )
              ] }),
              /* @__PURE__ */ jsx(Link, { to: `/projects/${project.id}`, children: /* @__PURE__ */ jsx("h3", { className: "text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-2", children: project.title }) }),
              /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed", children: project.tagline }),
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-2xs text-slate-500 mt-3 pt-3 border-t border-slate-100 flex-wrap", children: [
                /* @__PURE__ */ jsx("span", { className: "font-medium text-slate-700", children: project.category }),
                /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: "\xB7" }),
                /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1 font-mono", children: [
                  /* @__PURE__ */ jsx(Users, { className: "w-3 h-3 text-slate-400" }),
                  project.members.length,
                  "/",
                  project.maxTeamSize,
                  " filled"
                ] }),
                /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: "\xB7" }),
                /* @__PURE__ */ jsx("span", { className: "font-mono", children: project.deadline })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap gap-1 mt-3", children: [
                project.requiredSkills.slice(0, 3).map((sk) => /* @__PURE__ */ jsx(
                  "span",
                  {
                    className: "text-2xs px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium",
                    children: sk.name
                  },
                  sk.name
                )),
                project.requiredSkills.length > 3 && /* @__PURE__ */ jsxs("span", { className: "text-2xs text-slate-400 self-center", children: [
                  "+",
                  project.requiredSkills.length - 3,
                  " more"
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2", children: [
              /* @__PURE__ */ jsxs(
                Badge,
                {
                  variant: project.status === "Recruiting" ? "emerald" : project.status === "In Progress" ? "indigo" : "slate",
                  children: [
                    project.status,
                    " (",
                    openSpots,
                    " open)"
                  ]
                }
              ),
              isMember ? /* @__PURE__ */ jsx(Link, { to: `/projects/${project.id}`, children: /* @__PURE__ */ jsx(Button, { size: "sm", variant: "outline", children: "View Workspace" }) }) : openSpots > 0 ? /* @__PURE__ */ jsx(
                Button,
                {
                  size: "sm",
                  variant: "primary",
                  onClick: () => handleOpenJoinModal(project),
                  children: "Request to Join"
                }
              ) : /* @__PURE__ */ jsx(Link, { to: `/projects/${project.id}`, children: /* @__PURE__ */ jsx(Button, { size: "sm", variant: "ghost", children: "Details" }) })
            ] })
          ]
        },
        project.id
      );
    }) }) : (
      /* List View */
      /* @__PURE__ */ jsx("div", { className: "bg-white border border-slate-200 rounded-xl divide-y divide-slate-100 shadow-2xs overflow-hidden", children: filteredProjects.map((project) => {
        const isMember = project.members.some((m) => m.studentId === currentUser.id);
        const openSpots = Math.max(0, project.maxTeamSize - project.members.length);
        return /* @__PURE__ */ jsxs(
          "div",
          {
            className: "p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/60 transition-colors",
            children: [
              /* @__PURE__ */ jsxs("div", { className: "space-y-1.5 flex-1", children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                  /* @__PURE__ */ jsx(Badge, { variant: project.status === "Recruiting" ? "emerald" : "indigo", children: project.status }),
                  /* @__PURE__ */ jsx("span", { className: "text-2xs text-slate-400", children: "\xB7" }),
                  /* @__PURE__ */ jsx("span", { className: "text-2xs font-medium text-slate-500", children: project.category })
                ] }),
                /* @__PURE__ */ jsx(Link, { to: `/projects/${project.id}`, children: /* @__PURE__ */ jsx("h3", { className: "text-sm font-bold text-slate-900 hover:text-indigo-600 transition-colors", children: project.title }) }),
                /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-500 line-clamp-1", children: project.tagline }),
                /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 text-2xs text-slate-500 pt-1 flex-wrap", children: [
                  /* @__PURE__ */ jsxs("span", { children: [
                    "Lead: ",
                    project.leadName
                  ] }),
                  /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: "\xB7" }),
                  /* @__PURE__ */ jsxs("span", { className: "font-mono", children: [
                    "Deadline: ",
                    project.deadline
                  ] }),
                  /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: "\xB7" }),
                  /* @__PURE__ */ jsxs("span", { className: "font-mono", children: [
                    "Team: ",
                    project.members.length,
                    "/",
                    project.maxTeamSize
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    onClick: () => toggleBookmark(project.id),
                    className: "p-2 text-slate-400 hover:text-indigo-600 rounded-lg border border-slate-200",
                    title: "Bookmark",
                    children: project.isBookmarked ? /* @__PURE__ */ jsx(BookmarkCheck, { className: "w-4 h-4 text-indigo-600 fill-indigo-600" }) : /* @__PURE__ */ jsx(Bookmark, { className: "w-4 h-4" })
                  }
                ),
                /* @__PURE__ */ jsx(Link, { to: `/projects/${project.id}`, children: /* @__PURE__ */ jsx(Button, { size: "sm", variant: "outline", children: "Details" }) }),
                !isMember && openSpots > 0 && /* @__PURE__ */ jsx(
                  Button,
                  {
                    size: "sm",
                    variant: "primary",
                    onClick: () => handleOpenJoinModal(project),
                    children: "Join"
                  }
                )
              ] })
            ]
          },
          project.id
        );
      }) })
    ),
    joinModalProject && /* @__PURE__ */ jsx(
      Modal,
      {
        isOpen: true,
        onClose: () => setJoinModalProject(null),
        title: `Join "${joinModalProject.title}"`,
        description: "Submit your application to the student project lead.",
        children: joinNotice ? /* @__PURE__ */ jsxs("div", { className: "p-4 bg-emerald-50 text-emerald-800 rounded-lg text-xs flex items-center gap-2", children: [
          /* @__PURE__ */ jsx(CheckCircle2, { className: "w-5 h-5 text-emerald-600 shrink-0" }),
          /* @__PURE__ */ jsx("span", { children: "Application sent! The project lead has been notified." })
        ] }) : /* @__PURE__ */ jsxs("form", { onSubmit: handleSendJoinRequest, className: "space-y-4", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "block text-xs font-semibold text-slate-700 mb-1", children: "Desired Team Role" }),
            /* @__PURE__ */ jsx(
              "select",
              {
                value: joinRole,
                onChange: (e) => setJoinRole(e.target.value),
                className: "w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-indigo-500",
                children: joinModalProject.openRoles.length > 0 ? joinModalProject.openRoles.map((role) => /* @__PURE__ */ jsx("option", { value: role, children: role }, role)) : /* @__PURE__ */ jsx("option", { value: "Contributor", children: "General Contributor" })
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "block text-xs font-semibold text-slate-700 mb-1", children: "Why are you interested in this project?" }),
            /* @__PURE__ */ jsx(
              "textarea",
              {
                rows: 4,
                value: joinMessage,
                onChange: (e) => setJoinMessage(e.target.value),
                className: "w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500",
                required: true
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "p-3 bg-slate-50 rounded-lg border border-slate-100 text-2xs text-slate-500", children: [
            "Your profile skills (",
            currentUser.skills.map((s) => s.name).slice(0, 4).join(", "),
            ") will be attached to this application."
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex justify-end gap-2 pt-2", children: [
            /* @__PURE__ */ jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                size: "sm",
                onClick: () => setJoinModalProject(null),
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsx(Button, { type: "submit", size: "sm", children: "Send Application" })
          ] })
        ] })
      }
    )
  ] });
};
export {
  ProjectsListPage
};
