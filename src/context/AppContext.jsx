import { jsx } from "react/jsx-runtime";
import { createContext, useContext, useState, useEffect } from "react";
import {
  CURRENT_USER,
  MOCK_STUDENTS,
  MOCK_PROJECTS,
  MOCK_REQUESTS,
  MOCK_TASKS,
  MOCK_CHANNELS,
  MOCK_MESSAGES,
  MOCK_FILES,
  MOCK_REVIEWS,
  MOCK_NOTIFICATIONS
} from "../data/mockData";
import { scoreCandidate } from "../utils/compatibility";
const AppContext = createContext(void 0);
const mergeFixtures = (defaults, saved) => {
  if (!Array.isArray(saved)) return defaults;
  const savedById = new Map(saved.map((item) => [item.id, item]));
  const defaultIds = new Set(defaults.map((item) => item.id));
  return [...defaults.map((item) => ({ ...item, ...(savedById.get(item.id) || {}) })), ...saved.filter((item) => !defaultIds.has(item.id))];
};
const STORAGE_KEYS = {
  USER: "skillswap_user_v1",
  STUDENTS: "skillswap_students_v1",
  PROJECTS: "skillswap_projects_v1",
  REQUESTS: "skillswap_requests_v1",
  TASKS: "skillswap_tasks_v1",
  CHANNELS: "skillswap_channels_v1",
  MESSAGES: "skillswap_messages_v1",
  FILES: "skillswap_files_v1",
  REVIEWS: "skillswap_reviews_v1",
  NOTIFICATIONS: "skillswap_notifs_v1",
  AUTH: "skillswap_auth_v1"
};
const AppProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.USER);
    return saved ? { ...CURRENT_USER, ...JSON.parse(saved) } : CURRENT_USER;
  });
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.STUDENTS);
    return saved ? mergeFixtures(MOCK_STUDENTS, JSON.parse(saved)) : MOCK_STUDENTS;
  });
  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.PROJECTS);
    return saved ? mergeFixtures(MOCK_PROJECTS, JSON.parse(saved)) : MOCK_PROJECTS;
  });
  const [requests, setRequests] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.REQUESTS);
    return saved ? JSON.parse(saved) : MOCK_REQUESTS;
  });
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.TASKS);
    return saved ? JSON.parse(saved) : MOCK_TASKS;
  });
  const [channels, setChannels] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CHANNELS);
    return saved ? JSON.parse(saved) : MOCK_CHANNELS;
  });
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.MESSAGES);
    return saved ? JSON.parse(saved) : MOCK_MESSAGES;
  });
  const [files, setFiles] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.FILES);
    return saved ? JSON.parse(saved) : MOCK_FILES;
  });
  const [reviews, setReviews] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.REVIEWS);
    return saved ? JSON.parse(saved) : MOCK_REVIEWS;
  });
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
    return saved ? JSON.parse(saved) : MOCK_NOTIFICATIONS;
  });
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.AUTH);
    return saved !== null ? JSON.parse(saved) : true;
  });
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(currentUser));
  }, [currentUser]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(students));
  }, [students]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
  }, [projects]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(requests));
  }, [requests]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
  }, [tasks]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CHANNELS, JSON.stringify(channels));
  }, [channels]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(messages));
  }, [messages]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.FILES, JSON.stringify(files));
  }, [files]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(reviews));
  }, [reviews]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));
  }, [notifications]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify(isAuthenticated));
  }, [isAuthenticated]);
  const login = (email) => {
    const found = students.find((s) => s.email.toLowerCase() === email.toLowerCase());
    if (!found) return false;
    setCurrentUser(found);
    setIsAuthenticated(true);
    return true;
  };
  const registerProfile = (profileData) => {
    const normalizedEmail = profileData.email.trim().toLowerCase();
    const duplicate = students.some((student) => student.email.toLowerCase() === normalizedEmail);
    if (duplicate) return false;
    const next = {
      id: `usr-${Date.now()}`,
      name: profileData.name,
      email: normalizedEmail,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
      accountType: profileData.accountType,
      department: profileData.department,
      academicYear: profileData.accountType === "Student" ? "1st Year" : "Professional",
      bio: "",
      location: "",
      city: "",
      locationPreference: "Anywhere in the world",
      availability: "Available (15+ hrs/wk)",
      collegeEmail: profileData.collegeEmail || "",
      collegeEmailVerified: false,
      professionalEmailVerified: false,
      githubUrl: "",
      portfolioUrl: "",
      interests: [],
      skills: [],
      previousProjects: [],
      completedProjectsCount: 0,
      rating: 0,
      reviewsCount: 0
    };
    setCurrentUser(next);
    setStudents((list) => [next, ...list]);
    setIsAuthenticated(true);
    return true;
  };
  const logout = () => {
    setIsAuthenticated(false);
  };
  const updateProfile = (updated) => {
    setCurrentUser((prev) => {
      const next = { ...prev, ...updated };
      if (Object.hasOwn(updated, "city") && updated.city !== prev.city) {
        const matchingCity = students.find((student) => student.city?.toLowerCase() === updated.city?.trim().toLowerCase());
        next.coordinates = matchingCity?.coordinates;
      }
      setStudents((list) => list.map((s) => s.id === prev.id ? next : s));
      return next;
    });
  };
  const addSkill = (newSkill) => {
    const skill = {
      ...newSkill,
      id: `sk-${Date.now()}`,
      endorsements: 1
    };
    setCurrentUser((prev) => {
      const next = { ...prev, skills: [...prev.skills, skill] };
      setStudents((list) => list.map((s) => s.id === prev.id ? next : s));
      return next;
    });
  };
  const removeSkill = (skillId) => {
    setCurrentUser((prev) => {
      const next = { ...prev, skills: prev.skills.filter((s) => s.id !== skillId) };
      setStudents((list) => list.map((s) => s.id === prev.id ? next : s));
      return next;
    });
  };
  const updateSkillLevel = (skillId, level) => {
    setCurrentUser((prev) => {
      const next = {
        ...prev,
        skills: prev.skills.map((s) => s.id === skillId ? { ...s, level } : s)
      };
      setStudents((list) => list.map((s) => s.id === prev.id ? next : s));
      return next;
    });
  };
  const createProject = (projectData) => {
    const newId = `proj-${Date.now()}`;
    const newProject = {
      ...projectData,
      id: newId,
      createdAt: "Just now",
      leadId: currentUser.id,
      leadName: currentUser.name,
      leadAvatar: currentUser.avatar,
      leadDepartment: currentUser.department,
      members: [
        {
          studentId: currentUser.id,
          name: currentUser.name,
          avatar: currentUser.avatar,
          role: "Project Creator & Lead",
          department: currentUser.department,
          joinedAt: "Today",
          isLead: true
        }
      ]
    };
    setProjects((prev) => [newProject, ...prev]);
    const newChannel = {
      id: `chan-${newId}`,
      name: `#${projectData.title.split(":")[0].toLowerCase().replace(/[^a-z0-9]/g, "-")}`,
      type: "project",
      projectId: newId,
      participantIds: [currentUser.id],
      lastMessage: "Project channel initialized.",
      lastMessageTime: "Just now",
      unreadCount: 0
    };
    setChannels((prev) => [...prev, newChannel]);
    setMessages((prev) => ({
      ...prev,
      [newChannel.id]: [
        {
          id: `msg-${Date.now()}`,
          channelId: newChannel.id,
          senderId: currentUser.id,
          senderName: currentUser.name,
          senderAvatar: currentUser.avatar,
          content: `Welcome to the official collaboration channel for ${projectData.title}!`,
          timestamp: "Just now"
        }
      ]
    }));
    const notif = {
      id: `notif-${Date.now()}`,
      title: "Project Created Successfully",
      message: `Your project "${projectData.title}" is now open for project collaboration.`,
      type: "project",
      link: `/projects/${newId}`,
      read: false,
      createdAt: "Just now"
    };
    setNotifications((prev) => [notif, ...prev]);
    return newId;
  };
  const updateProject = (id, updated) => {
    setProjects((prev) => prev.map((p) => p.id === id ? { ...p, ...updated } : p));
  };
  const toggleBookmark = (id) => {
    setProjects((prev) => prev.map((p) => p.id === id ? { ...p, isBookmarked: !p.isBookmarked } : p));
  };
  const sendRequest = (data) => {
    const targetProject = projects.find((p) => p.id === data.projectId);
    const receiver = students.find((s) => s.id === data.receiverId);
    const newRequest = {
      id: `req-${Date.now()}`,
      type: data.type || "join",
      projectId: data.projectId,
      projectTitle: targetProject ? targetProject.title : "Project",
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderAvatar: currentUser.avatar,
      senderDepartment: currentUser.department,
      senderYear: currentUser.academicYear,
      senderSkills: currentUser.skills.map((s) => s.name),
      receiverId: data.receiverId,
      receiverName: receiver ? receiver.name : "Project Lead",
      roleRequested: data.roleRequested,
      message: data.message,
      status: "Pending",
      createdAt: "Just now"
    };
    setRequests((prev) => [newRequest, ...prev]);
    const notif = {
      id: `notif-${Date.now()}`,
      title: "Collaboration Request Dispatched",
      message: `Your request to join "${newRequest.projectTitle}" as ${data.roleRequested} has been sent.`,
      type: "request",
      link: "/requests",
      read: false,
      createdAt: "Just now"
    };
    setNotifications((prev) => [notif, ...prev]);
  };
  const acceptRequest = (requestId) => {
    const req = requests.find((r) => r.id === requestId);
    if (!req) return;
    setRequests((prev) => prev.map((r) => r.id === requestId ? { ...r, status: "Accepted" } : r));
    const joiningMemberId = req.type === "invite" ? req.receiverId : req.senderId;
    const joiningMember = students.find((s) => s.id === joiningMemberId) || (currentUser.id === joiningMemberId ? currentUser : null) || {
      id: joiningMemberId,
      name: req.type === "invite" ? req.receiverName : req.senderName,
      avatar: req.type === "invite" ? currentUser.avatar : req.senderAvatar,
      department: req.type === "invite" ? currentUser.department : req.senderDepartment
    };
    setProjects((prev) => prev.map((p) => {
      if (p.id === req.projectId) {
        const alreadyMember = p.members.some((m) => m.studentId === joiningMemberId);
        if (alreadyMember) return p;
        return {
          ...p,
          members: [
            ...p.members,
            {
              studentId: joiningMemberId,
              name: joiningMember.name,
              avatar: joiningMember.avatar,
              role: req.roleRequested,
              department: joiningMember.department || "Independent professional",
              joinedAt: "Today"
            }
          ],
          openRoles: p.openRoles.filter((r) => r.toLowerCase() !== req.roleRequested.toLowerCase())
        };
      }
      return p;
    }));
    const notif = {
      id: `notif-${Date.now()}`,
      title: "Request Accepted",
      message: `${joiningMember.name} has been added to ${req.projectTitle}.`,
      type: "request",
      link: "/team",
      read: false,
      createdAt: "Just now"
    };
    setNotifications((prev) => [notif, ...prev]);
  };
  const rejectRequest = (requestId) => {
    setRequests((prev) => prev.map((r) => r.id === requestId ? { ...r, status: "Rejected" } : r));
  };
  const withdrawRequest = (requestId) => {
    setRequests((prev) => prev.filter((r) => r.id !== requestId));
  };
  const removeTeamMember = (projectId, studentId) => {
    setProjects((prev) => prev.map((p) => {
      if (p.id === projectId) {
        return {
          ...p,
          members: p.members.filter((m) => m.studentId !== studentId)
        };
      }
      return p;
    }));
  };
  const getSmartMatches = (targetProjectId) => {
    const referenceProject = targetProjectId ? projects.find((p) => p.id === targetProjectId) : projects.find((p) => p.leadId === currentUser.id) || projects[0];
    const currentMemberIds = referenceProject?.members.map((m) => m.studentId) || [currentUser.id];
    const candidateStudents = students.filter((s) => s.id !== currentUser.id && !currentMemberIds.includes(s.id));
    return candidateStudents.map((student) => {
      const result = scoreCandidate(referenceProject, student);
      return {
        student,
        ...result
      };
    }).sort((a, b) => b.matchScore - a.matchScore);
  };
  const addTask = (taskData) => {
    const newTask = {
      ...taskData,
      id: `tsk-${Date.now()}`
    };
    setTasks((prev) => [newTask, ...prev]);
    const notif = {
      id: `notif-${Date.now()}`,
      title: "New Task Created",
      message: `Task "${newTask.title}" added to ${newTask.projectTitle}.`,
      type: "task",
      link: "/tasks",
      read: false,
      createdAt: "Just now"
    };
    setNotifications((prev) => [notif, ...prev]);
  };
  const updateTaskStatus = (taskId, status) => {
    setTasks((prev) => prev.map((t) => t.id === taskId ? { ...t, status } : t));
  };
  const deleteTask = (taskId) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
  };
  const sendMessage = (channelId, content) => {
    if (!content.trim()) return;
    const newMsg = {
      id: `msg-${Date.now()}`,
      channelId,
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderAvatar: currentUser.avatar,
      content,
      timestamp: "Just now"
    };
    setMessages((prev) => ({
      ...prev,
      [channelId]: [...prev[channelId] || [], newMsg]
    }));
    setChannels((prev) => prev.map((c) => c.id === channelId ? {
      ...c,
      lastMessage: `${currentUser.name.split(" ")[0]}: ${content}`,
      lastMessageTime: "Just now"
    } : c));
  };
  const uploadFile = (fileData) => {
    const newFile = {
      ...fileData,
      id: `file-${Date.now()}`,
      uploadedBy: currentUser.id,
      uploadedByName: currentUser.name,
      uploadedAt: "Today",
      downloadUrl: "#"
    };
    setFiles((prev) => [newFile, ...prev]);
    const notif = {
      id: `notif-${Date.now()}`,
      title: "File Uploaded",
      message: `"${newFile.name}" was shared with the project workspace.`,
      type: "project",
      link: "/files",
      read: false,
      createdAt: "Just now"
    };
    setNotifications((prev) => [notif, ...prev]);
  };
  const addReview = (reviewData) => {
    const newRev = {
      ...reviewData,
      id: `rev-${Date.now()}`,
      reviewerId: currentUser.id,
      reviewerName: currentUser.name,
      reviewerAvatar: currentUser.avatar,
      createdAt: "Just now"
    };
    setReviews((prev) => [newRev, ...prev]);
    const notif = {
      id: `notif-${Date.now()}`,
      title: "Peer Review Submitted",
      message: `Your evaluation for ${reviewData.revieweeName} was posted.`,
      type: "review",
      link: "/reviews",
      read: false,
      createdAt: "Just now"
    };
    setNotifications((prev) => [notif, ...prev]);
  };
  const markNotificationAsRead = (id) => {
    setNotifications((prev) => prev.map((n) => n.id === id ? { ...n, read: true } : n));
  };
  const markAllNotificationsAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };
  const resetDemoData = () => {
    setCurrentUser(CURRENT_USER);
    setStudents(MOCK_STUDENTS);
    setProjects(MOCK_PROJECTS);
    setRequests(MOCK_REQUESTS);
    setTasks(MOCK_TASKS);
    setChannels(MOCK_CHANNELS);
    setMessages(MOCK_MESSAGES);
    setFiles(MOCK_FILES);
    setReviews(MOCK_REVIEWS);
    setNotifications(MOCK_NOTIFICATIONS);
    setIsAuthenticated(true);
    Object.values(STORAGE_KEYS).forEach((k) => localStorage.removeItem(k));
  };
  return /* @__PURE__ */ jsx(
    AppContext.Provider,
    {
      value: {
        currentUser,
        students,
        projects,
        requests,
        tasks,
        channels,
        messages,
        files,
        reviews,
        notifications,
        isAuthenticated,
        login,
        registerProfile,
        logout,
        updateProfile,
        addSkill,
        removeSkill,
        updateSkillLevel,
        createProject,
        updateProject,
        toggleBookmark,
        sendRequest,
        acceptRequest,
        rejectRequest,
        withdrawRequest,
        removeTeamMember,
        getSmartMatches,
        addTask,
        updateTaskStatus,
        deleteTask,
        sendMessage,
        uploadFile,
        addReview,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        resetDemoData
      },
      children
    }
  );
};
const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
export {
  AppProvider,
  useApp
};
