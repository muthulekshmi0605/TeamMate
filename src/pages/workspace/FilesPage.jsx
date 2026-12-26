import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import {
  FileText,
  Upload,
  Download,
  FileCode,
  FileArchive,
  Image,
  CheckCircle2
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import { PageHeader } from "../../components/common/PageHeader";
import { Button } from "../../components/common/Button";
import { Modal } from "../../components/common/Modal";
const FilesPage = () => {
  const { files, projects, uploadFile, currentUser } = useApp();
  const [selectedProjectId, setSelectedProjectId] = useState("All");
  const [filterType, setFilterType] = useState("All");
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [fileName, setFileName] = useState("");
  const [fileType, setFileType] = useState("PDF");
  const [fileSize, setFileSize] = useState("2.4 MB");
  const [uploadProject, setUploadProject] = useState(projects[0]?.id || "");
  const [toastMessage, setToastMessage] = useState(null);
  const filteredFiles = files.filter((f) => {
    if (selectedProjectId !== "All" && f.projectId !== selectedProjectId) return false;
    if (filterType !== "All" && f.type !== filterType) return false;
    return true;
  });
  const getFileIcon = (type) => {
    switch (type) {
      case "PDF":
        return /* @__PURE__ */ jsx(FileText, { className: "w-5 h-5 text-rose-500" });
      case "ZIP":
        return /* @__PURE__ */ jsx(FileArchive, { className: "w-5 h-5 text-amber-500" });
      case "IMAGE":
        return /* @__PURE__ */ jsx(Image, { className: "w-5 h-5 text-indigo-500" });
      case "CODE":
        return /* @__PURE__ */ jsx(FileCode, { className: "w-5 h-5 text-emerald-500" });
      default:
        return /* @__PURE__ */ jsx(FileText, { className: "w-5 h-5 text-slate-500" });
    }
  };
  const handleSimulatedDownload = (file) => {
    setToastMessage(`Simulated download for "${file.name}" started.`);
    setTimeout(() => setToastMessage(null), 2500);
  };
  const handleUploadSubmit = (e) => {
    e.preventDefault();
    if (!fileName.trim()) return;
    uploadFile({
      projectId: uploadProject,
      name: fileName.trim(),
      size: fileSize,
      type: fileType
    });
    setIsUploadOpen(false);
    setFileName("");
    setToastMessage(`File "${fileName.trim()}" uploaded to workspace resources.`);
    setTimeout(() => setToastMessage(null), 2500);
  };
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsx(
      PageHeader,
      {
        title: "Shared Files & Resources",
        description: "Browse mock project files. File names and metadata are stored locally; file contents are not uploaded.",
        breadcrumbs: [
          { label: "Workspace", href: "/dashboard" },
          { label: "Workspace" },
          { label: "Files" }
        ],
        action: /* @__PURE__ */ jsx(
          Button,
          {
            size: "sm",
            icon: /* @__PURE__ */ jsx(Upload, { className: "w-4 h-4" }),
            onClick: () => setIsUploadOpen(true),
            children: "Upload File"
          }
        )
      }
    ),
    toastMessage && /* @__PURE__ */ jsxs("div", { className: "p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs flex items-center gap-2", children: [
      /* @__PURE__ */ jsx(CheckCircle2, { className: "w-4 h-4 text-emerald-600 shrink-0" }),
      /* @__PURE__ */ jsx("span", { children: toastMessage })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "bg-white border border-slate-200 rounded-xl p-4 shadow-2xs flex flex-wrap items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4 flex-wrap", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsx("label", { className: "text-xs font-semibold text-slate-700", children: "Project:" }),
          /* @__PURE__ */ jsxs(
            "select",
            {
              value: selectedProjectId,
              onChange: (e) => setSelectedProjectId(e.target.value),
              className: "px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-indigo-500",
              children: [
                /* @__PURE__ */ jsx("option", { value: "All", children: "All Projects" }),
                projects.map((p) => /* @__PURE__ */ jsx("option", { value: p.id, children: p.title.split(":")[0] }, p.id))
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsx("label", { className: "text-xs font-semibold text-slate-700", children: "Format:" }),
          /* @__PURE__ */ jsxs(
            "select",
            {
              value: filterType,
              onChange: (e) => setFilterType(e.target.value),
              className: "px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-indigo-500",
              children: [
                /* @__PURE__ */ jsx("option", { value: "All", children: "All Formats" }),
                /* @__PURE__ */ jsx("option", { value: "PDF", children: "PDF Documents" }),
                /* @__PURE__ */ jsx("option", { value: "ZIP", children: "ZIP Archives" }),
                /* @__PURE__ */ jsx("option", { value: "DOCX", children: "Word Docs" }),
                /* @__PURE__ */ jsx("option", { value: "IMAGE", children: "Images" }),
                /* @__PURE__ */ jsx("option", { value: "CODE", children: "Source Code" })
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxs("span", { className: "text-2xs text-slate-400 font-mono", children: [
        filteredFiles.length,
        " files available"
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "bg-white border border-slate-200 rounded-xl divide-y divide-slate-100 shadow-2xs overflow-hidden", children: filteredFiles.length === 0 ? /* @__PURE__ */ jsx("div", { className: "p-8 text-center text-xs text-slate-400", children: "No files found matching the selected filters." }) : filteredFiles.map((file) => /* @__PURE__ */ jsxs(
      "div",
      {
        className: "p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/60 transition-colors",
        children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3.5", children: [
            /* @__PURE__ */ jsx("div", { className: "p-2.5 rounded-lg bg-slate-50 border border-slate-100 shrink-0", children: getFileIcon(file.type) }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("h4", { className: "text-xs sm:text-sm font-semibold text-slate-900 leading-snug", children: file.name }),
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-2xs text-slate-500 mt-1 flex-wrap font-mono", children: [
                /* @__PURE__ */ jsx("span", { className: "font-semibold text-slate-700", children: file.type }),
                /* @__PURE__ */ jsx("span", { children: "\xB7" }),
                /* @__PURE__ */ jsx("span", { children: file.size }),
                /* @__PURE__ */ jsx("span", { children: "\xB7" }),
                /* @__PURE__ */ jsxs("span", { children: [
                  "Uploaded by ",
                  file.uploadedByName
                ] }),
                /* @__PURE__ */ jsx("span", { children: "\xB7" }),
                /* @__PURE__ */ jsx("span", { children: file.uploadedAt })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "flex items-center gap-2 shrink-0 self-end sm:self-center", children: /* @__PURE__ */ jsx(
            Button,
            {
              size: "sm",
              variant: "outline",
              onClick: () => handleSimulatedDownload(file),
              icon: /* @__PURE__ */ jsx(Download, { className: "w-3.5 h-3.5" }),
              children: "Download"
            }
          ) })
        ]
      },
      file.id
    )) }),
    isUploadOpen && /* @__PURE__ */ jsx(
      Modal,
      {
        isOpen: true,
        onClose: () => setIsUploadOpen(false),
        title: "Share Project Document",
        description: "Simulate uploading a technical document, CAD diagram, or code archive.",
        children: /* @__PURE__ */ jsxs("form", { onSubmit: handleUploadSubmit, className: "space-y-4", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "block text-xs font-semibold text-slate-700 mb-1", children: "File Title with Extension *" }),
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "text",
                value: fileName,
                onChange: (e) => setFileName(e.target.value),
                placeholder: "e.g. Capstone_Sprint_Report_v1.pdf",
                className: "w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500 font-mono",
                required: true
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("label", { className: "block text-xs font-semibold text-slate-700 mb-1", children: "Format Type" }),
              /* @__PURE__ */ jsxs(
                "select",
                {
                  value: fileType,
                  onChange: (e) => setFileType(e.target.value),
                  className: "w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-indigo-500",
                  children: [
                    /* @__PURE__ */ jsx("option", { value: "PDF", children: "PDF" }),
                    /* @__PURE__ */ jsx("option", { value: "DOCX", children: "DOCX" }),
                    /* @__PURE__ */ jsx("option", { value: "ZIP", children: "ZIP" }),
                    /* @__PURE__ */ jsx("option", { value: "IMAGE", children: "IMAGE" }),
                    /* @__PURE__ */ jsx("option", { value: "CODE", children: "CODE" })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("label", { className: "block text-xs font-semibold text-slate-700 mb-1", children: "File Size (demo)" }),
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "text",
                  value: fileSize,
                  onChange: (e) => setFileSize(e.target.value),
                  placeholder: "e.g. 4.8 MB",
                  className: "w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500 font-mono"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "block text-xs font-semibold text-slate-700 mb-1", children: "Attach to Project" }),
            /* @__PURE__ */ jsx(
              "select",
              {
                value: uploadProject,
                onChange: (e) => setUploadProject(e.target.value),
                className: "w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-indigo-500",
                children: projects.map((p) => /* @__PURE__ */ jsx("option", { value: p.id, children: p.title.split(":")[0] }, p.id))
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
                onClick: () => setIsUploadOpen(false),
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsx(Button, { type: "submit", size: "sm", children: "Confirm Upload" })
          ] })
        ] })
      }
    )
  ] });
};
export {
  FilesPage
};
