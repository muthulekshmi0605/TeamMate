import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import {
  Plus,
  Clock,
  Trash2,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Check
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import { PageHeader } from "../../components/common/PageHeader";
import { Button } from "../../components/common/Button";
import { Badge } from "../../components/common/Badge";
import { Card } from "../../components/common/Card";
import { Modal } from "../../components/common/Modal";
const TasksKanbanPage = () => {
  const { tasks, projects, currentUser, addTask, updateTaskStatus, deleteTask } = useApp();
  const [selectedProject, setSelectedProject] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [assigneeFilter, setAssigneeFilter] = useState("All");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [taskProject, setTaskProject] = useState(projects[0]?.id || "");
  const [taskPriority, setTaskPriority] = useState("Medium");
  const [taskDueDate, setTaskDueDate] = useState("Nov 10, 2026");
  const [taskTags, setTaskTags] = useState("Frontend, UI");
  const [taskAssignee, setTaskAssignee] = useState(currentUser.id);
  const [actionNotice, setActionNotice] = useState(null);
  const isAdmin = currentUser.role === "Administrator";
  const canCreateTasks = isAdmin || projects.some((project) => project.leadId === currentUser.id || project.members.some((member) => member.studentId === currentUser.id));
  const canEditTask = (task) => {
    const project = projects.find((item) => item.id === task.projectId);
    return isAdmin || project?.leadId === currentUser.id || (task.assigneeId === currentUser.id && project?.members.some((member) => member.studentId === currentUser.id));
  };
  const canDeleteTask = (task) => isAdmin || projects.find((item) => item.id === task.projectId)?.leadId === currentUser.id;
  const filteredTasks = tasks.filter((t) => {
    if (selectedProject !== "All" && t.projectId !== selectedProject) return false;
    if (priorityFilter !== "All" && t.priority !== priorityFilter) return false;
    if (assigneeFilter === "me" && t.assigneeId !== currentUser.id) return false;
    return true;
  });
  const todoTasks = filteredTasks.filter((t) => t.status === "todo");
  const inProgressTasks = filteredTasks.filter((t) => t.status === "in_progress");
  const doneTasks = filteredTasks.filter((t) => t.status === "done");
  const handleCreateTask = (e) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;
    const proj = projects.find((p) => p.id === taskProject) || projects[0];
    if (!proj || (!isAdmin && proj.leadId !== currentUser.id && !proj.members.some((member) => member.studentId === currentUser.id))) return;
    const assignee = proj?.members.find((m) => m.studentId === taskAssignee) || {
      studentId: currentUser.id,
      name: currentUser.name,
      avatar: currentUser.avatar
    };
    addTask({
      projectId: proj.id,
      projectTitle: proj.title.split(":")[0],
      title: taskTitle.trim(),
      description: taskDescription.trim(),
      status: "todo",
      priority: taskPriority,
      assigneeId: assignee.studentId,
      assigneeName: assignee.name,
      assigneeAvatar: assignee.avatar,
      dueDate: taskDueDate,
      tags: taskTags.split(",").map((tag) => tag.trim()).filter(Boolean)
    });
    setIsAddModalOpen(false);
    setTaskTitle("");
    setTaskDescription("");
    setActionNotice('New task created in "To Do" column.');
    setTimeout(() => setActionNotice(null), 2500);
  };
  const renderColumn = (title, status, items, accentColor) => {
    return /* @__PURE__ */ jsxs("div", { className: "flex-1 flex flex-col bg-white/90 backdrop-blur-xl border border-white/80 rounded-3xl p-5 min-w-[280px] shadow-xl shadow-purple-950/10", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between pb-3 mb-3 border-b border-slate-200", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsx("span", { className: `w-2.5 h-2.5 rounded-full ${accentColor}` }),
          /* @__PURE__ */ jsx("h3", { className: "text-xs font-bold uppercase tracking-wider text-slate-800", children: title })
        ] }),
        /* @__PURE__ */ jsx("span", { className: "text-xs font-mono font-bold bg-white text-slate-600 px-2 py-0.5 rounded border border-slate-200", children: items.length })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "space-y-3 flex-1 overflow-y-auto max-h-[calc(100vh-280px)]", children: items.length === 0 ? /* @__PURE__ */ jsx("div", { className: "p-6 text-center text-2xs text-slate-400 border border-dashed border-slate-200 rounded-lg", children: "No tasks in this stage" }) : items.map((task) => /* @__PURE__ */ jsxs(Card, { className: "p-3.5 space-y-2 bg-white", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-start justify-between gap-2", children: [
          /* @__PURE__ */ jsx(
            Badge,
            {
              variant: task.priority === "Urgent" ? "rose" : task.priority === "High" ? "amber" : "slate",
              size: "sm",
              children: task.priority
            }
          ),
          canDeleteTask(task) && /* @__PURE__ */ jsx(
            "button",
            {
              onClick: () => deleteTask(task.id),
              className: "text-slate-300 hover:text-rose-600 p-0.5 rounded transition-colors",
              title: "Delete task",
              children: /* @__PURE__ */ jsx(Trash2, { className: "w-3.5 h-3.5" })
            }
          )
        ] }),
        /* @__PURE__ */ jsx("h4", { className: "text-xs font-bold text-slate-900 leading-snug", children: task.title }),
        task.description && /* @__PURE__ */ jsx("p", { className: "text-2xs text-slate-500 line-clamp-2 leading-relaxed", children: task.description }),
        /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-1 pt-1", children: task.tags.map((tag) => /* @__PURE__ */ jsxs(
          "span",
          {
            className: "text-3xs px-1.5 py-0.5 rounded bg-slate-100 text-slate-600",
            children: [
              "#",
              tag
            ]
          },
          tag
        )) }),
        /* @__PURE__ */ jsxs("div", { className: "pt-2 border-t border-slate-100 flex items-center justify-between text-2xs text-slate-500", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5", children: [
            task.assigneeAvatar ? /* @__PURE__ */ jsx(
              "img",
              {
                src: task.assigneeAvatar,
                alt: task.assigneeName || "User",
                title: task.assigneeName,
                className: "w-5 h-5 rounded-full object-cover border border-slate-200"
              }
            ) : /* @__PURE__ */ jsx("div", { className: "w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center text-3xs", children: "U" }),
            /* @__PURE__ */ jsx("span", { className: "truncate max-w-24 text-2xs font-medium text-slate-700", children: task.assigneeName?.split(" ")[0] || "Unassigned" })
          ] }),
          /* @__PURE__ */ jsxs("span", { className: "font-mono flex items-center gap-1 text-3xs text-slate-400", children: [
            /* @__PURE__ */ jsx(Clock, { className: "w-3 h-3" }),
            task.dueDate
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "pt-2 flex items-center justify-between gap-1 border-t border-slate-100/70", children: [
          canEditTask(task) && status !== "todo" ? /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              onClick: () => updateTaskStatus(
                task.id,
                status === "done" ? "in_progress" : "todo"
              ),
              className: "inline-flex items-center gap-1 text-3xs text-slate-500 hover:text-slate-800 p-1 rounded hover:bg-slate-100",
              children: [
                /* @__PURE__ */ jsx(ArrowLeft, { className: "w-2.5 h-2.5" }),
                /* @__PURE__ */ jsx("span", { children: status === "done" ? "In Progress" : "To Do" })
              ]
            }
          ) : /* @__PURE__ */ jsx("div", {}),
          canEditTask(task) && status !== "done" ? /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              onClick: () => updateTaskStatus(
                task.id,
                status === "todo" ? "in_progress" : "done"
              ),
              className: "inline-flex items-center gap-1 text-3xs font-semibold text-indigo-600 hover:text-indigo-800 p-1 rounded hover:bg-indigo-50 ml-auto",
              children: [
                /* @__PURE__ */ jsx("span", { children: status === "todo" ? "Start" : "Complete" }),
                /* @__PURE__ */ jsx(ArrowRight, { className: "w-2.5 h-2.5" })
              ]
            }
          ) : /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-1 text-3xs font-semibold text-emerald-600 ml-auto", children: [
            /* @__PURE__ */ jsx(Check, { className: "w-3 h-3" }),
            /* @__PURE__ */ jsx("span", { children: "Done" })
          ] })
        ] })
      ] }, task.id)) })
    ] });
  };
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsx(
      PageHeader,
      {
        title: "Tasks & Kanban Board",
        description: "Organize sprint deliverables, track milestones across student teammates, and update work status.",
        breadcrumbs: [
          { label: "Workspace", href: "/dashboard" },
          { label: "Workspace" },
          { label: "Tasks" }
        ],
        action: canCreateTasks && /* @__PURE__ */ jsx(
          Button,
          {
            size: "sm",
            icon: /* @__PURE__ */ jsx(Plus, { className: "w-4 h-4" }),
            onClick: () => setIsAddModalOpen(true),
            children: "Create Task"
          }
        )
      }
    ),
    actionNotice && /* @__PURE__ */ jsxs("div", { className: "p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs flex items-center gap-2", children: [
      /* @__PURE__ */ jsx(CheckCircle2, { className: "w-4 h-4 text-emerald-600 shrink-0" }),
      /* @__PURE__ */ jsx("span", { children: actionNotice })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "bg-white/95 backdrop-blur-xl border border-white/80 rounded-2xl p-5 shadow-xl shadow-purple-950/10 flex flex-wrap items-center gap-4", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsx("label", { className: "text-xs font-bold text-slate-800", children: "Project:" }),
        /* @__PURE__ */ jsxs(
          "select",
          {
            value: selectedProject,
            onChange: (e) => setSelectedProject(e.target.value),
            className: "px-3 py-1.5 text-xs border border-purple-200/80 rounded-xl bg-purple-50/40 focus:outline-none focus:border-purple-500 font-medium",
            children: [
              /* @__PURE__ */ jsx("option", { value: "All", children: "All Projects" }),
              projects.map((p) => /* @__PURE__ */ jsx("option", { value: p.id, children: p.title.split(":")[0] }, p.id))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsx("label", { className: "text-xs font-semibold text-slate-700", children: "Priority:" }),
        /* @__PURE__ */ jsxs(
          "select",
          {
            value: priorityFilter,
            onChange: (e) => setPriorityFilter(e.target.value),
            className: "px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-indigo-500",
            children: [
              /* @__PURE__ */ jsx("option", { value: "All", children: "All Priorities" }),
              /* @__PURE__ */ jsx("option", { value: "Urgent", children: "Urgent" }),
              /* @__PURE__ */ jsx("option", { value: "High", children: "High" }),
              /* @__PURE__ */ jsx("option", { value: "Medium", children: "Medium" }),
              /* @__PURE__ */ jsx("option", { value: "Low", children: "Low" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsx("label", { className: "text-xs font-semibold text-slate-700", children: "Assignee:" }),
        /* @__PURE__ */ jsxs(
          "select",
          {
            value: assigneeFilter,
            onChange: (e) => setAssigneeFilter(e.target.value),
            className: "px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-indigo-500",
            children: [
              /* @__PURE__ */ jsx("option", { value: "All", children: "Everyone" }),
              /* @__PURE__ */ jsx("option", { value: "me", children: "Assigned to Me" })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-5", children: [
      renderColumn("To Do", "todo", todoTasks, "bg-slate-400"),
      renderColumn("In Progress", "in_progress", inProgressTasks, "bg-amber-400"),
      renderColumn("Done", "done", doneTasks, "bg-emerald-500")
    ] }),
    isAddModalOpen && /* @__PURE__ */ jsx(
      Modal,
      {
        isOpen: true,
        onClose: () => setIsAddModalOpen(false),
        title: "Create New Sprint Task",
        description: "Add an actionable work item to your project's Kanban board.",
        children: /* @__PURE__ */ jsxs("form", { onSubmit: handleCreateTask, className: "space-y-4", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "block text-xs font-semibold text-slate-700 mb-1", children: "Task Title *" }),
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "text",
                value: taskTitle,
                onChange: (e) => setTaskTitle(e.target.value),
                placeholder: "e.g. Integrate OAuth client credentials flow",
                className: "w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500",
                required: true
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "block text-xs font-semibold text-slate-700 mb-1", children: "Description / Acceptance Criteria" }),
            /* @__PURE__ */ jsx(
              "textarea",
              {
                rows: 3,
                value: taskDescription,
                onChange: (e) => setTaskDescription(e.target.value),
                placeholder: "Details of what constitutes done...",
                className: "w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("label", { className: "block text-xs font-semibold text-slate-700 mb-1", children: "Target Project" }),
              /* @__PURE__ */ jsx(
                "select",
                {
                  value: taskProject,
                  onChange: (e) => {
                    const nextProject = projects.find((project) => project.id === e.target.value);
                    setTaskProject(e.target.value);
                    setTaskAssignee(nextProject?.members[0]?.studentId || currentUser.id);
                  },
                  className: "w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-indigo-500",
                  children: projects.filter((p) => isAdmin || p.leadId === currentUser.id || p.members.some((member) => member.studentId === currentUser.id)).map((p) => /* @__PURE__ */ jsx("option", { value: p.id, children: p.title.split(":")[0] }, p.id))
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("label", { className: "block text-xs font-semibold text-slate-700 mb-1", children: "Assign to" }),
              /* @__PURE__ */ jsx("select", {
                value: taskAssignee,
                onChange: (e) => setTaskAssignee(e.target.value),
                className: "w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-indigo-500",
                children: (projects.find((project) => project.id === taskProject)?.members || []).map((member) => /* @__PURE__ */ jsx("option", { value: member.studentId, children: member.name }, member.studentId))
              })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("label", { className: "block text-xs font-semibold text-slate-700 mb-1", children: "Priority" }),
              /* @__PURE__ */ jsxs(
                "select",
                {
                  value: taskPriority,
                  onChange: (e) => setTaskPriority(e.target.value),
                  className: "w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-indigo-500",
                  children: [
                    /* @__PURE__ */ jsx("option", { value: "Low", children: "Low" }),
                    /* @__PURE__ */ jsx("option", { value: "Medium", children: "Medium" }),
                    /* @__PURE__ */ jsx("option", { value: "High", children: "High" }),
                    /* @__PURE__ */ jsx("option", { value: "Urgent", children: "Urgent" })
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("label", { className: "block text-xs font-semibold text-slate-700 mb-1", children: "Due Date" }),
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "text",
                  value: taskDueDate,
                  onChange: (e) => setTaskDueDate(e.target.value),
                  placeholder: "e.g. Nov 15, 2026",
                  className: "w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500 font-mono"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("label", { className: "block text-xs font-semibold text-slate-700 mb-1", children: "Tags (comma separated)" }),
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "text",
                  value: taskTags,
                  onChange: (e) => setTaskTags(e.target.value),
                  placeholder: "Frontend, UX, Bug",
                  className: "w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex justify-end gap-2 pt-2", children: [
            /* @__PURE__ */ jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                size: "sm",
                onClick: () => setIsAddModalOpen(false),
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsx(Button, { type: "submit", size: "sm", children: "Add Task to Board" })
          ] })
        ] })
      }
    )
  ] });
};
export {
  TasksKanbanPage
};
