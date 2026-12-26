import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import {
  Users,
  FolderGit2,
  Activity,
  Search
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import { PageHeader } from "../../components/common/PageHeader";
import { Badge } from "../../components/common/Badge";
import { Card } from "../../components/common/Card";
const AdminDashboardPage = () => {
  const { students, projects, tasks, requests } = useApp();
  const [studentSearch, setStudentSearch] = useState("");
  const [projectSearch, setProjectSearch] = useState("");
  const [activeTab, setActiveTab] = useState("students");
  const filteredStudents = students.filter((s) => {
    if (!studentSearch.trim()) return true;
    const q = studentSearch.toLowerCase();
    return s.name.toLowerCase().includes(q) || s.department.toLowerCase().includes(q) || s.email.toLowerCase().includes(q);
  });
  const filteredProjects = projects.filter((p) => {
    if (!projectSearch.trim()) return true;
    const q = projectSearch.toLowerCase();
    return p.title.toLowerCase().includes(q) || p.leadName.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
  });
  const auditActivities = [
    { id: "aud-1", time: "10:42 AM", action: "New team collaboration request", user: "Priya Sharma", target: "EcoTrack Platform" },
    { id: "aud-2", time: "09:15 AM", action: "Sprint task status updated to Done", user: "Devin Thorne", target: "ESP32 Wi-Fi Setup" },
    { id: "aud-3", time: "Yesterday", action: "New project registered", user: "Liam O\u2019Connor", target: "StudySync Mobile App" },
    { id: "aud-4", time: "2 days ago", action: "Peer review evaluation submitted", user: "Marcus Vance", target: "Alex Rivera (5.0)" },
    { id: "aud-5", time: "3 days ago", action: "Skill level updated to Expert", user: "Alex Rivera", target: "Tailwind CSS" }
  ];
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsx(
      PageHeader,
      {
        title: "Workspace Platform Administration",
        description: "Monitor system-wide student user registries, academic project directories, and collaboration health metrics.",
        breadcrumbs: [
          { label: "Workspace", href: "/dashboard" },
          { label: "Admin Console" }
        ]
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4", children: [
      /* @__PURE__ */ jsxs(Card, { className: "p-5", children: [
        /* @__PURE__ */ jsx("span", { className: "text-2xs font-semibold text-slate-400 uppercase", children: "Registered Students" }),
        /* @__PURE__ */ jsx("p", { className: "text-2xl font-bold font-mono tabular-nums text-slate-900 mt-1", children: students.length }),
        /* @__PURE__ */ jsx("span", { className: "text-2xs text-emerald-600 font-medium", children: "+100% Verified .edu" })
      ] }),
      /* @__PURE__ */ jsxs(Card, { className: "p-5", children: [
        /* @__PURE__ */ jsx("span", { className: "text-2xs font-semibold text-slate-400 uppercase", children: "Active Projects" }),
        /* @__PURE__ */ jsx("p", { className: "text-2xl font-bold font-mono tabular-nums text-indigo-600 mt-1", children: projects.length }),
        /* @__PURE__ */ jsx("span", { className: "text-2xs text-slate-500", children: "Across 5 departments" })
      ] }),
      /* @__PURE__ */ jsxs(Card, { className: "p-5", children: [
        /* @__PURE__ */ jsx("span", { className: "text-2xs font-semibold text-slate-400 uppercase", children: "Total Collaboration Requests" }),
        /* @__PURE__ */ jsx("p", { className: "text-2xl font-bold font-mono tabular-nums text-emerald-600 mt-1", children: requests.length }),
        /* @__PURE__ */ jsxs("span", { className: "text-2xs text-slate-500", children: [
          requests.filter((r) => r.status === "Accepted").length,
          " successfully formed teams"
        ] })
      ] }),
      /* @__PURE__ */ jsxs(Card, { className: "p-5", children: [
        /* @__PURE__ */ jsx("span", { className: "text-2xs font-semibold text-slate-400 uppercase", children: "Active Tasks Tracked" }),
        /* @__PURE__ */ jsx("p", { className: "text-2xl font-bold font-mono tabular-nums text-amber-600 mt-1", children: tasks.length }),
        /* @__PURE__ */ jsx("span", { className: "text-2xs text-slate-500", children: "Kanban workflow items" })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 border-b border-slate-200 pb-2", children: [
      /* @__PURE__ */ jsxs(
        "button",
        {
          onClick: () => setActiveTab("students"),
          className: `flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${activeTab === "students" ? "bg-indigo-600 text-white" : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"}`,
          children: [
            /* @__PURE__ */ jsx(Users, { className: "w-4 h-4" }),
            /* @__PURE__ */ jsxs("span", { children: [
              "Student Directory (",
              students.length,
              ")"
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxs(
        "button",
        {
          onClick: () => setActiveTab("projects"),
          className: `flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${activeTab === "projects" ? "bg-indigo-600 text-white" : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"}`,
          children: [
            /* @__PURE__ */ jsx(FolderGit2, { className: "w-4 h-4" }),
            /* @__PURE__ */ jsxs("span", { children: [
              "Project Directory (",
              projects.length,
              ")"
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxs(
        "button",
        {
          onClick: () => setActiveTab("activity"),
          className: `flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${activeTab === "activity" ? "bg-indigo-600 text-white" : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"}`,
          children: [
            /* @__PURE__ */ jsx(Activity, { className: "w-4 h-4" }),
            /* @__PURE__ */ jsx("span", { children: "System Audit Activity" })
          ]
        }
      )
    ] }),
    activeTab === "students" && /* @__PURE__ */ jsxs("div", { className: "bg-white border border-slate-200 rounded-xl shadow-2xs overflow-hidden", children: [
      /* @__PURE__ */ jsxs("div", { className: "p-4 border-b border-slate-100 flex items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsxs("div", { className: "relative flex-1 max-w-sm", children: [
          /* @__PURE__ */ jsx(Search, { className: "w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5 pointer-events-none" }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "text",
              value: studentSearch,
              onChange: (e) => setStudentSearch(e.target.value),
              placeholder: "Search students by name, email, department...",
              className: "w-full pl-8 pr-3 py-1.5 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-500"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("span", { className: "text-2xs text-slate-400 font-mono", children: [
          "Showing ",
          filteredStudents.length,
          " students"
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxs("table", { className: "w-full text-left text-xs", children: [
        /* @__PURE__ */ jsx("thead", { className: "bg-slate-50 text-slate-500 text-2xs uppercase tracking-wider border-b border-slate-200", children: /* @__PURE__ */ jsxs("tr", { children: [
          /* @__PURE__ */ jsx("th", { className: "py-3 px-4 font-semibold", children: "Student Name" }),
          /* @__PURE__ */ jsx("th", { className: "py-3 px-4 font-semibold", children: "Department" }),
          /* @__PURE__ */ jsx("th", { className: "py-3 px-4 font-semibold", children: "Year" }),
          /* @__PURE__ */ jsx("th", { className: "py-3 px-4 font-semibold", children: "Skills Count" }),
          /* @__PURE__ */ jsx("th", { className: "py-3 px-4 font-semibold", children: "Availability" }),
          /* @__PURE__ */ jsx("th", { className: "py-3 px-4 font-semibold text-right", children: "Rating" })
        ] }) }),
        /* @__PURE__ */ jsx("tbody", { className: "divide-y divide-slate-100", children: filteredStudents.map((s) => /* @__PURE__ */ jsxs("tr", { className: "hover:bg-slate-50/70 transition-colors", children: [
          /* @__PURE__ */ jsx("td", { className: "py-3 px-4", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2.5", children: [
            /* @__PURE__ */ jsx(
              "img",
              {
                src: s.avatar,
                alt: s.name,
                className: "w-7 h-7 rounded-full object-cover border border-slate-200"
              }
            ),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("p", { className: "font-semibold text-slate-900", children: s.name }),
              /* @__PURE__ */ jsx("p", { className: "text-2xs text-slate-400", children: s.email })
            ] })
          ] }) }),
          /* @__PURE__ */ jsx("td", { className: "py-3 px-4 text-slate-700", children: s.department }),
          /* @__PURE__ */ jsx("td", { className: "py-3 px-4", children: /* @__PURE__ */ jsx(Badge, { variant: "indigo", size: "sm", children: s.academicYear }) }),
          /* @__PURE__ */ jsxs("td", { className: "py-3 px-4 font-mono", children: [
            s.skills.length,
            " skills"
          ] }),
          /* @__PURE__ */ jsx("td", { className: "py-3 px-4 text-slate-600", children: s.availability }),
          /* @__PURE__ */ jsxs("td", { className: "py-3 px-4 text-right font-mono font-bold text-amber-600", children: [
            "\u2605 ",
            s.rating
          ] })
        ] }, s.id)) })
      ] }) })
    ] }),
    activeTab === "projects" && /* @__PURE__ */ jsxs("div", { className: "bg-white border border-slate-200 rounded-xl shadow-2xs overflow-hidden", children: [
      /* @__PURE__ */ jsxs("div", { className: "p-4 border-b border-slate-100 flex items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsxs("div", { className: "relative flex-1 max-w-sm", children: [
          /* @__PURE__ */ jsx(Search, { className: "w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5 pointer-events-none" }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "text",
              value: projectSearch,
              onChange: (e) => setProjectSearch(e.target.value),
              placeholder: "Search projects by title, category, lead...",
              className: "w-full pl-8 pr-3 py-1.5 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-500"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("span", { className: "text-2xs text-slate-400 font-mono", children: [
          "Showing ",
          filteredProjects.length,
          " projects"
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxs("table", { className: "w-full text-left text-xs", children: [
        /* @__PURE__ */ jsx("thead", { className: "bg-slate-50 text-slate-500 text-2xs uppercase tracking-wider border-b border-slate-200", children: /* @__PURE__ */ jsxs("tr", { children: [
          /* @__PURE__ */ jsx("th", { className: "py-3 px-4 font-semibold", children: "Project Title" }),
          /* @__PURE__ */ jsx("th", { className: "py-3 px-4 font-semibold", children: "Category" }),
          /* @__PURE__ */ jsx("th", { className: "py-3 px-4 font-semibold", children: "Lead Student" }),
          /* @__PURE__ */ jsx("th", { className: "py-3 px-4 font-semibold", children: "Status" }),
          /* @__PURE__ */ jsx("th", { className: "py-3 px-4 font-semibold", children: "Capacity" }),
          /* @__PURE__ */ jsx("th", { className: "py-3 px-4 font-semibold text-right", children: "Deadline" })
        ] }) }),
        /* @__PURE__ */ jsx("tbody", { className: "divide-y divide-slate-100", children: filteredProjects.map((p) => /* @__PURE__ */ jsxs("tr", { className: "hover:bg-slate-50/70 transition-colors", children: [
          /* @__PURE__ */ jsx("td", { className: "py-3 px-4 font-semibold text-slate-900 max-w-xs truncate", children: p.title }),
          /* @__PURE__ */ jsx("td", { className: "py-3 px-4 text-slate-600", children: p.category }),
          /* @__PURE__ */ jsx("td", { className: "py-3 px-4 text-slate-800", children: p.leadName }),
          /* @__PURE__ */ jsx("td", { className: "py-3 px-4", children: /* @__PURE__ */ jsx(Badge, { variant: p.status === "Recruiting" ? "emerald" : "indigo", size: "sm", children: p.status }) }),
          /* @__PURE__ */ jsxs("td", { className: "py-3 px-4 font-mono", children: [
            p.members.length,
            "/",
            p.maxTeamSize,
            " members"
          ] }),
          /* @__PURE__ */ jsx("td", { className: "py-3 px-4 text-right font-mono text-slate-500", children: p.deadline })
        ] }, p.id)) })
      ] }) })
    ] }),
    activeTab === "activity" && /* @__PURE__ */ jsx("div", { className: "bg-white border border-slate-200 rounded-xl divide-y divide-slate-100 shadow-2xs", children: auditActivities.map((aud) => /* @__PURE__ */ jsxs("div", { className: "p-4 flex items-center justify-between gap-4 text-xs", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsx("div", { className: "w-2 h-2 rounded-full bg-indigo-500 shrink-0" }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs("p", { className: "font-semibold text-slate-800", children: [
            aud.user,
            " ",
            /* @__PURE__ */ jsxs("span", { className: "font-normal text-slate-600", children: [
              "\u2014 ",
              aud.action
            ] })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "text-2xs text-slate-400", children: aud.target })
        ] })
      ] }),
      /* @__PURE__ */ jsx("span", { className: "text-2xs font-mono text-slate-400 shrink-0", children: aud.time })
    ] }, aud.id)) })
  ] });
};
export {
  AdminDashboardPage
};
