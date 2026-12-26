import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FolderGit2,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Plus,
  ChevronRight,
  TrendingUp,
  MoreHorizontal,
  Check,
  Globe,
  Search,
  Heart
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import { Card } from "../../components/common/Card";
import { Button } from "../../components/common/Button";
import { Modal } from "../../components/common/Modal";
const DashboardPage = () => {
  const {
    currentUser,
    projects,
    tasks,
    requests,
    getSmartMatches,
    sendRequest,
    updateTaskStatus
  } = useApp();
  const navigate = useNavigate();
  const [requestModalCandidate, setRequestModalCandidate] = useState(null);
  const [requestRole, setRequestRole] = useState("Frontend Contributor");
  const [requestMsg, setRequestMsg] = useState("");
  const [requestSentNotice, setRequestSentNotice] = useState(false);
  const myProjects = projects.filter((p) => p.members.some((m) => m.studentId === currentUser.id));
  const activeTasks = tasks.filter((t) => t.status !== "done" && (!t.assigneeId || t.assigneeId === currentUser.id));
  const pendingRequests = requests.filter((r) => r.status === "Pending" && r.receiverId === currentUser.id);
  const matches = getSmartMatches().slice(0, 3);
  const [quickTasks, setQuickTasks] = useState([
    { id: "qt-1", label: "UI Design Review", done: true, tag: "Design" },
    { id: "qt-2", label: "Team Meeting at 3 PM", done: true, tag: "Sprint" },
    { id: "qt-3", label: "Send Project Updates", done: false, tag: "Lead" }
  ]);
  const toggleQuickTask = (id) => {
    setQuickTasks((prev) => prev.map((t) => t.id === id ? { ...t, done: !t.done } : t));
  };
  const handleSendInvite = (e) => {
    e.preventDefault();
    if (!requestModalCandidate) return;
    const leadProject = projects.find((p) => p.leadId === currentUser.id) || projects[0];
    sendRequest({
      projectId: leadProject.id,
      receiverId: requestModalCandidate.student.id,
      roleRequested: requestRole,
      message: requestMsg || `Hi ${requestModalCandidate.student.name}, would love to invite you to collaborate on ${leadProject.title}!`,
      type: "invite"
    });
    setRequestSentNotice(true);
    setTimeout(() => {
      setRequestSentNotice(false);
      setRequestModalCandidate(null);
      setRequestMsg("");
    }, 1200);
  };
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5", children: [
      /* @__PURE__ */ jsxs(Card, { hoverable: true, onClick: () => navigate("/my-projects"), className: "flex items-center justify-between p-5 bg-white/95", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("span", { className: "text-2xs font-bold text-slate-500 uppercase tracking-wider block", children: "Active Projects" }),
          /* @__PURE__ */ jsx("div", { className: "flex items-baseline gap-2 mt-1", children: /* @__PURE__ */ jsxs("span", { className: "text-2xl sm:text-3xl font-extrabold font-mono text-slate-900 tabular-nums", children: [
            myProjects.length,
            " Teams"
          ] }) }),
          /* @__PURE__ */ jsxs("p", { className: "text-2xs text-purple-600 font-semibold mt-1", children: [
            projects.length,
            " across Teammate"
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-end gap-1", children: [
          /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-1 text-2xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/60 shadow-2xs", children: [
            /* @__PURE__ */ jsx(TrendingUp, { className: "w-3 h-3 text-emerald-600" }),
            "+18.2%"
          ] }),
          /* @__PURE__ */ jsx("div", { className: "w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white shadow-sm mt-1", children: /* @__PURE__ */ jsx(FolderGit2, { className: "w-5 h-5" }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs(Card, { hoverable: true, onClick: () => navigate("/tasks"), className: "flex items-center justify-between p-5 bg-white/95", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("span", { className: "text-2xs font-bold text-slate-500 uppercase tracking-wider block", children: "Tasks Completed" }),
          /* @__PURE__ */ jsx("div", { className: "flex items-baseline gap-2 mt-1", children: /* @__PURE__ */ jsx("span", { className: "text-2xl sm:text-3xl font-extrabold font-mono text-slate-900 tabular-nums", children: "86" }) }),
          /* @__PURE__ */ jsxs("p", { className: "text-2xs text-indigo-600 font-semibold mt-1", children: [
            activeTasks.length,
            " in active sprint"
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-md shadow-indigo-500/30", children: /* @__PURE__ */ jsx(Check, { className: "w-6 h-6 stroke-[3]" }) })
      ] }),
      /* @__PURE__ */ jsxs(Card, { hoverable: true, onClick: () => navigate("/matches"), className: "flex items-center justify-between p-5 bg-white/95", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("span", { className: "text-2xs font-bold text-slate-500 uppercase tracking-wider block", children: "Teammate Matches" }),
          /* @__PURE__ */ jsx("div", { className: "flex items-baseline gap-2 mt-1", children: /* @__PURE__ */ jsx("span", { className: "text-2xl sm:text-3xl font-extrabold font-mono text-slate-900 tabular-nums", children: "1,250" }) }),
          /* @__PURE__ */ jsx("p", { className: "text-2xs text-purple-600 font-semibold mt-1", children: "High compatibility" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsx(
            "img",
            {
              src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
              alt: "Teammate avatar",
              className: "w-12 h-12 rounded-2xl object-cover ring-2 ring-purple-400 shadow-md"
            }
          ),
          /* @__PURE__ */ jsx("span", { className: "absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs(Card, { hoverable: true, onClick: () => navigate("/requests"), className: "flex items-center justify-between p-5 bg-white/95", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("span", { className: "text-2xs font-bold text-slate-500 uppercase tracking-wider block", children: "Match Success" }),
          /* @__PURE__ */ jsx("div", { className: "flex items-baseline gap-2 mt-1", children: /* @__PURE__ */ jsx("span", { className: "text-2xl sm:text-3xl font-extrabold font-mono text-slate-900 tabular-nums", children: "94.8%" }) }),
          /* @__PURE__ */ jsxs("p", { className: "text-2xs text-pink-600 font-semibold mt-1", children: [
            pendingRequests.length,
            " pending review"
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-end gap-1", children: [
          /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-1 text-2xs font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200/60 shadow-2xs", children: [
            /* @__PURE__ */ jsx(TrendingUp, { className: "w-3 h-3 text-rose-600" }),
            "+5.4%"
          ] }),
          /* @__PURE__ */ jsx("div", { className: "w-10 h-10 rounded-xl bg-gradient-to-tr from-pink-500 to-rose-500 flex items-center justify-center text-white shadow-sm mt-1", children: /* @__PURE__ */ jsx(Sparkles, { className: "w-5 h-5" }) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [
      /* @__PURE__ */ jsx("div", { className: "lg:col-span-2", children: /* @__PURE__ */ jsxs(Card, { className: "p-6 bg-white/95", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-4", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h2", { className: "text-base font-extrabold text-slate-900", children: "Sprint Velocity & Telemetry" }),
            /* @__PURE__ */ jsx("p", { className: "text-2xs text-slate-500", children: "Weekly commit cadence and hardware sensor streaming metrics" })
          ] }),
          /* @__PURE__ */ jsx("button", { className: "text-slate-400 hover:text-slate-600 p-1 rounded-lg", children: /* @__PURE__ */ jsx(MoreHorizontal, { className: "w-5 h-5" }) })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "relative w-full h-56 pt-2", children: /* @__PURE__ */ jsxs("svg", { className: "w-full h-full overflow-visible", viewBox: "0 0 600 200", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [
          /* @__PURE__ */ jsx("line", { x1: "40", y1: "30", x2: "580", y2: "30", stroke: "#f1f5f9", strokeDasharray: "4 4" }),
          /* @__PURE__ */ jsx("line", { x1: "40", y1: "75", x2: "580", y2: "75", stroke: "#f1f5f9", strokeDasharray: "4 4" }),
          /* @__PURE__ */ jsx("line", { x1: "40", y1: "120", x2: "580", y2: "120", stroke: "#f1f5f9", strokeDasharray: "4 4" }),
          /* @__PURE__ */ jsx("line", { x1: "40", y1: "165", x2: "580", y2: "165", stroke: "#e2e8f0" }),
          /* @__PURE__ */ jsx("text", { x: "15", y: "34", fill: "#94a3b8", fontSize: "11", fontFamily: "JetBrains Mono", children: "10k" }),
          /* @__PURE__ */ jsx("text", { x: "15", y: "79", fill: "#94a3b8", fontSize: "11", fontFamily: "JetBrains Mono", children: "8k" }),
          /* @__PURE__ */ jsx("text", { x: "15", y: "124", fill: "#94a3b8", fontSize: "11", fontFamily: "JetBrains Mono", children: "5k" }),
          /* @__PURE__ */ jsx("text", { x: "15", y: "169", fill: "#94a3b8", fontSize: "11", fontFamily: "JetBrains Mono", children: "00" }),
          /* @__PURE__ */ jsx("rect", { x: "180", y: "70", width: "10", height: "95", rx: "5", fill: "#f43f5e", opacity: "0.85" }),
          /* @__PURE__ */ jsx("rect", { x: "230", y: "50", width: "10", height: "115", rx: "5", fill: "#8b5cf6", opacity: "0.85" }),
          /* @__PURE__ */ jsx("rect", { x: "330", y: "80", width: "10", height: "85", rx: "5", fill: "#d946ef", opacity: "0.85" }),
          /* @__PURE__ */ jsx("rect", { x: "420", y: "40", width: "10", height: "125", rx: "5", fill: "#ec4899", opacity: "0.9" }),
          /* @__PURE__ */ jsx("rect", { x: "470", y: "60", width: "10", height: "105", rx: "5", fill: "#6366f1", opacity: "0.85" }),
          /* @__PURE__ */ jsx("rect", { x: "520", y: "35", width: "10", height: "130", rx: "5", fill: "#a855f7", opacity: "0.9" }),
          /* @__PURE__ */ jsxs("defs", { children: [
            /* @__PURE__ */ jsxs("linearGradient", { id: "purplePinkGrad", x1: "0", y1: "0", x2: "0", y2: "1", children: [
              /* @__PURE__ */ jsx("stop", { offset: "0%", stopColor: "#ec4899", stopOpacity: "0.55" }),
              /* @__PURE__ */ jsx("stop", { offset: "60%", stopColor: "#8b5cf6", stopOpacity: "0.25" }),
              /* @__PURE__ */ jsx("stop", { offset: "100%", stopColor: "#3b0764", stopOpacity: "0.0" })
            ] }),
            /* @__PURE__ */ jsxs("linearGradient", { id: "blueVioletGrad", x1: "0", y1: "0", x2: "0", y2: "1", children: [
              /* @__PURE__ */ jsx("stop", { offset: "0%", stopColor: "#6366f1", stopOpacity: "0.45" }),
              /* @__PURE__ */ jsx("stop", { offset: "100%", stopColor: "#6366f1", stopOpacity: "0.0" })
            ] })
          ] }),
          /* @__PURE__ */ jsx(
            "path",
            {
              d: "M 60 165 C 100 130, 140 100, 180 120 C 220 140, 260 60, 310 80 C 360 100, 400 40, 450 65 C 500 90, 530 45, 570 50 L 570 165 L 60 165 Z",
              fill: "url(#purplePinkGrad)"
            }
          ),
          /* @__PURE__ */ jsx(
            "path",
            {
              d: "M 60 165 C 110 150, 160 140, 210 125 C 260 110, 310 135, 360 105 C 410 75, 460 115, 510 90 C 540 75, 560 65, 570 70 L 570 165 L 60 165 Z",
              fill: "url(#blueVioletGrad)"
            }
          ),
          /* @__PURE__ */ jsx(
            "path",
            {
              d: "M 60 140 C 110 125, 150 90, 210 100 C 270 110, 310 70, 360 85 C 410 100, 470 50, 520 60 C 545 65, 560 55, 570 52",
              stroke: "#ffffff",
              strokeWidth: "3",
              strokeLinecap: "round",
              filter: "drop-shadow(0px 4px 6px rgba(168, 85, 247, 0.6))"
            }
          ),
          /* @__PURE__ */ jsx("circle", { cx: "210", cy: "100", r: "4", fill: "#ffffff", stroke: "#ec4899", strokeWidth: "2.5" }),
          /* @__PURE__ */ jsx("circle", { cx: "360", cy: "85", r: "4", fill: "#ffffff", stroke: "#8b5cf6", strokeWidth: "2.5" }),
          /* @__PURE__ */ jsx("circle", { cx: "520", cy: "60", r: "4", fill: "#ffffff", stroke: "#6366f1", strokeWidth: "2.5" }),
          /* @__PURE__ */ jsx("text", { x: "75", y: "188", fill: "#64748b", fontSize: "11", fontWeight: "600", children: "Jan" }),
          /* @__PURE__ */ jsx("text", { x: "200", y: "188", fill: "#64748b", fontSize: "11", fontWeight: "600", children: "Feb" }),
          /* @__PURE__ */ jsx("text", { x: "340", y: "188", fill: "#64748b", fontSize: "11", fontWeight: "600", children: "Mar" }),
          /* @__PURE__ */ jsx("text", { x: "470", y: "188", fill: "#64748b", fontSize: "11", fontWeight: "600", children: "Apr" })
        ] }) }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 pt-4 border-t border-slate-100 flex-wrap", children: [
          /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-purple-50 text-purple-900 border border-purple-100 text-xs font-bold", children: [
            /* @__PURE__ */ jsx("span", { className: "w-5 h-5 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 text-white flex items-center justify-center text-2xs", children: "\u2605" }),
            /* @__PURE__ */ jsx("span", { children: "350 Commits Logged" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-pink-50 text-pink-900 border border-pink-100 text-xs font-bold", children: [
            /* @__PURE__ */ jsx("span", { className: "w-5 h-5 rounded-lg bg-gradient-to-r from-pink-500 to-rose-500 text-white flex items-center justify-center text-2xs", children: "+" }),
            /* @__PURE__ */ jsx("span", { children: "6,540 Lines Delivered" })
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsxs(Card, { className: "p-6 bg-white/95 h-full flex flex-col justify-between", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-4", children: [
            /* @__PURE__ */ jsx("h2", { className: "text-base font-extrabold text-slate-900", children: "Your Projects" }),
            /* @__PURE__ */ jsx("button", { className: "text-slate-400 hover:text-slate-600 p-1 rounded-lg", children: /* @__PURE__ */ jsx(MoreHorizontal, { className: "w-5 h-5" }) })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxs("div", { className: "p-3.5 rounded-xl bg-purple-50/50 border border-purple-100/70 hover:bg-purple-50 transition-colors", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-2", children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2.5", children: [
                  /* @__PURE__ */ jsx("div", { className: "w-7 h-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center shadow-xs", children: /* @__PURE__ */ jsx(Check, { className: "w-4 h-4 stroke-[3]" }) }),
                  /* @__PURE__ */ jsx("span", { className: "text-xs font-bold text-slate-900", children: "EcoTrack Sustainability" })
                ] }),
                /* @__PURE__ */ jsx("span", { className: "text-xs font-extrabold font-mono text-purple-900 tabular-nums", children: "78%" })
              ] }),
              /* @__PURE__ */ jsx("div", { className: "w-full bg-purple-100 h-2 rounded-full overflow-hidden", children: /* @__PURE__ */ jsx("div", { className: "bg-gradient-to-r from-indigo-500 to-purple-600 h-full rounded-full", style: { width: "78%" } }) })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "p-3.5 rounded-xl bg-blue-50/50 border border-blue-100/70 hover:bg-blue-50 transition-colors", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-2", children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2.5", children: [
                  /* @__PURE__ */ jsx("div", { className: "w-7 h-7 rounded-lg bg-blue-600 text-white flex items-center justify-center shadow-xs", children: /* @__PURE__ */ jsx(Check, { className: "w-4 h-4 stroke-[3]" }) }),
                  /* @__PURE__ */ jsx("span", { className: "text-xs font-bold text-slate-900", children: "MedVision Diagnostic AI" })
                ] }),
                /* @__PURE__ */ jsx("span", { className: "text-xs font-extrabold font-mono text-blue-900 tabular-nums", children: "45%" })
              ] }),
              /* @__PURE__ */ jsx("div", { className: "w-full bg-blue-100 h-2 rounded-full overflow-hidden", children: /* @__PURE__ */ jsx("div", { className: "bg-gradient-to-r from-blue-500 to-cyan-500 h-full rounded-full", style: { width: "45%" } }) })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "p-3.5 rounded-xl bg-pink-50/50 border border-pink-100/70 hover:bg-pink-50 transition-colors", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-2", children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2.5", children: [
                  /* @__PURE__ */ jsx("div", { className: "w-7 h-7 rounded-lg bg-pink-600 text-white flex items-center justify-center shadow-xs", children: /* @__PURE__ */ jsx(Check, { className: "w-4 h-4 stroke-[3]" }) }),
                  /* @__PURE__ */ jsx("span", { className: "text-xs font-bold text-slate-900", children: "StudySync Room Pods" })
                ] }),
                /* @__PURE__ */ jsx("span", { className: "text-xs font-extrabold font-mono text-pink-900 tabular-nums", children: "62%" })
              ] }),
              /* @__PURE__ */ jsx("div", { className: "w-full bg-pink-100 h-2 rounded-full overflow-hidden", children: /* @__PURE__ */ jsx("div", { className: "bg-gradient-to-r from-pink-500 to-rose-500 h-full rounded-full", style: { width: "62%" } }) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "pt-4 border-t border-slate-100 flex items-center justify-between", children: /* @__PURE__ */ jsxs(Link, { to: "/my-projects", className: "text-xs font-bold text-purple-700 hover:text-purple-900 flex items-center gap-1", children: [
          /* @__PURE__ */ jsx("span", { children: "Manage all projects" }),
          /* @__PURE__ */ jsx(ChevronRight, { className: "w-4 h-4" })
        ] }) })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", children: [
      /* @__PURE__ */ jsxs(Card, { className: "p-5 bg-white/95 flex flex-col justify-between", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-4", children: [
            /* @__PURE__ */ jsx("h3", { className: "text-sm font-extrabold text-slate-900", children: "Tasks To Do" }),
            /* @__PURE__ */ jsx("button", { onClick: () => navigate("/tasks"), className: "text-slate-400 hover:text-slate-600", children: /* @__PURE__ */ jsx(Plus, { className: "w-4 h-4 text-purple-600" }) })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "space-y-2.5", children: quickTasks.map((t) => /* @__PURE__ */ jsxs(
            "div",
            {
              onClick: () => toggleQuickTask(t.id),
              className: "p-3 rounded-xl border border-slate-100 hover:border-purple-200 bg-slate-50/50 hover:bg-purple-50/40 transition-colors flex items-center justify-between cursor-pointer",
              children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsx("div", { className: `w-5 h-5 rounded-md flex items-center justify-center transition-colors ${t.done ? "bg-indigo-600 text-white shadow-2xs" : "border border-slate-300 bg-white"}`, children: t.done && /* @__PURE__ */ jsx(Check, { className: "w-3.5 h-3.5 stroke-[3]" }) }),
                  /* @__PURE__ */ jsx("span", { className: `text-xs font-semibold ${t.done ? "text-slate-500 line-through" : "text-slate-800"}`, children: t.label })
                ] }),
                /* @__PURE__ */ jsx("span", { className: "text-2xs font-semibold px-2 py-0.5 rounded bg-white text-purple-700 border border-purple-100", children: t.tag })
              ]
            },
            t.id
          )) })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "pt-4 border-t border-slate-100 mt-4", children: /* @__PURE__ */ jsxs(Link, { to: "/tasks", className: "text-2xs font-bold text-purple-700 hover:text-purple-900 flex items-center gap-1", children: [
          /* @__PURE__ */ jsx("span", { children: "Open full sprint board" }),
          /* @__PURE__ */ jsx(ArrowRight, { className: "w-3 h-3" })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxs(Card, { className: "p-5 bg-white/95", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-3", children: [
          /* @__PURE__ */ jsx("h3", { className: "text-sm font-extrabold text-slate-900", children: "Calendar" }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5 text-xs text-purple-700 font-bold", children: [
            /* @__PURE__ */ jsx(Heart, { className: "w-3.5 h-3.5 text-pink-500 fill-pink-500" }),
            /* @__PURE__ */ jsx("span", { children: "Fall 2026" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-7 gap-1 text-center text-2xs text-slate-400 font-bold mb-2", children: [
          /* @__PURE__ */ jsx("span", { children: "M" }),
          /* @__PURE__ */ jsx("span", { children: "Tu" }),
          /* @__PURE__ */ jsx("span", { children: "W" }),
          /* @__PURE__ */ jsx("span", { children: "Th" }),
          /* @__PURE__ */ jsx("span", { children: "F" }),
          /* @__PURE__ */ jsx("span", { children: "Sa" }),
          /* @__PURE__ */ jsx("span", { children: "Su" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex gap-3", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex-1 grid grid-cols-7 gap-1 text-center text-xs font-mono text-slate-700", children: [
            /* @__PURE__ */ jsx("span", { className: "text-slate-300", children: "28" }),
            /* @__PURE__ */ jsx("span", { className: "text-slate-300", children: "29" }),
            /* @__PURE__ */ jsx("span", { className: "text-slate-300", children: "30" }),
            /* @__PURE__ */ jsx("span", { children: "1" }),
            /* @__PURE__ */ jsx("span", { children: "2" }),
            /* @__PURE__ */ jsx("span", { children: "3" }),
            /* @__PURE__ */ jsx("span", { children: "4" }),
            /* @__PURE__ */ jsx("span", { children: "5" }),
            /* @__PURE__ */ jsx("span", { children: "6" }),
            /* @__PURE__ */ jsx("span", { children: "7" }),
            /* @__PURE__ */ jsx("span", { children: "8" }),
            /* @__PURE__ */ jsx("span", { children: "9" }),
            /* @__PURE__ */ jsx("span", { children: "10" }),
            /* @__PURE__ */ jsx("span", { children: "11" }),
            /* @__PURE__ */ jsx("span", { children: "12" }),
            /* @__PURE__ */ jsx("span", { children: "13" }),
            /* @__PURE__ */ jsx("span", { children: "14" }),
            /* @__PURE__ */ jsx("span", { children: "15" }),
            /* @__PURE__ */ jsx("span", { children: "16" }),
            /* @__PURE__ */ jsx("span", { children: "17" }),
            /* @__PURE__ */ jsx("span", { children: "18" }),
            /* @__PURE__ */ jsx("span", { children: "19" }),
            /* @__PURE__ */ jsx("span", { children: "20" }),
            /* @__PURE__ */ jsx("span", { children: "21" }),
            /* @__PURE__ */ jsx("span", { children: "22" }),
            /* @__PURE__ */ jsx("span", { children: "23" }),
            /* @__PURE__ */ jsx("span", { className: "font-bold text-white bg-indigo-600 rounded-lg", children: "24" }),
            /* @__PURE__ */ jsx("span", { children: "25" }),
            /* @__PURE__ */ jsx("span", { children: "26" }),
            /* @__PURE__ */ jsx("span", { children: "27" }),
            /* @__PURE__ */ jsx("span", { children: "28" }),
            /* @__PURE__ */ jsx("span", { children: "29" }),
            /* @__PURE__ */ jsx("span", { children: "30" }),
            /* @__PURE__ */ jsx("span", { children: "31" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "w-18 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 p-2 text-white flex flex-col items-center justify-center shadow-md shadow-purple-600/30 shrink-0", children: [
            /* @__PURE__ */ jsx("span", { className: "text-2xl font-black font-mono leading-none", children: "24" }),
            /* @__PURE__ */ jsx("span", { className: "text-2xs font-extrabold uppercase tracking-wider mt-1 opacity-90", children: "Today" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs(Card, { className: "p-5 bg-white/95 flex flex-col justify-between", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-4", children: [
            /* @__PURE__ */ jsx("h3", { className: "text-sm font-extrabold text-slate-900", children: "Activity Feed" }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-slate-400", children: [
              /* @__PURE__ */ jsx(Globe, { className: "w-4 h-4 hover:text-purple-600 cursor-pointer" }),
              /* @__PURE__ */ jsx(Search, { className: "w-4 h-4 hover:text-purple-600 cursor-pointer" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-3", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2.5 truncate", children: [
                /* @__PURE__ */ jsx(
                  "img",
                  {
                    src: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
                    alt: "Maya",
                    className: "w-8 h-8 rounded-full object-cover ring-2 ring-purple-200"
                  }
                ),
                /* @__PURE__ */ jsxs("div", { className: "truncate", children: [
                  /* @__PURE__ */ jsx("p", { className: "text-xs font-bold text-slate-800 truncate", children: "Maya Chen" }),
                  /* @__PURE__ */ jsx("p", { className: "text-2xs text-slate-500 truncate", children: "Uploaded dataset files" })
                ] })
              ] }),
              /* @__PURE__ */ jsx("span", { className: "text-3xs font-mono text-purple-600 font-semibold whitespace-nowrap", children: "10m ago" })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2.5 truncate", children: [
                /* @__PURE__ */ jsx(
                  "img",
                  {
                    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
                    alt: "Marcus",
                    className: "w-8 h-8 rounded-full object-cover ring-2 ring-purple-200"
                  }
                ),
                /* @__PURE__ */ jsxs("div", { className: "truncate", children: [
                  /* @__PURE__ */ jsx("p", { className: "text-xs font-bold text-slate-800 truncate", children: "Marcus Vance" }),
                  /* @__PURE__ */ jsx("p", { className: "text-2xs text-slate-500 truncate", children: "Commented on wireframes" })
                ] })
              ] }),
              /* @__PURE__ */ jsx("span", { className: "text-3xs font-mono text-purple-600 font-semibold whitespace-nowrap", children: "25m ago" })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2.5 truncate", children: [
                /* @__PURE__ */ jsx(
                  "img",
                  {
                    src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
                    alt: "Devin",
                    className: "w-8 h-8 rounded-full object-cover ring-2 ring-purple-200"
                  }
                ),
                /* @__PURE__ */ jsxs("div", { className: "truncate", children: [
                  /* @__PURE__ */ jsx("p", { className: "text-xs font-bold text-slate-800 truncate", children: "Devin Thorne" }),
                  /* @__PURE__ */ jsx("p", { className: "text-2xs text-slate-500 truncate", children: "Completed load-cell task" })
                ] })
              ] }),
              /* @__PURE__ */ jsx("span", { className: "text-3xs font-mono text-purple-600 font-semibold whitespace-nowrap", children: "1h ago" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "pt-3 border-t border-slate-100", children: /* @__PURE__ */ jsxs(Link, { to: "/notifications", className: "text-2xs font-bold text-purple-700 hover:text-purple-900 flex items-center gap-1", children: [
          /* @__PURE__ */ jsx("span", { children: "View full timeline" }),
          /* @__PURE__ */ jsx(ChevronRight, { className: "w-3 h-3" })
        ] }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxs(Card, { className: "p-6 bg-white/95", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-4 pb-3 border-b border-slate-100", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2.5", children: [
          /* @__PURE__ */ jsx("div", { className: "w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-white shadow-xs", children: /* @__PURE__ */ jsx(Sparkles, { className: "w-4 h-4" }) }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h2", { className: "text-sm font-extrabold text-slate-900", children: "Recommended Teammates" }),
            /* @__PURE__ */ jsx("p", { className: "text-2xs text-slate-500", children: "Recommended based on your project requirements and compatibility score" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs(
          Link,
          {
            to: "/matches",
            className: "text-xs text-purple-700 hover:text-purple-900 font-bold flex items-center gap-1",
            children: [
              /* @__PURE__ */ jsx("span", { children: "View all smart matches" }),
              /* @__PURE__ */ jsx(ChevronRight, { className: "w-4 h-4" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4", children: matches.map((item) => /* @__PURE__ */ jsxs(
        "div",
        {
          className: "p-4 rounded-xl border border-slate-100 hover:border-purple-200 bg-purple-50/30 hover:bg-purple-50/60 transition-all flex flex-col justify-between",
          children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-3 mb-2", children: [
                /* @__PURE__ */ jsx(
                  "img",
                  {
                    src: item.student.avatar,
                    alt: item.student.name,
                    className: "w-10 h-10 rounded-full object-cover ring-2 ring-purple-300 shrink-0"
                  }
                ),
                /* @__PURE__ */ jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsx("h3", { className: "text-xs font-bold text-slate-900 truncate", children: item.student.name }),
                  /* @__PURE__ */ jsx("p", { className: "text-2xs text-slate-500 truncate", children: item.student.department.split("&")[0] }),
                  /* @__PURE__ */ jsxs("span", { className: "inline-block mt-1 text-2xs font-extrabold text-purple-700 bg-purple-100 px-2 py-0.5 rounded-full", children: [
                    item.matchScore,
                    "% Match"
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsx("p", { className: "text-2xs text-slate-600 line-clamp-2 mt-2 leading-relaxed", children: item.matchReason })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "mt-4 pt-3 border-t border-purple-100/60 flex items-center justify-between", children: [
              /* @__PURE__ */ jsx("span", { className: "text-3xs font-mono text-slate-400", children: item.student.availability }),
              /* @__PURE__ */ jsx(
                Button,
                {
                  size: "sm",
                  variant: "primary",
                  className: "text-2xs py-1",
                  onClick: () => setRequestModalCandidate(item),
                  children: "Invite"
                }
              )
            ] })
          ]
        },
        item.student.id
      )) })
    ] }),
    requestModalCandidate && /* @__PURE__ */ jsx(
      Modal,
      {
        isOpen: true,
        onClose: () => setRequestModalCandidate(null),
        title: `Invite ${requestModalCandidate.student.name} to Collaborate`,
        description: "Send an official project collaboration invite to join your active project team.",
        children: requestSentNotice ? /* @__PURE__ */ jsxs("div", { className: "p-4 bg-emerald-50 text-emerald-800 rounded-xl text-xs flex items-center gap-2", children: [
          /* @__PURE__ */ jsx(CheckCircle2, { className: "w-5 h-5 text-emerald-600 shrink-0" }),
          /* @__PURE__ */ jsx("span", { children: "Invitation successfully dispatched! Student will be notified." })
        ] }) : /* @__PURE__ */ jsxs("form", { onSubmit: handleSendInvite, className: "space-y-4", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "block text-xs font-semibold text-slate-700 mb-1", children: "Proposed Project Role" }),
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "text",
                value: requestRole,
                onChange: (e) => setRequestRole(e.target.value),
                placeholder: "e.g. Frontend Contributor, Data Analyst",
                className: "w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:border-purple-500",
                required: true
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "block text-xs font-semibold text-slate-700 mb-1", children: "Invitation Message & Scope" }),
            /* @__PURE__ */ jsx(
              "textarea",
              {
                rows: 3,
                value: requestMsg,
                onChange: (e) => setRequestMsg(e.target.value),
                placeholder: "Explain why their skill set is a great fit for your project milestones...",
                className: "w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:border-purple-500"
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
                onClick: () => setRequestModalCandidate(null),
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsx(Button, { type: "submit", size: "sm", variant: "primary", children: "Send Collaboration Invite" })
          ] })
        ] })
      }
    )
  ] });
};
export {
  DashboardPage
};
