import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FolderPlus,
  Plus,
  Trash2,
  AlertCircle,
  ListChecks
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import { PageHeader } from "../../components/common/PageHeader";
import { Button } from "../../components/common/Button";
const CreateProjectPage = () => {
  const { createProject } = useApp();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [tagline, setTagline] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Web Development");
  const [domain, setDomain] = useState("SaaS");
  const [maxTeamSize, setMaxTeamSize] = useState(4);
  const [deadline, setDeadline] = useState("Dec 20, 2026");
  const [skillInput, setSkillInput] = useState("");
  const [skillLevel, setSkillLevel] = useState("Intermediate");
  const [requiredSkills, setRequiredSkills] = useState([
    { name: "React", level: "Advanced" },
    { name: "TypeScript", level: "Intermediate" }
  ]);
  const [roleInput, setRoleInput] = useState("");
  const [openRoles, setOpenRoles] = useState([
    "Backend Engineer",
    "UI/UX Designer"
  ]);
  const [deliverableInput, setDeliverableInput] = useState("");
  const [deliverables, setDeliverables] = useState([
    "Functional prototype tested with collaborators",
    "Final technical report and system documentation"
  ]);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const handleAddSkill = () => {
    if (skillInput.trim() && !requiredSkills.some((s) => s.name.toLowerCase() === skillInput.trim().toLowerCase())) {
      setRequiredSkills([...requiredSkills, { name: skillInput.trim(), level: skillLevel }]);
      setSkillInput("");
    }
  };
  const handleRemoveSkill = (name) => {
    setRequiredSkills(requiredSkills.filter((s) => s.name !== name));
  };
  const handleAddRole = () => {
    if (roleInput.trim() && !openRoles.includes(roleInput.trim())) {
      setOpenRoles([...openRoles, roleInput.trim()]);
      setRoleInput("");
    }
  };
  const handleRemoveRole = (role) => {
    setOpenRoles(openRoles.filter((r) => r !== role));
  };
  const handleAddDeliverable = () => {
    if (deliverableInput.trim()) {
      setDeliverables([...deliverables, deliverableInput.trim()]);
      setDeliverableInput("");
    }
  };
  const handleRemoveDeliverable = (idx) => {
    setDeliverables(deliverables.filter((_, i) => i !== idx));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!title.trim() || !tagline.trim() || !description.trim()) {
      setError("Please provide project title, tagline, and comprehensive description.");
      return;
    }
    if (requiredSkills.length === 0) {
      setError("Please specify at least one required technical skill.");
      return;
    }
    setIsSubmitting(true);
    const newId = createProject({
      title: title.trim(),
      tagline: tagline.trim(),
      description: description.trim(),
      category,
      domain,
      status: "Recruiting",
      maxTeamSize,
      requiredSkills,
      openRoles,
      deadline,
      deliverables,
      milestones: [
        { id: `m-${Date.now()}-1`, title: "Team alignment & requirement spec", dueDate: "Nov 15, 2026", completed: false },
        { id: `m-${Date.now()}-2`, title: "Core prototype development", dueDate: "Dec 05, 2026", completed: false },
        { id: `m-${Date.now()}-3`, title: "Final presentation & demo testing", dueDate: deadline, completed: false }
      ]
    });
    setTimeout(() => {
      navigate(`/projects/${newId}`);
    }, 400);
  };
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6 max-w-4xl mx-auto", children: [
    /* @__PURE__ */ jsx(
      PageHeader,
      {
        title: "Publish New Project",
        description: "Describe a project in any domain and recruit skilled collaborators from anywhere.",
        breadcrumbs: [
          { label: "Workspace", href: "/dashboard" },
          { label: "Projects", href: "/projects" },
          { label: "New Project" }
        ]
      }
    ),
    error && /* @__PURE__ */ jsxs("div", { className: "p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs flex items-center gap-2", children: [
      /* @__PURE__ */ jsx(AlertCircle, { className: "w-4 h-4 shrink-0" }),
      /* @__PURE__ */ jsx("span", { children: error })
    ] }),
    /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-4", children: [
        /* @__PURE__ */ jsx("h2", { className: "text-sm font-bold text-slate-900 border-b border-slate-100 pb-2", children: "1. Project Overview & Scope" }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "block text-xs font-semibold text-slate-700 mb-1", children: "Project Title *" }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "text",
              value: title,
              onChange: (e) => setTitle(e.target.value),
              placeholder: "e.g. AgriSensor: Automated Workspace Greenhouse Irrigation",
              className: "w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500",
              required: true
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "block text-xs font-semibold text-slate-700 mb-1", children: "Short Tagline (1 sentence summary) *" }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "text",
              value: tagline,
              onChange: (e) => setTagline(e.target.value),
              placeholder: "e.g. IoT moisture sensing nodes and real-time solar battery telemetry.",
              className: "w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500",
              required: true
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "block text-xs font-semibold text-slate-700 mb-1", children: "Project type" }),
            /* @__PURE__ */ jsxs(
              "select",
              {
                value: category,
                onChange: (e) => setCategory(e.target.value),
                className: "w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-indigo-500",
                children: [
                  /* @__PURE__ */ jsx("option", { value: "Web Development", children: "Web Development" }),
                  /* @__PURE__ */ jsx("option", { value: "Machine Learning", children: "Machine Learning" }),
                  /* @__PURE__ */ jsx("option", { value: "Mobile App", children: "Mobile App" }),
                  /* @__PURE__ */ jsx("option", { value: "Cybersecurity", children: "Cybersecurity" }),
                  /* @__PURE__ */ jsx("option", { value: "Blockchain", children: "Blockchain" }),
                  /* @__PURE__ */ jsx("option", { value: "Data Analytics", children: "Data Analytics" }),
                  /* @__PURE__ */ jsx("option", { value: "IoT & Hardware", children: "IoT & Hardware" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "block text-xs font-semibold text-slate-700 mb-1", children: "Industry domain" }),
            /* @__PURE__ */ jsxs("select", { value: domain, onChange: (e) => setDomain(e.target.value), className: "w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-indigo-500", children: [
              ...["Banking", "Healthcare", "FinTech", "Education", "E-commerce", "Artificial Intelligence", "SaaS", "Cybersecurity", "Other"].map((item) => /* @__PURE__ */ jsx("option", { value: item, children: item }, item))
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "block text-xs font-semibold text-slate-700 mb-1", children: "Maximum Team Size" }),
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "number",
                min: 2,
                max: 8,
                value: maxTeamSize,
                onChange: (e) => setMaxTeamSize(Number(e.target.value)),
                className: "w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500 font-mono"
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "block text-xs font-semibold text-slate-700 mb-1", children: "Target Completion Deadline" }),
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "text",
                value: deadline,
                onChange: (e) => setDeadline(e.target.value),
                placeholder: "e.g. Dec 15, 2026",
                className: "w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500 font-mono"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "block text-xs font-semibold text-slate-700 mb-1", children: "Detailed Description & Methodology *" }),
          /* @__PURE__ */ jsx(
            "textarea",
            {
              rows: 4,
              value: description,
              onChange: (e) => setDescription(e.target.value),
              placeholder: "Explain the real-world problem, proposed engineering architecture, and expected real-world impact...",
              className: "w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500",
              required: true
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-4", children: [
        /* @__PURE__ */ jsx("h2", { className: "text-sm font-bold text-slate-900 border-b border-slate-100 pb-2", children: "2. Teammate Skills & Open Roles" }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "block text-xs font-semibold text-slate-700 mb-1", children: "Required Technical Proficiencies *" }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "text",
                value: skillInput,
                onChange: (e) => setSkillInput(e.target.value),
                placeholder: "Skill name (e.g. PyTorch, Docker, Flutter)",
                className: "flex-1 px-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
              }
            ),
            /* @__PURE__ */ jsxs(
              "select",
              {
                value: skillLevel,
                onChange: (e) => setSkillLevel(e.target.value),
                className: "px-3 py-1.5 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-indigo-500",
                children: [
                  /* @__PURE__ */ jsx("option", { value: "Beginner", children: "Beginner" }),
                  /* @__PURE__ */ jsx("option", { value: "Intermediate", children: "Intermediate" }),
                  /* @__PURE__ */ jsx("option", { value: "Advanced", children: "Advanced" }),
                  /* @__PURE__ */ jsx("option", { value: "Expert", children: "Expert" })
                ]
              }
            ),
            /* @__PURE__ */ jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                size: "sm",
                onClick: handleAddSkill,
                icon: /* @__PURE__ */ jsx(Plus, { className: "w-3.5 h-3.5" }),
                children: "Add Skill"
              }
            )
          ] }),
          /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-2", children: requiredSkills.map((sk) => /* @__PURE__ */ jsxs(
            "span",
            {
              className: "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs border border-slate-200",
              children: [
                /* @__PURE__ */ jsx("span", { className: "font-semibold text-slate-900", children: sk.name }),
                /* @__PURE__ */ jsxs("span", { className: "text-2xs text-slate-500", children: [
                  "(",
                  sk.level,
                  ")"
                ] }),
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => handleRemoveSkill(sk.name),
                    className: "text-slate-400 hover:text-rose-600",
                    children: /* @__PURE__ */ jsx(Trash2, { className: "w-3 h-3" })
                  }
                )
              ]
            },
            sk.name
          )) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "pt-3 border-t border-slate-100", children: [
          /* @__PURE__ */ jsx("label", { className: "block text-xs font-semibold text-slate-700 mb-1", children: "Open Positions to Fill" }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "text",
                value: roleInput,
                onChange: (e) => setRoleInput(e.target.value),
                placeholder: "Role title (e.g. Firmware Engineer, Lead Tester)",
                className: "flex-1 px-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
              }
            ),
            /* @__PURE__ */ jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                size: "sm",
                onClick: handleAddRole,
                icon: /* @__PURE__ */ jsx(Plus, { className: "w-3.5 h-3.5" }),
                children: "Add Role"
              }
            )
          ] }),
          /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-2", children: openRoles.map((role) => /* @__PURE__ */ jsxs(
            "span",
            {
              className: "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700 text-xs border border-indigo-100",
              children: [
                /* @__PURE__ */ jsx("span", { children: role }),
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => handleRemoveRole(role),
                    className: "text-indigo-400 hover:text-indigo-800",
                    children: /* @__PURE__ */ jsx(Trash2, { className: "w-3 h-3" })
                  }
                )
              ]
            },
            role
          )) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-4", children: [
        /* @__PURE__ */ jsx("h2", { className: "text-sm font-bold text-slate-900 border-b border-slate-100 pb-2", children: "3. Target Capstone Deliverables" }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "text",
              value: deliverableInput,
              onChange: (e) => setDeliverableInput(e.target.value),
              placeholder: "e.g. Live sensor demonstration at Fall Capstone Expo",
              className: "flex-1 px-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
            }
          ),
          /* @__PURE__ */ jsx(
            Button,
            {
              type: "button",
              variant: "outline",
              size: "sm",
              onClick: handleAddDeliverable,
              icon: /* @__PURE__ */ jsx(Plus, { className: "w-3.5 h-3.5" }),
              children: "Add Deliverable"
            }
          )
        ] }),
        /* @__PURE__ */ jsx("div", { className: "space-y-2", children: deliverables.map((deliv, idx) => /* @__PURE__ */ jsxs(
          "div",
          {
            className: "flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-xs",
            children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsx(ListChecks, { className: "w-4 h-4 text-slate-400 shrink-0" }),
                /* @__PURE__ */ jsx("span", { className: "text-slate-800", children: deliv })
              ] }),
              /* @__PURE__ */ jsx(
                "button",
                {
                  type: "button",
                  onClick: () => handleRemoveDeliverable(idx),
                  className: "text-slate-400 hover:text-rose-600",
                  children: /* @__PURE__ */ jsx(Trash2, { className: "w-3.5 h-3.5" })
                }
              )
            ]
          },
          idx
        )) })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-end gap-3 pt-2", children: [
        /* @__PURE__ */ jsx(
          Button,
          {
            type: "button",
            variant: "outline",
            onClick: () => navigate("/projects"),
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsx(
          Button,
          {
            type: "submit",
            variant: "primary",
            disabled: isSubmitting,
            icon: /* @__PURE__ */ jsx(FolderPlus, { className: "w-4 h-4" }),
            children: isSubmitting ? "Creating Project..." : "Publish Project & Start Recruiting"
          }
        )
      ] })
    ] })
  ] });
};
export {
  CreateProjectPage
};
