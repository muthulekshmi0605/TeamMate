import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Search,
  FolderGit2,
  PlusCircle,
  Sparkles,
  UserPlus,
  Users,
  KanbanSquare,
  MessageSquare,
  FileText,
  Star,
  User,
  Sliders,
  Settings,
  ShieldCheck,
  GraduationCap,
  Bell
} from "lucide-react";
import { useApp } from "../../context/AppContext";
const Sidebar = ({ isOpen, onClose }) => {
  const { requests, notifications } = useApp();
  const pendingRequestsCount = requests.filter((r) => r.status === "Pending").length;
  const unreadNotifsCount = notifications.filter((n) => !n.read).length;
  const navSections = [
    {
      title: "COLLABORATION",
      items: [
        { label: "Dashboard", to: "/dashboard", icon: LayoutDashboard },
        { label: "Find Projects", to: "/projects", icon: Search },
        { label: "My Projects", to: "/my-projects", icon: FolderGit2 },
        { label: "Create Project", to: "/projects/new", icon: PlusCircle },
        { label: "Smart Matches", to: "/matches", icon: Sparkles, highlight: true },
        {
          label: "Requests",
          to: "/requests",
          icon: UserPlus,
          badge: pendingRequestsCount > 0 ? pendingRequestsCount : void 0
        },
        { label: "My Team", to: "/team", icon: Users }
      ]
    },
    {
      title: "PROJECT WORKSPACE",
      items: [
        { label: "Tasks & Kanban", to: "/tasks", icon: KanbanSquare },
        { label: "Team Chat", to: "/chat", icon: MessageSquare },
        { label: "Shared Files", to: "/files", icon: FileText },
        { label: "Peer Reviews", to: "/reviews", icon: Star }
      ]
    },
    {
      title: "PROFILE & ADMIN",
      items: [
        { label: "My Profile", to: "/profile", icon: User },
        { label: "Skills Matrix", to: "/skills", icon: Sliders },
        {
          label: "Notifications",
          to: "/notifications",
          icon: Bell,
          badge: unreadNotifsCount > 0 ? unreadNotifsCount : void 0
        },
        { label: "Settings", to: "/settings", icon: Settings },
        { label: "Mentor Portal", to: "/mentor", icon: GraduationCap },
        { label: "Admin Console", to: "/admin", icon: ShieldCheck }
      ]
    }
  ];
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    isOpen && /* @__PURE__ */ jsx(
      "div",
      {
        className: "fixed inset-0 z-40 bg-slate-950/70 backdrop-blur-sm lg:hidden",
        onClick: onClose,
        "aria-hidden": "true"
      }
    ),
    /* @__PURE__ */ jsxs(
      "aside",
      {
        className: `fixed inset-y-0 left-0 z-50 w-68 bg-[#181035]/90 backdrop-blur-2xl border-r border-white/10 flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 shadow-2xl shadow-purple-950/50 ${isOpen ? "translate-x-0" : "-translate-x-full"}`,
        children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 px-6 h-20 border-b border-white/10 shrink-0", children: [
            /* @__PURE__ */ jsx("div", { className: "w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 flex items-center justify-center text-white font-extrabold shadow-lg shadow-purple-500/30", children: /* @__PURE__ */ jsx("span", { className: "text-lg tracking-tighter", children: "T" }) }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("h1", { className: "font-extrabold text-white text-sm tracking-tight leading-tight", children: "Teammate" }),
              /* @__PURE__ */ jsx("p", { className: "text-2xs text-purple-300/70 font-medium", children: "Find the Right People. Build Better Projects." })
            ] })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "flex-1 overflow-y-auto px-3.5 py-5 space-y-6", children: navSections.map((section, idx) => /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h2", { className: "px-3 mb-2.5 text-2xs font-extrabold uppercase tracking-widest text-purple-300/50", children: section.title }),
            /* @__PURE__ */ jsx("div", { className: "space-y-1", children: section.items.map((item) => {
              const Icon = item.icon;
              return /* @__PURE__ */ jsxs(
                NavLink,
                {
                  to: item.to,
                  onClick: onClose,
                  className: ({ isActive }) => `flex items-center justify-between px-3.5 py-2.5 text-xs font-semibold rounded-xl transition-all duration-200 group ${isActive ? "bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-600 text-white shadow-lg shadow-purple-600/35 font-bold translate-x-0.5" : "text-slate-300 hover:text-white hover:bg-white/10"}`,
                  children: [
                    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 truncate", children: [
                      /* @__PURE__ */ jsx(
                        Icon,
                        {
                          className: `w-4 h-4 shrink-0 transition-transform group-hover:scale-110 ${item.highlight ? "text-pink-400" : "text-purple-300/80 group-hover:text-white"}`
                        }
                      ),
                      /* @__PURE__ */ jsx("span", { className: "truncate", children: item.label })
                    ] }),
                    item.badge !== void 0 && /* @__PURE__ */ jsx("span", { className: "ml-auto text-2xs font-bold px-2 py-0.5 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-xs font-mono", children: item.badge })
                  ]
                },
                item.to
              );
            }) })
          ] }, idx)) }),
          /* @__PURE__ */ jsx("div", { className: "p-4 border-t border-white/10 shrink-0 bg-white/5", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between px-1 text-2xs text-purple-200/70", children: [
            /* @__PURE__ */ jsx("span", { children: "Local mock workspace" }),
            /* @__PURE__ */ jsx("span", { className: "font-bold text-pink-400", children: "Demo" })
          ] }) })
        ]
      }
    )
  ] });
};
export {
  Sidebar
};
