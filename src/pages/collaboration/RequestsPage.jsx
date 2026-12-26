import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  UserPlus,
  CheckCircle2,
  Send,
  Inbox,
  Trash2,
  ArrowRight
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import { PageHeader } from "../../components/common/PageHeader";
import { Button } from "../../components/common/Button";
import { Badge } from "../../components/common/Badge";
import { Card } from "../../components/common/Card";
import { EmptyState } from "../../components/common/EmptyState";
const RequestsPage = () => {
  const { requests, currentUser, acceptRequest, rejectRequest, withdrawRequest } = useApp();
  const [activeTab, setActiveTab] = useState("received");
  const [toastMessage, setToastMessage] = useState(null);
  const receivedRequests = requests.filter((r) => r.receiverId === currentUser.id);
  const sentRequests = requests.filter((r) => r.senderId === currentUser.id);
  const currentList = activeTab === "received" ? receivedRequests : sentRequests;
  const handleAccept = (reqId, name, projectTitle) => {
    acceptRequest(reqId);
    setToastMessage(`Accepted the collaboration with ${name} for "${projectTitle}". The team roster is updated.`);
    setTimeout(() => setToastMessage(null), 3e3);
  };
  const handleReject = (reqId) => {
    rejectRequest(reqId);
    setToastMessage("Request has been declined.");
    setTimeout(() => setToastMessage(null), 3e3);
  };
  const handleWithdraw = (reqId) => {
    withdrawRequest(reqId);
    setToastMessage("Request withdrawn.");
    setTimeout(() => setToastMessage(null), 3e3);
  };
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsx(
      PageHeader,
      {
        title: "Collaboration Requests",
        description: "Review incoming applications from peers wanting to join your projects and track status of invitations you sent.",
        breadcrumbs: [
          { label: "Workspace", href: "/dashboard" },
          { label: "Collaboration" },
          { label: "Requests" }
        ]
      }
    ),
    toastMessage && /* @__PURE__ */ jsxs("div", { className: "p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs flex items-center gap-2", children: [
      /* @__PURE__ */ jsx(CheckCircle2, { className: "w-4 h-4 text-emerald-600 shrink-0" }),
      /* @__PURE__ */ jsx("span", { children: toastMessage })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 border-b border-slate-200 pb-2", children: [
      /* @__PURE__ */ jsxs(
        "button",
        {
          onClick: () => setActiveTab("received"),
          className: `flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${activeTab === "received" ? "bg-indigo-600 text-white" : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"}`,
          children: [
            /* @__PURE__ */ jsx(Inbox, { className: "w-4 h-4" }),
            /* @__PURE__ */ jsxs("span", { children: [
              "Received (",
              receivedRequests.length,
              ")"
            ] }),
            receivedRequests.filter((r) => r.status === "Pending").length > 0 && /* @__PURE__ */ jsx("span", { className: "text-2xs bg-rose-500 text-white px-1.5 py-0.2 rounded-full font-bold font-mono", children: receivedRequests.filter((r) => r.status === "Pending").length })
          ]
        }
      ),
      /* @__PURE__ */ jsxs(
        "button",
        {
          onClick: () => setActiveTab("sent"),
          className: `flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${activeTab === "sent" ? "bg-indigo-600 text-white" : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"}`,
          children: [
            /* @__PURE__ */ jsx(Send, { className: "w-4 h-4" }),
            /* @__PURE__ */ jsxs("span", { children: [
              "Sent Out (",
              sentRequests.length,
              ")"
            ] })
          ]
        }
      )
    ] }),
    currentList.length === 0 ? /* @__PURE__ */ jsx(
      EmptyState,
      {
        icon: /* @__PURE__ */ jsx(UserPlus, { className: "w-6 h-6 text-slate-400" }),
        title: activeTab === "received" ? "No incoming requests" : "No outgoing requests",
        description: activeTab === "received" ? "When people discover your projects and apply, their requests will appear here." : "Explore projects or smart matches to invite teammates to your projects.",
        actionLabel: "Explore Projects",
        onAction: () => {
        }
      }
    ) : /* @__PURE__ */ jsx("div", { className: "space-y-4", children: currentList.map((req) => {
      const isPending = req.status === "Pending";
      const isReceived = activeTab === "received";
      return /* @__PURE__ */ jsx(Card, { className: "p-5", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row md:items-start justify-between gap-4", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-3.5", children: [
          /* @__PURE__ */ jsx(
            "img",
            {
              src: req.senderAvatar,
              alt: req.senderName,
              className: "w-11 h-11 rounded-full object-cover border border-slate-200 shrink-0 mt-0.5"
            }
          ),
          /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
              /* @__PURE__ */ jsx("h3", { className: "text-sm font-bold text-slate-900", children: isReceived ? req.senderName : `To: ${req.receiverName}` }),
              /* @__PURE__ */ jsx("span", { className: "text-2xs text-slate-400", children: "\xB7" }),
              /* @__PURE__ */ jsxs("span", { className: "text-xs text-slate-600 font-medium", children: [
                "Role: ",
                /* @__PURE__ */ jsx("span", { className: "text-indigo-600 font-bold", children: req.roleRequested })
              ] }),
              /* @__PURE__ */ jsx(
                Badge,
                {
                  variant: req.status === "Accepted" ? "emerald" : req.status === "Rejected" ? "rose" : "amber",
                  children: req.status
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("p", { className: "text-xs font-semibold text-slate-700", children: [
              "Project:",
              " ",
              /* @__PURE__ */ jsx(Link, { to: `/projects/${req.projectId}`, className: "text-indigo-600 hover:underline", children: req.projectTitle })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "p-3 bg-slate-50 border border-slate-100 rounded-lg text-xs text-slate-600 mt-2 max-w-2xl leading-relaxed", children: [
              '"',
              req.message,
              '"'
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-2xs text-slate-400 pt-1 flex-wrap", children: [
              /* @__PURE__ */ jsx("span", { children: req.senderDepartment }),
              /* @__PURE__ */ jsx("span", { children: "\xB7" }),
              /* @__PURE__ */ jsx("span", { children: req.senderYear }),
              /* @__PURE__ */ jsx("span", { children: "\xB7" }),
              /* @__PURE__ */ jsx("span", { className: "font-mono", children: req.createdAt })
            ] }),
            req.senderSkills && req.senderSkills.length > 0 && /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5 pt-1.5 flex-wrap", children: [
              /* @__PURE__ */ jsx("span", { className: "text-2xs font-semibold text-slate-500", children: "Skills:" }),
              req.senderSkills.map((sk) => /* @__PURE__ */ jsx("span", { className: "text-2xs px-2 py-0.5 rounded bg-slate-100 text-slate-700", children: sk }, sk))
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "shrink-0 flex items-center md:flex-col gap-2 md:items-end justify-end pt-2 md:pt-0", children: [
          isReceived && isPending && /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(
              Button,
              {
                size: "sm",
                variant: "outline",
                className: "text-rose-600 hover:bg-rose-50 border-rose-200",
                onClick: () => handleReject(req.id),
                children: "Decline"
              }
            ),
            /* @__PURE__ */ jsx(
              Button,
              {
                size: "sm",
                variant: "primary",
                onClick: () => handleAccept(req.id, req.type === "invite" ? req.receiverName : req.senderName, req.projectTitle),
                children: "Accept & Add to Team"
              }
            )
          ] }),
          !isReceived && isPending && /* @__PURE__ */ jsx(
            Button,
            {
              size: "sm",
              variant: "outline",
              className: "text-rose-600 hover:bg-rose-50",
              icon: /* @__PURE__ */ jsx(Trash2, { className: "w-3.5 h-3.5" }),
              onClick: () => handleWithdraw(req.id),
              children: "Withdraw Request"
            }
          ),
          req.status === "Accepted" && /* @__PURE__ */ jsx(Link, { to: "/team", children: /* @__PURE__ */ jsx(Button, { size: "sm", variant: "secondary", icon: /* @__PURE__ */ jsx(ArrowRight, { className: "w-3.5 h-3.5" }), children: "View Team Roster" }) })
        ] })
      ] }) }, req.id);
    }) })
  ] });
};
export {
  RequestsPage
};
