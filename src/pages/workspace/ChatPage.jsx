import { jsx, jsxs } from "react/jsx-runtime";
import { useState, useRef, useEffect } from "react";
import {
  Send,
  Hash,
  User
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import { PageHeader } from "../../components/common/PageHeader";
import { Button } from "../../components/common/Button";
const ChatPage = () => {
  const { channels, messages, currentUser, sendMessage, students } = useApp();
  const [activeChannelId, setActiveChannelId] = useState(channels[0]?.id || "chan-1");
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef(null);
  const activeChannel = channels.find((c) => c.id === activeChannelId) || channels[0];
  const channelMessages = messages[activeChannelId] || [];
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [channelMessages]);
  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim() || !activeChannel) return;
    sendMessage(activeChannel.id, inputText.trim());
    setInputText("");
  };
  const getDirectChatPartner = (participantIds) => {
    const partnerId = participantIds.find((id) => id !== currentUser.id) || participantIds[0];
    return students.find((s) => s.id === partnerId);
  };
  return /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsx(
      PageHeader,
      {
        title: "Team Chat & Communications",
        description: "Use project channels and direct messages to coordinate work. Messages are demo data stored in this browser.",
        breadcrumbs: [
          { label: "Workspace", href: "/dashboard" },
          { label: "Workspace" },
          { label: "Chat" }
        ]
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "bg-white/95 backdrop-blur-2xl border border-white/80 rounded-3xl shadow-2xl shadow-purple-950/20 overflow-hidden flex flex-col md:flex-row h-[calc(100vh-240px)] min-h-[500px]", children: [
      /* @__PURE__ */ jsxs("div", { className: "w-full md:w-72 border-b md:border-b-0 md:border-r border-purple-100/80 flex flex-col bg-purple-50/30", children: [
        /* @__PURE__ */ jsx("div", { className: "p-4 border-b border-purple-100/80", children: /* @__PURE__ */ jsx("h3", { className: "text-xs font-bold text-slate-800 uppercase tracking-wider", children: "Conversations" }) }),
        /* @__PURE__ */ jsxs("div", { className: "flex-1 overflow-y-auto p-2.5 space-y-4", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("p", { className: "px-2 text-2xs font-bold text-purple-600/70 uppercase tracking-wider mb-1.5", children: "Project Channels" }),
            /* @__PURE__ */ jsx("div", { className: "space-y-1", children: channels.filter((c) => c.type === "project").map((channel) => /* @__PURE__ */ jsx(
              "button",
              {
                onClick: () => setActiveChannelId(channel.id),
                className: `w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all text-left ${activeChannelId === channel.id ? "bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-600 text-white shadow-md shadow-purple-600/30" : "text-slate-700 hover:bg-purple-100/60"}`,
                children: /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 truncate", children: [
                  /* @__PURE__ */ jsx(Hash, { className: `w-3.5 h-3.5 shrink-0 ${activeChannelId === channel.id ? "text-indigo-200" : "text-slate-400"}` }),
                  /* @__PURE__ */ jsx("span", { className: "truncate", children: channel.name })
                ] })
              },
              channel.id
            )) })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("p", { className: "px-2 text-2xs font-semibold text-slate-400 uppercase tracking-wider mb-1", children: "Direct Messages" }),
            /* @__PURE__ */ jsx("div", { className: "space-y-0.5", children: channels.filter((c) => c.type === "direct").map((channel) => {
              const partner = getDirectChatPartner(channel.participantIds);
              const isCurrent = activeChannelId === channel.id;
              return /* @__PURE__ */ jsx(
                "button",
                {
                  onClick: () => setActiveChannelId(channel.id),
                  className: `w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-medium transition-colors text-left ${isCurrent ? "bg-indigo-600 text-white shadow-xs" : "text-slate-700 hover:bg-slate-200/60"}`,
                  children: /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 truncate", children: [
                    partner?.avatar ? /* @__PURE__ */ jsx(
                      "img",
                      {
                        src: partner.avatar,
                        alt: partner.name,
                        className: "w-5 h-5 rounded-full object-cover shrink-0"
                      }
                    ) : /* @__PURE__ */ jsx(User, { className: "w-3.5 h-3.5 shrink-0" }),
                    /* @__PURE__ */ jsx("span", { className: "truncate", children: partner?.name || channel.name })
                  ] })
                },
                channel.id
              );
            }) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex-1 flex flex-col bg-white", children: [
        /* @__PURE__ */ jsxs("div", { className: "px-4 py-3 border-b border-slate-100 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
            activeChannel?.type === "project" ? /* @__PURE__ */ jsx(Hash, { className: "w-4 h-4 text-indigo-600" }) : /* @__PURE__ */ jsx(User, { className: "w-4 h-4 text-indigo-600" }),
            /* @__PURE__ */ jsx("h2", { className: "text-xs sm:text-sm font-bold text-slate-900", children: activeChannel?.name })
          ] }),
          /* @__PURE__ */ jsx("span", { className: "text-2xs text-slate-400 font-mono", children: "Demo Persistent Stream" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex-1 overflow-y-auto p-4 space-y-4", children: [
          channelMessages.map((msg) => {
            const isMine = msg.senderId === currentUser.id;
            return /* @__PURE__ */ jsxs(
              "div",
              {
                className: `flex items-start gap-3 ${isMine ? "flex-row-reverse" : ""}`,
                children: [
                  /* @__PURE__ */ jsx(
                    "img",
                    {
                      src: msg.senderAvatar,
                      alt: msg.senderName,
                      className: "w-8 h-8 rounded-full object-cover border border-slate-200 shrink-0 mt-0.5"
                    }
                  ),
                  /* @__PURE__ */ jsxs("div", { className: `max-w-[75%] space-y-1 ${isMine ? "text-right" : "text-left"}`, children: [
                    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-2xs text-slate-400", children: [
                      /* @__PURE__ */ jsx("span", { className: `font-semibold ${isMine ? "text-slate-700" : "text-slate-900"}`, children: msg.senderName }),
                      /* @__PURE__ */ jsx("span", { children: "\xB7" }),
                      /* @__PURE__ */ jsx("span", { className: "font-mono", children: msg.timestamp })
                    ] }),
                    /* @__PURE__ */ jsx(
                      "div",
                      {
                        className: `p-3 rounded-2xl text-xs leading-relaxed inline-block text-left ${isMine ? "bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-600 text-white rounded-tr-xs shadow-md shadow-purple-600/25" : "bg-purple-50 text-slate-800 rounded-tl-xs border border-purple-100/80"}`,
                        children: msg.content
                      }
                    )
                  ] })
                ]
              },
              msg.id
            );
          }),
          /* @__PURE__ */ jsx("div", { ref: messagesEndRef })
        ] }),
        /* @__PURE__ */ jsxs(
          "form",
          {
            onSubmit: handleSend,
            className: "p-3 border-t border-slate-100 flex items-center gap-2 bg-slate-50/50",
            children: [
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "text",
                  value: inputText,
                  onChange: (e) => setInputText(e.target.value),
                  placeholder: `Message ${activeChannel?.name || "team"}...`,
                  className: "flex-1 px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                }
              ),
              /* @__PURE__ */ jsx(
                Button,
                {
                  type: "submit",
                  size: "sm",
                  icon: /* @__PURE__ */ jsx(Send, { className: "w-3.5 h-3.5" }),
                  disabled: !inputText.trim(),
                  children: "Send"
                }
              )
            ]
          }
        )
      ] })
    ] })
  ] });
};
export {
  ChatPage
};
