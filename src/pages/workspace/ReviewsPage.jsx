import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import {
  Star,
  Plus,
  CheckCircle2
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import { PageHeader } from "../../components/common/PageHeader";
import { Button } from "../../components/common/Button";
import { Card } from "../../components/common/Card";
import { Modal } from "../../components/common/Modal";
const ReviewsPage = () => {
  const { reviews, students, projects, currentUser, addReview } = useApp();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedRevieweeId, setSelectedRevieweeId] = useState(students.find((s) => s.id !== currentUser.id)?.id || "");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [strengthsInput, setStrengthsInput] = useState("Code quality, Clear communication");
  const [improvements, setImprovements] = useState("Continue documenting internal functions.");
  const [reviewProject, setReviewProject] = useState(projects[0]?.title.split(":")[0] || "EcoTrack");
  const [feedbackNotice, setFeedbackNotice] = useState(null);
  const eligibleReviewees = students.filter((s) => s.id !== currentUser.id);
  const avgRating = reviews.length > 0 ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1) : "5.0";
  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    const reviewee = students.find((s) => s.id === selectedRevieweeId) || eligibleReviewees[0];
    addReview({
      projectId: "proj-1",
      projectTitle: reviewProject,
      revieweeId: reviewee.id,
      revieweeName: reviewee.name,
      rating,
      comment: comment.trim(),
      strengths: strengthsInput.split(",").map((s) => s.trim()).filter(Boolean),
      improvements: improvements.trim()
    });
    setIsFormOpen(false);
    setComment("");
    setFeedbackNotice(`Peer review successfully submitted for ${reviewee.name}!`);
    setTimeout(() => setFeedbackNotice(null), 3e3);
  };
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsx(
      PageHeader,
      {
        title: "Peer reviews and endorsements",
        description: "Verified student feedback evaluating collaboration reliability, code craftsmanship, and team contribution.",
        breadcrumbs: [
          { label: "Workspace", href: "/dashboard" },
          { label: "Workspace" },
          { label: "Reviews" }
        ],
        action: /* @__PURE__ */ jsx(
          Button,
          {
            size: "sm",
            icon: /* @__PURE__ */ jsx(Plus, { className: "w-4 h-4" }),
            onClick: () => setIsFormOpen(true),
            children: "Submit Peer Review"
          }
        )
      }
    ),
    feedbackNotice && /* @__PURE__ */ jsxs("div", { className: "p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs flex items-center gap-2", children: [
      /* @__PURE__ */ jsx(CheckCircle2, { className: "w-4 h-4 text-emerald-600 shrink-0" }),
      /* @__PURE__ */ jsx("span", { children: feedbackNotice })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: [
      /* @__PURE__ */ jsxs(Card, { className: "p-5 flex items-center gap-4", children: [
        /* @__PURE__ */ jsx("div", { className: "text-3xl font-bold font-mono text-slate-900 tabular-nums", children: avgRating }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("div", { className: "flex items-center gap-1 text-amber-500", children: [...Array(5)].map((_, i) => /* @__PURE__ */ jsx(Star, { className: "w-4 h-4 fill-amber-400 text-amber-400" }, i)) }),
          /* @__PURE__ */ jsx("p", { className: "text-2xs text-slate-500 mt-1", children: "Platform Average Rating" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs(Card, { className: "p-5", children: [
        /* @__PURE__ */ jsx("span", { className: "text-2xs font-semibold text-slate-400 uppercase", children: "Total Evaluations" }),
        /* @__PURE__ */ jsx("p", { className: "text-2xl font-bold font-mono tabular-nums text-slate-900 mt-1", children: reviews.length }),
        /* @__PURE__ */ jsx("span", { className: "text-2xs text-emerald-600 font-medium", children: "100% Verified Workspace Peers" })
      ] }),
      /* @__PURE__ */ jsxs(Card, { className: "p-5", children: [
        /* @__PURE__ */ jsx("span", { className: "text-2xs font-semibold text-slate-400 uppercase", children: "Top Endorsed Attribute" }),
        /* @__PURE__ */ jsx("p", { className: "text-sm font-bold text-indigo-700 mt-1", children: "Technical Leadership & Clean Code" }),
        /* @__PURE__ */ jsx("span", { className: "text-2xs text-slate-500", children: "Most frequent peer recommendation" })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "space-y-4", children: reviews.map((rev) => /* @__PURE__ */ jsxs(Card, { className: "p-5 space-y-3", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsx(
            "img",
            {
              src: rev.reviewerAvatar,
              alt: rev.reviewerName,
              className: "w-10 h-10 rounded-full object-cover border border-slate-200"
            }
          ),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsxs("h4", { className: "text-xs sm:text-sm font-bold text-slate-900", children: [
              rev.reviewerName,
              " ",
              /* @__PURE__ */ jsx("span", { className: "font-normal text-slate-500", children: "reviewed" }),
              " ",
              /* @__PURE__ */ jsx("span", { className: "text-indigo-600", children: rev.revieweeName })
            ] }),
            /* @__PURE__ */ jsxs("p", { className: "text-2xs text-slate-400 mt-0.5", children: [
              "Project: ",
              rev.projectTitle,
              " \xB7 ",
              rev.createdAt
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1 text-amber-500", children: [
          [...Array(5)].map((_, i) => /* @__PURE__ */ jsx(
            Star,
            {
              className: `w-4 h-4 ${i < rev.rating ? "fill-amber-400 text-amber-400" : "text-slate-200"}`
            },
            i
          )),
          /* @__PURE__ */ jsxs("span", { className: "font-mono text-xs font-bold text-slate-700 ml-1", children: [
            rev.rating,
            ".0"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("p", { className: "text-xs sm:text-sm text-slate-700 leading-relaxed italic", children: [
        '"',
        rev.comment,
        '"'
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-2xs", children: [
        /* @__PURE__ */ jsxs("div", { className: "p-2.5 rounded-lg bg-emerald-50/60 border border-emerald-100 text-emerald-900", children: [
          /* @__PURE__ */ jsx("span", { className: "font-bold uppercase tracking-wider text-emerald-700 block mb-1", children: "Demonstrated Strengths" }),
          /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-1", children: rev.strengths.map((str) => /* @__PURE__ */ jsx("span", { className: "px-1.5 py-0.5 rounded bg-white text-emerald-800 font-medium", children: str }, str)) })
        ] }),
        rev.improvements && /* @__PURE__ */ jsxs("div", { className: "p-2.5 rounded-lg bg-slate-50 border border-slate-100 text-slate-700", children: [
          /* @__PURE__ */ jsx("span", { className: "font-bold uppercase tracking-wider text-slate-500 block mb-1", children: "Constructive Note" }),
          /* @__PURE__ */ jsx("span", { children: rev.improvements })
        ] })
      ] })
    ] }, rev.id)) }),
    isFormOpen && /* @__PURE__ */ jsx(
      Modal,
      {
        isOpen: true,
        onClose: () => setIsFormOpen(false),
        title: "Submit Peer Evaluation",
        description: "Review a teammate you collaborated with on a project.",
        children: /* @__PURE__ */ jsxs("form", { onSubmit: handleReviewSubmit, className: "space-y-4", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "block text-xs font-semibold text-slate-700 mb-1", children: "Student to Evaluate" }),
            /* @__PURE__ */ jsx(
              "select",
              {
                value: selectedRevieweeId,
                onChange: (e) => setSelectedRevieweeId(e.target.value),
                className: "w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-indigo-500",
                children: eligibleReviewees.map((s) => /* @__PURE__ */ jsxs("option", { value: s.id, children: [
                  s.name,
                  " (",
                  s.department,
                  ")"
                ] }, s.id))
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "block text-xs font-semibold text-slate-700 mb-1", children: "Project Name" }),
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "text",
                value: reviewProject,
                onChange: (e) => setReviewProject(e.target.value),
                placeholder: "e.g. EcoTrack",
                className: "w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "block text-xs font-semibold text-slate-700 mb-1", children: "Performance Rating (1 to 5 Stars)" }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
              [1, 2, 3, 4, 5].map((star) => /* @__PURE__ */ jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setRating(star),
                  className: "p-1 text-slate-300 hover:text-amber-400 transition-colors",
                  children: /* @__PURE__ */ jsx(
                    Star,
                    {
                      className: `w-6 h-6 ${star <= rating ? "fill-amber-400 text-amber-400" : "text-slate-300"}`
                    }
                  )
                },
                star
              )),
              /* @__PURE__ */ jsxs("span", { className: "font-mono text-xs font-bold text-slate-800 ml-2", children: [
                rating,
                " of 5 Stars"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "block text-xs font-semibold text-slate-700 mb-1", children: "Detailed Evaluation & Feedback *" }),
            /* @__PURE__ */ jsx(
              "textarea",
              {
                rows: 3,
                value: comment,
                onChange: (e) => setComment(e.target.value),
                placeholder: "Describe their technical contributions, sprint reliability, and communication style...",
                className: "w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500",
                required: true
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "block text-xs font-semibold text-slate-700 mb-1", children: "Key Strengths (comma separated)" }),
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "text",
                value: strengthsInput,
                onChange: (e) => setStrengthsInput(e.target.value),
                placeholder: "e.g. Problem solving, Git workflows, Punctuality",
                className: "w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "block text-xs font-semibold text-slate-700 mb-1", children: "Constructive Advice for Future Projects" }),
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "text",
                value: improvements,
                onChange: (e) => setImprovements(e.target.value),
                placeholder: "e.g. Keep team updated in chat more frequently",
                className: "w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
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
                onClick: () => setIsFormOpen(false),
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsx(Button, { type: "submit", size: "sm", children: "Submit Peer Review" })
          ] })
        ] })
      }
    )
  ] });
};
export {
  ReviewsPage
};
