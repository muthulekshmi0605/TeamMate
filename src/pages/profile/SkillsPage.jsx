import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import {
  Plus,
  Trash2,
  CheckCircle2,
  Search,
  Award
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import { PageHeader } from "../../components/common/PageHeader";
import { Button } from "../../components/common/Button";
import { ALL_SKILLS_CATALOG } from "../../data/mockData";
const SkillsPage = () => {
  const { currentUser, addSkill, removeSkill, updateSkillLevel } = useApp();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchCatalog, setSearchCatalog] = useState("");
  const [customSkillName, setCustomSkillName] = useState("");
  const [customCategory, setCustomCategory] = useState("Frontend");
  const [customLevel, setCustomLevel] = useState("Intermediate");
  const [actionNotice, setActionNotice] = useState(null);
  const categories = ["All", "Frontend", "Backend", "AI / ML", "Mobile", "Design", "DevOps", "Cybersecurity"];
  const filteredUserSkills = currentUser.skills.filter((s) => {
    if (selectedCategory !== "All" && s.category !== selectedCategory) return false;
    return true;
  });
  const availableCatalog = ALL_SKILLS_CATALOG.filter((catItem) => {
    const alreadyHas = currentUser.skills.some((s) => s.name.toLowerCase() === catItem.name.toLowerCase());
    if (alreadyHas) return false;
    if (searchCatalog.trim() && !catItem.name.toLowerCase().includes(searchCatalog.toLowerCase())) return false;
    return true;
  });
  const handleAddCatalogSkill = (item) => {
    addSkill({
      name: item.name,
      category: item.category,
      level: "Intermediate"
    });
    setActionNotice(`Added ${item.name} to your profile skills.`);
    setTimeout(() => setActionNotice(null), 2500);
  };
  const handleAddCustom = (e) => {
    e.preventDefault();
    if (!customSkillName.trim()) return;
    addSkill({
      name: customSkillName.trim(),
      category: customCategory,
      level: customLevel
    });
    setCustomSkillName("");
    setActionNotice(`Added "${customSkillName.trim()}" to your profile.`);
    setTimeout(() => setActionNotice(null), 2500);
  };
  const handleRemove = (id, name) => {
    removeSkill(id);
    setActionNotice(`Removed ${name} from your profile.`);
    setTimeout(() => setActionNotice(null), 2500);
  };
  const expertCount = currentUser.skills.filter((s) => s.level === "Expert").length;
  const advancedCount = currentUser.skills.filter((s) => s.level === "Advanced").length;
  const intermediateCount = currentUser.skills.filter((s) => s.level === "Intermediate").length;
  const beginnerCount = currentUser.skills.filter((s) => s.level === "Beginner").length;
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsx(
      PageHeader,
      {
        title: "Skills Management & Proficiency Matrix",
        description: "Curate your engineering and design proficiencies. Accurate skill levels improve match rates with project teams.",
        breadcrumbs: [
          { label: "Workspace", href: "/dashboard" },
          { label: "Profile", href: "/profile" },
          { label: "Skills" }
        ]
      }
    ),
    actionNotice && /* @__PURE__ */ jsxs("div", { className: "p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs flex items-center gap-2", children: [
      /* @__PURE__ */ jsx(CheckCircle2, { className: "w-4 h-4 text-emerald-600 shrink-0" }),
      /* @__PURE__ */ jsx("span", { children: actionNotice })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "bg-white border border-slate-200 rounded-xl p-5 shadow-2xs", children: [
      /* @__PURE__ */ jsx("h3", { className: "text-xs font-bold uppercase tracking-wider text-slate-400 mb-3", children: "Proficiency Distribution Breakdown" }),
      /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-4", children: [
        /* @__PURE__ */ jsxs("div", { className: "p-3 bg-emerald-50/70 border border-emerald-100 rounded-lg", children: [
          /* @__PURE__ */ jsx("span", { className: "text-2xs font-semibold text-emerald-800 uppercase", children: "Expert" }),
          /* @__PURE__ */ jsx("p", { className: "text-2xl font-bold font-mono tabular-nums text-emerald-900 mt-1", children: expertCount }),
          /* @__PURE__ */ jsx("span", { className: "text-2xs text-emerald-700", children: "Highest mastery" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "p-3 bg-indigo-50/70 border border-indigo-100 rounded-lg", children: [
          /* @__PURE__ */ jsx("span", { className: "text-2xs font-semibold text-indigo-800 uppercase", children: "Advanced" }),
          /* @__PURE__ */ jsx("p", { className: "text-2xl font-bold font-mono tabular-nums text-indigo-900 mt-1", children: advancedCount }),
          /* @__PURE__ */ jsx("span", { className: "text-2xs text-indigo-700", children: "Project-ready" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "p-3 bg-slate-100/70 border border-slate-200 rounded-lg", children: [
          /* @__PURE__ */ jsx("span", { className: "text-2xs font-semibold text-slate-800 uppercase", children: "Intermediate" }),
          /* @__PURE__ */ jsx("p", { className: "text-2xl font-bold font-mono tabular-nums text-slate-900 mt-1", children: intermediateCount }),
          /* @__PURE__ */ jsx("span", { className: "text-2xs text-slate-600", children: "Active coursework" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "p-3 bg-amber-50/70 border border-amber-100 rounded-lg", children: [
          /* @__PURE__ */ jsx("span", { className: "text-2xs font-semibold text-amber-800 uppercase", children: "Beginner" }),
          /* @__PURE__ */ jsx("p", { className: "text-2xl font-bold font-mono tabular-nums text-amber-900 mt-1", children: beginnerCount }),
          /* @__PURE__ */ jsx("span", { className: "text-2xs text-amber-700", children: "Currently learning" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [
      /* @__PURE__ */ jsx("div", { className: "lg:col-span-2 space-y-4", children: /* @__PURE__ */ jsxs("div", { className: "bg-white border border-slate-200 rounded-xl p-5 shadow-2xs", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between flex-wrap gap-3 mb-4 pb-3 border-b border-slate-100", children: [
          /* @__PURE__ */ jsx("div", { className: "flex items-center gap-1.5 flex-wrap", children: categories.map((cat) => /* @__PURE__ */ jsx(
            "button",
            {
              onClick: () => setSelectedCategory(cat),
              className: `px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${selectedCategory === cat ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600 hover:text-slate-900"}`,
              children: cat
            },
            cat
          )) }),
          /* @__PURE__ */ jsxs("span", { className: "text-2xs text-slate-400 font-mono", children: [
            "Showing ",
            filteredUserSkills.length,
            " of ",
            currentUser.skills.length,
            " skills"
          ] })
        ] }),
        filteredUserSkills.length === 0 ? /* @__PURE__ */ jsxs("p", { className: "text-center py-8 text-xs text-slate-400", children: [
          'No skills found in the "',
          selectedCategory,
          '" category.'
        ] }) : /* @__PURE__ */ jsx("div", { className: "divide-y divide-slate-100", children: filteredUserSkills.map((skill) => /* @__PURE__ */ jsxs(
          "div",
          {
            className: "py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 group",
            children: [
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsx("h4", { className: "text-xs sm:text-sm font-bold text-slate-900", children: skill.name }),
                  /* @__PURE__ */ jsx("span", { className: "text-2xs px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-medium", children: skill.category })
                ] }),
                /* @__PURE__ */ jsx("div", { className: "flex items-center gap-3 text-2xs text-slate-500 mt-1", children: /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1", children: [
                  /* @__PURE__ */ jsx(Award, { className: "w-3 h-3 text-amber-500" }),
                  /* @__PURE__ */ jsx("span", { className: "font-mono font-medium", children: skill.endorsements }),
                  " peer endorsements"
                ] }) })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsx("div", { className: "flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg", children: ["Beginner", "Intermediate", "Advanced", "Expert"].map((lvl) => /* @__PURE__ */ jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => updateSkillLevel(skill.id, lvl),
                    className: `px-2 py-1 text-2xs font-semibold rounded-md transition-colors cursor-pointer ${skill.level === lvl ? lvl === "Expert" ? "bg-emerald-600 text-white shadow-xs" : lvl === "Advanced" ? "bg-indigo-600 text-white shadow-xs" : "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-900"}`,
                    children: lvl
                  },
                  lvl
                )) }),
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => handleRemove(skill.id, skill.name),
                    className: "p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer",
                    title: "Remove skill",
                    children: /* @__PURE__ */ jsx(Trash2, { className: "w-4 h-4" })
                  }
                )
              ] })
            ]
          },
          skill.id
        )) })
      ] }) }),
      /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
        /* @__PURE__ */ jsxs("div", { className: "bg-white border border-slate-200 rounded-xl p-5 shadow-2xs", children: [
          /* @__PURE__ */ jsx("h3", { className: "text-xs font-bold uppercase tracking-wider text-slate-400 mb-3", children: "Add Custom Skill" }),
          /* @__PURE__ */ jsxs("form", { onSubmit: handleAddCustom, className: "space-y-3", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("label", { className: "block text-xs font-semibold text-slate-700 mb-1", children: "Skill Name" }),
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "text",
                  value: customSkillName,
                  onChange: (e) => setCustomSkillName(e.target.value),
                  placeholder: "e.g. GraphQL, Solidity",
                  className: "w-full px-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500",
                  required: true
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("label", { className: "block text-xs font-semibold text-slate-700 mb-1", children: "Category" }),
              /* @__PURE__ */ jsxs(
                "select",
                {
                  value: customCategory,
                  onChange: (e) => setCustomCategory(e.target.value),
                  className: "w-full px-3 py-1.5 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-indigo-500",
                  children: [
                    /* @__PURE__ */ jsx("option", { value: "Frontend", children: "Frontend" }),
                    /* @__PURE__ */ jsx("option", { value: "Backend", children: "Backend" }),
                    /* @__PURE__ */ jsx("option", { value: "AI / ML", children: "AI / ML" }),
                    /* @__PURE__ */ jsx("option", { value: "Mobile", children: "Mobile" }),
                    /* @__PURE__ */ jsx("option", { value: "Design", children: "Design" }),
                    /* @__PURE__ */ jsx("option", { value: "DevOps", children: "DevOps" }),
                    /* @__PURE__ */ jsx("option", { value: "Cybersecurity", children: "Cybersecurity" })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("label", { className: "block text-xs font-semibold text-slate-700 mb-1", children: "Proficiency Level" }),
              /* @__PURE__ */ jsxs(
                "select",
                {
                  value: customLevel,
                  onChange: (e) => setCustomLevel(e.target.value),
                  className: "w-full px-3 py-1.5 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-indigo-500",
                  children: [
                    /* @__PURE__ */ jsx("option", { value: "Beginner", children: "Beginner (1-6 months)" }),
                    /* @__PURE__ */ jsx("option", { value: "Intermediate", children: "Intermediate (6-18 months)" }),
                    /* @__PURE__ */ jsx("option", { value: "Advanced", children: "Advanced (1.5+ years)" }),
                    /* @__PURE__ */ jsx("option", { value: "Expert", children: "Expert (Extensive project / production experience)" })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsx(Button, { type: "submit", size: "sm", className: "w-full", icon: /* @__PURE__ */ jsx(Plus, { className: "w-3.5 h-3.5" }), children: "Add to My Skills" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "bg-white border border-slate-200 rounded-xl p-5 shadow-2xs", children: [
          /* @__PURE__ */ jsx("h3", { className: "text-xs font-bold uppercase tracking-wider text-slate-400 mb-2", children: "Popular Workspace Catalog" }),
          /* @__PURE__ */ jsx("p", { className: "text-2xs text-slate-500 mb-3", children: "Click to immediately add to your profile" }),
          /* @__PURE__ */ jsxs("div", { className: "relative mb-3", children: [
            /* @__PURE__ */ jsx(Search, { className: "w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5 pointer-events-none" }),
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "text",
                value: searchCatalog,
                onChange: (e) => setSearchCatalog(e.target.value),
                placeholder: "Filter catalog...",
                className: "w-full pl-8 pr-3 py-1.5 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-500"
              }
            )
          ] }),
          /* @__PURE__ */ jsx("div", { className: "max-h-60 overflow-y-auto space-y-1.5", children: availableCatalog.slice(0, 8).map((catItem) => /* @__PURE__ */ jsxs(
            "div",
            {
              onClick: () => handleAddCatalogSkill(catItem),
              className: "flex items-center justify-between p-2 rounded-lg border border-slate-100 hover:border-indigo-200 hover:bg-indigo-50/50 transition-colors cursor-pointer text-xs",
              children: [
                /* @__PURE__ */ jsx("span", { className: "font-medium text-slate-800", children: catItem.name }),
                /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsx("span", { className: "text-2xs text-slate-400", children: catItem.category }),
                  /* @__PURE__ */ jsx(Plus, { className: "w-3.5 h-3.5 text-indigo-600" })
                ] })
              ]
            },
            catItem.name
          )) })
        ] })
      ] })
    ] })
  ] });
};
export {
  SkillsPage
};
