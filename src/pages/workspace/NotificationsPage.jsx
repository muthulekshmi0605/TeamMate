import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bell,
  CheckCheck,
  UserPlus,
  KanbanSquare,
  FolderGit2,
  Star,
  ExternalLink
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import { PageHeader } from "../../components/common/PageHeader";
import { Button } from "../../components/common/Button";
import { EmptyState } from "../../components/common/EmptyState";
const NotificationsPage = () => {
  const { notifications, markNotificationAsRead, markAllNotificationsAsRead } = useApp();
  const navigate = useNavigate();
  const [filterType, setFilterType] = useState("all");
  const filteredNotifs = notifications.filter((n) => {
    if (filterType === "unread") return !n.read;
    if (filterType !== "all") return n.type === filterType;
    return true;
  });
  const getNotifIcon = (type) => {
    switch (type) {
      case "request":
        return /* @__PURE__ */ jsx(UserPlus, { className: "w-4 h-4 text-indigo-600" });
      case "task":
        return /* @__PURE__ */ jsx(KanbanSquare, { className: "w-4 h-4 text-amber-600" });
      case "project":
        return /* @__PURE__ */ jsx(FolderGit2, { className: "w-4 h-4 text-emerald-600" });
      case "review":
        return /* @__PURE__ */ jsx(Star, { className: "w-4 h-4 text-amber-500" });
      default:
        return /* @__PURE__ */ jsx(Bell, { className: "w-4 h-4 text-slate-500" });
    }
  };
  const unreadCount = notifications.filter((n) => !n.read).length;
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsx(
      PageHeader,
      {
        title: "Notifications & Activity Alerts",
        description: "Stay notified of new collaboration requests, assigned tasks, and project milestones.",
        breadcrumbs: [
          { label: "Workspace", href: "/dashboard" },
          { label: "Workspace" },
          { label: "Notifications" }
        ],
        action: unreadCount > 0 ? /* @__PURE__ */ jsx(
          Button,
          {
            size: "sm",
            variant: "outline",
            icon: /* @__PURE__ */ jsx(CheckCheck, { className: "w-4 h-4" }),
            onClick: () => markAllNotificationsAsRead(),
            children: "Mark all as read"
          }
        ) : null
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 border-b border-slate-200 pb-2 overflow-x-auto", children: [
      /* @__PURE__ */ jsxs(
        "button",
        {
          onClick: () => setFilterType("all"),
          className: `px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${filterType === "all" ? "bg-indigo-600 text-white" : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"}`,
          children: [
            "All (",
            notifications.length,
            ")"
          ]
        }
      ),
      /* @__PURE__ */ jsxs(
        "button",
        {
          onClick: () => setFilterType("unread"),
          className: `px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${filterType === "unread" ? "bg-indigo-600 text-white" : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"}`,
          children: [
            "Unread (",
            unreadCount,
            ")"
          ]
        }
      ),
      /* @__PURE__ */ jsxs(
        "button",
        {
          onClick: () => setFilterType("request"),
          className: `px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${filterType === "request" ? "bg-indigo-600 text-white" : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"}`,
          children: [
            "Requests (",
            notifications.filter((n) => n.type === "request").length,
            ")"
          ]
        }
      ),
      /* @__PURE__ */ jsxs(
        "button",
        {
          onClick: () => setFilterType("task"),
          className: `px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${filterType === "task" ? "bg-indigo-600 text-white" : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"}`,
          children: [
            "Tasks (",
            notifications.filter((n) => n.type === "task").length,
            ")"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsx("div", { className: "bg-white border border-slate-200 rounded-xl divide-y divide-slate-100 shadow-2xs overflow-hidden", children: filteredNotifs.length === 0 ? /* @__PURE__ */ jsx(
      EmptyState,
      {
        icon: /* @__PURE__ */ jsx(Bell, { className: "w-6 h-6 text-slate-400" }),
        title: "No notifications here",
        description: "You are all caught up with project updates."
      }
    ) : filteredNotifs.map((notif) => /* @__PURE__ */ jsxs(
      "div",
      {
        className: `p-4 flex items-start justify-between gap-4 transition-colors ${!notif.read ? "bg-indigo-50/30" : "hover:bg-slate-50"}`,
        children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ jsx("div", { className: "p-2 rounded-lg bg-slate-100 shrink-0 mt-0.5", children: getNotifIcon(notif.type) }),
            /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                /* @__PURE__ */ jsx("h4", { className: "text-xs sm:text-sm font-bold text-slate-900", children: notif.title }),
                !notif.read && /* @__PURE__ */ jsx("span", { className: "w-2 h-2 rounded-full bg-indigo-600" })
              ] }),
              /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-600 leading-relaxed", children: notif.message }),
              /* @__PURE__ */ jsx("span", { className: "text-2xs text-slate-400 font-mono block", children: notif.createdAt })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 shrink-0 self-center", children: [
            !notif.read && /* @__PURE__ */ jsx(
              "button",
              {
                onClick: () => markNotificationAsRead(notif.id),
                className: "p-1.5 text-indigo-600 hover:bg-indigo-50 rounded-lg text-2xs font-semibold",
                title: "Mark as read",
                children: "Mark read"
              }
            ),
            notif.link && /* @__PURE__ */ jsx(
              Button,
              {
                size: "sm",
                variant: "outline",
                icon: /* @__PURE__ */ jsx(ExternalLink, { className: "w-3 h-3" }),
                onClick: () => {
                  markNotificationAsRead(notif.id);
                  navigate(notif.link);
                },
                children: "View"
              }
            )
          ] })
        ]
      },
      notif.id
    )) })
  ] });
};
export {
  NotificationsPage
};
