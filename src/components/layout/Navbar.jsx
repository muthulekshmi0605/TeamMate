import { jsx, jsxs } from "react/jsx-runtime";
import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Bell,
  Search,
  Menu,
  X,
  User,
  Settings,
  LogOut,
  Sparkles,
  MessageSquare,
  ExternalLink,
  CheckCheck
} from "lucide-react";
import { useApp } from "../../context/AppContext";
const Navbar = ({ onToggleSidebar, isSidebarOpen }) => {
  const { currentUser, notifications, markNotificationAsRead, markAllNotificationsAsRead, logout } = useApp();
  const navigate = useNavigate();
  const [showNotifMenu, setShowNotifMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const notifRef = useRef(null);
  const profileRef = useRef(null);
  const unreadNotifs = notifications.filter((n) => !n.read);
  const firstName = currentUser.name.split(" ")[0] || "Alex";
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setShowNotifMenu(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/projects?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };
  return /* @__PURE__ */ jsxs("header", { className: "sticky top-4 z-40 flex items-center justify-between h-16 sm:h-20 px-4 sm:px-6 bg-white/90 backdrop-blur-xl border border-white/70 rounded-2xl sm:rounded-3xl shadow-xl shadow-purple-950/10 transition-all", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 sm:gap-4", children: [
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: onToggleSidebar,
          className: "p-2 text-slate-700 rounded-xl lg:hidden hover:bg-purple-100/60 focus:outline-none transition-colors",
          "aria-label": "Toggle navigation menu",
          children: isSidebarOpen ? /* @__PURE__ */ jsx(X, { className: "w-5 h-5 text-purple-700" }) : /* @__PURE__ */ jsx(Menu, { className: "w-5 h-5 text-purple-700" })
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsx(
            "img",
            {
              src: currentUser.avatar,
              alt: currentUser.name,
              className: "w-10 h-10 sm:w-11 sm:h-11 rounded-full object-cover ring-2 ring-purple-500/30 shadow-xs"
            }
          ),
          /* @__PURE__ */ jsx("span", { className: "absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full" })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs("h1", { className: "text-sm sm:text-base md:text-lg font-medium text-slate-700 tracking-tight leading-tight", children: [
            "Welcome Back, ",
            /* @__PURE__ */ jsxs("span", { className: "font-extrabold text-slate-900", children: [
              firstName,
              "!"
            ] })
          ] }),
          /* @__PURE__ */ jsxs("p", { className: "text-2xs sm:text-xs text-purple-600/80 font-medium hidden sm:block", children: [
            currentUser.department.split("&")[0],
            " \xB7 ",
            currentUser.academicYear
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 sm:gap-3", children: [
      /* @__PURE__ */ jsxs("form", { onSubmit: handleSearchSubmit, className: "hidden md:flex items-center relative w-56 lg:w-64", children: [
        /* @__PURE__ */ jsx(Search, { className: "w-4 h-4 text-purple-400 absolute left-3 pointer-events-none" }),
        /* @__PURE__ */ jsx(
          "input",
          {
            type: "text",
            value: searchQuery,
            onChange: (e) => setSearchQuery(e.target.value),
            placeholder: "Search projects, skills...",
            className: "w-full pl-9 pr-3 py-2 text-xs bg-purple-50/60 border border-purple-100/80 rounded-xl text-slate-800 placeholder-purple-400/80 focus:bg-white focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 transition-all shadow-inner"
          }
        )
      ] }),
      /* @__PURE__ */ jsxs(
        Link,
        {
          to: "/matches",
          className: "hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-purple-700 bg-purple-50 border border-purple-100 rounded-xl hover:bg-purple-100/80 transition-colors shadow-2xs",
          children: [
            /* @__PURE__ */ jsx(Sparkles, { className: "w-3.5 h-3.5 text-purple-600" }),
            /* @__PURE__ */ jsx("span", { children: "Matches" })
          ]
        }
      ),
      /* @__PURE__ */ jsxs(
        Link,
        {
          to: "/chat",
          className: "relative p-2.5 text-slate-600 hover:text-purple-700 hover:bg-purple-50 rounded-xl transition-colors",
          title: "Team Chat",
          children: [
            /* @__PURE__ */ jsx(MessageSquare, { className: "w-5 h-5" }),
            /* @__PURE__ */ jsx("span", { className: "absolute top-1.5 right-1.5 w-2 h-2 bg-indigo-500 rounded-full ring-2 ring-white" })
          ]
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: "relative", ref: notifRef, children: [
        /* @__PURE__ */ jsxs(
          "button",
          {
            onClick: () => setShowNotifMenu(!showNotifMenu),
            className: "relative p-2.5 text-slate-600 hover:text-purple-700 hover:bg-purple-50 rounded-xl transition-colors focus:outline-none",
            "aria-label": "View notifications",
            children: [
              /* @__PURE__ */ jsx(Bell, { className: "w-5 h-5" }),
              unreadNotifs.length > 0 && /* @__PURE__ */ jsx("span", { className: "absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full ring-2 ring-white animate-pulse" })
            ]
          }
        ),
        showNotifMenu && /* @__PURE__ */ jsxs("div", { className: "absolute right-0 mt-3 w-80 sm:w-96 bg-white/95 backdrop-blur-xl border border-white/80 rounded-2xl shadow-2xl shadow-purple-950/20 z-50 overflow-hidden", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between px-4 py-3 border-b border-purple-100/80 bg-purple-50/40", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsx("h3", { className: "text-xs font-bold text-slate-800", children: "Notifications" }),
              unreadNotifs.length > 0 && /* @__PURE__ */ jsxs("span", { className: "text-2xs bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold px-1.5 py-0.5 rounded-full", children: [
                unreadNotifs.length,
                " new"
              ] })
            ] }),
            unreadNotifs.length > 0 && /* @__PURE__ */ jsxs(
              "button",
              {
                onClick: () => markAllNotificationsAsRead(),
                className: "text-2xs text-purple-600 hover:text-purple-800 flex items-center gap-1 font-semibold",
                children: [
                  /* @__PURE__ */ jsx(CheckCheck, { className: "w-3.5 h-3.5" }),
                  "Mark all read"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsx("div", { className: "divide-y divide-purple-50 max-h-72 overflow-y-auto", children: notifications.length === 0 ? /* @__PURE__ */ jsx("p", { className: "p-4 text-xs text-center text-slate-400", children: "No notifications yet" }) : notifications.slice(0, 5).map((notif) => /* @__PURE__ */ jsxs(
            "div",
            {
              onClick: () => {
                markNotificationAsRead(notif.id);
                if (notif.link) {
                  navigate(notif.link);
                  setShowNotifMenu(false);
                }
              },
              className: `p-3 text-xs hover:bg-purple-50/50 transition-colors cursor-pointer ${!notif.read ? "bg-purple-50/40" : ""}`,
              children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                  /* @__PURE__ */ jsx("p", { className: "font-semibold text-slate-800 text-xs", children: notif.title }),
                  /* @__PURE__ */ jsx("span", { className: "text-2xs text-slate-400 whitespace-nowrap", children: notif.createdAt })
                ] }),
                /* @__PURE__ */ jsx("p", { className: "text-slate-500 text-xs mt-1 leading-relaxed", children: notif.message })
              ]
            },
            notif.id
          )) }),
          /* @__PURE__ */ jsx(
            Link,
            {
              to: "/notifications",
              onClick: () => setShowNotifMenu(false),
              className: "block p-2.5 text-center text-xs font-semibold text-purple-600 hover:bg-purple-50 border-t border-purple-100/60 transition-colors",
              children: "View all notifications"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "relative", ref: profileRef, children: [
        /* @__PURE__ */ jsx(
          "button",
          {
            onClick: () => setShowProfileMenu(!showProfileMenu),
            className: "flex items-center gap-2 p-1.5 rounded-xl hover:bg-purple-50 transition-colors focus:outline-none",
            "aria-label": "User profile menu",
            children: /* @__PURE__ */ jsx(
              "img",
              {
                src: currentUser.avatar,
                alt: currentUser.name,
                className: "w-9 h-9 rounded-full object-cover ring-2 ring-purple-600/40 shadow-xs"
              }
            )
          }
        ),
        showProfileMenu && /* @__PURE__ */ jsxs("div", { className: "absolute right-0 mt-3 w-56 bg-white/95 backdrop-blur-xl border border-white/80 rounded-2xl shadow-2xl shadow-purple-950/20 z-50 py-2 overflow-hidden", children: [
          /* @__PURE__ */ jsxs("div", { className: "px-4 py-2.5 border-b border-purple-100/80", children: [
            /* @__PURE__ */ jsx("p", { className: "text-xs font-bold text-slate-900", children: currentUser.name }),
            /* @__PURE__ */ jsx("p", { className: "text-2xs text-slate-500 truncate", children: currentUser.email })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "py-1", children: [
            /* @__PURE__ */ jsxs(
              Link,
              {
                to: "/profile",
                onClick: () => setShowProfileMenu(false),
                className: "flex items-center gap-2.5 px-4 py-2 text-xs text-slate-700 hover:bg-purple-50 hover:text-purple-900 transition-colors",
                children: [
                  /* @__PURE__ */ jsx(User, { className: "w-4 h-4 text-purple-500" }),
                  /* @__PURE__ */ jsx("span", { children: "My Profile" })
                ]
              }
            ),
            /* @__PURE__ */ jsxs(
              Link,
              {
                to: "/settings",
                onClick: () => setShowProfileMenu(false),
                className: "flex items-center gap-2.5 px-4 py-2 text-xs text-slate-700 hover:bg-purple-50 hover:text-purple-900 transition-colors",
                children: [
                  /* @__PURE__ */ jsx(Settings, { className: "w-4 h-4 text-purple-500" }),
                  /* @__PURE__ */ jsx("span", { children: "Settings" })
                ]
              }
            ),
            /* @__PURE__ */ jsxs(
              Link,
              {
                to: "/mentor",
                onClick: () => setShowProfileMenu(false),
                className: "flex items-center gap-2.5 px-4 py-2 text-xs text-slate-700 hover:bg-purple-50 hover:text-purple-900 transition-colors",
                children: [
                  /* @__PURE__ */ jsx(ExternalLink, { className: "w-4 h-4 text-purple-500" }),
                  /* @__PURE__ */ jsx("span", { children: "Mentor View" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsx("div", { className: "border-t border-purple-100/80 pt-1", children: /* @__PURE__ */ jsxs(
            "button",
            {
              onClick: () => {
                setShowProfileMenu(false);
                logout();
                navigate("/login");
              },
              className: "flex items-center gap-2.5 w-full px-4 py-2 text-xs text-rose-600 hover:bg-rose-50 transition-colors text-left font-medium",
              children: [
                /* @__PURE__ */ jsx(LogOut, { className: "w-4 h-4 text-rose-500" }),
                /* @__PURE__ */ jsx("span", { children: "Sign out" })
              ]
            }
          ) })
        ] })
      ] })
    ] })
  ] });
};
export {
  Navbar
};
