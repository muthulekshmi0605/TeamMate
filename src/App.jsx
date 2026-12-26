import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';

// Layouts
import { AppLayout } from './components/layout/AppLayout';
import { AuthLayout } from './components/layout/AuthLayout';

// Pages

const LoginPage = lazy(() => import('./pages/auth/LoginPage').then((module) => ({ default: module.LoginPage })));
const RegisterPage = lazy(() => import('./pages/auth/RegisterPage').then((module) => ({ default: module.RegisterPage })));
const DashboardPage = lazy(() => import('./pages/dashboard/DashboardPage').then((module) => ({ default: module.DashboardPage })));
const ProfilePage = lazy(() => import('./pages/profile/ProfilePage').then((module) => ({ default: module.ProfilePage })));
const SkillsPage = lazy(() => import('./pages/profile/SkillsPage').then((module) => ({ default: module.SkillsPage })));
const ProjectsListPage = lazy(() => import('./pages/projects/ProjectsListPage').then((module) => ({ default: module.ProjectsListPage })));
const ProjectDetailPage = lazy(() => import('./pages/projects/ProjectDetailPage').then((module) => ({ default: module.ProjectDetailPage })));
const CreateProjectPage = lazy(() => import('./pages/projects/CreateProjectPage').then((module) => ({ default: module.CreateProjectPage })));
const MyProjectsPage = lazy(() => import('./pages/projects/MyProjectsPage').then((module) => ({ default: module.MyProjectsPage })));
const MatchesPage = lazy(() => import('./pages/matching/MatchesPage').then((module) => ({ default: module.MatchesPage })));
const RequestsPage = lazy(() => import('./pages/collaboration/RequestsPage').then((module) => ({ default: module.RequestsPage })));
const TeamPage = lazy(() => import('./pages/collaboration/TeamPage').then((module) => ({ default: module.TeamPage })));
const TasksKanbanPage = lazy(() => import('./pages/workspace/TasksKanbanPage').then((module) => ({ default: module.TasksKanbanPage })));
const ChatPage = lazy(() => import('./pages/workspace/ChatPage').then((module) => ({ default: module.ChatPage })));
const FilesPage = lazy(() => import('./pages/workspace/FilesPage').then((module) => ({ default: module.FilesPage })));
const ReviewsPage = lazy(() => import('./pages/workspace/ReviewsPage').then((module) => ({ default: module.ReviewsPage })));
const NotificationsPage = lazy(() => import('./pages/workspace/NotificationsPage').then((module) => ({ default: module.NotificationsPage })));
const SettingsPage = lazy(() => import('./pages/settings/SettingsPage').then((module) => ({ default: module.SettingsPage })));
const MentorDashboardPage = lazy(() => import('./pages/dashboards/MentorDashboardPage').then((module) => ({ default: module.MentorDashboardPage })));
const AdminDashboardPage = lazy(() => import('./pages/dashboards/AdminDashboardPage').then((module) => ({ default: module.AdminDashboardPage })));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((module) => ({ default: module.NotFoundPage })));

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useApp();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
};

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Suspense fallback={<div className="p-6 text-sm text-slate-500" role="status">Loading page…</div>}>
        <Routes>
          {/* Auth Layout Routes */}
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Route>

          {/* Authenticated Application Layout Routes */}
          <Route
            element={
              <ProtectedRoute>
                <AppLayout />
              </ProtectedRoute>
            }
          >
            {/* Default root redirect */}
            <Route path="/" element={<Navigate to="/dashboard" replace />} />

            {/* B. Student Dashboard */}
            <Route path="/dashboard" element={<DashboardPage />} />

            {/* C. Profile & Skills */}
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/skills" element={<SkillsPage />} />

            {/* D. Projects */}
            <Route path="/projects" element={<ProjectsListPage />} />
            <Route path="/projects/new" element={<CreateProjectPage />} />
            <Route path="/projects/:id" element={<ProjectDetailPage />} />
            <Route path="/my-projects" element={<MyProjectsPage />} />

            {/* E. Smart Teammate Matching */}
            <Route path="/matches" element={<MatchesPage />} />

            {/* F. Collaboration Requests & Team */}
            <Route path="/requests" element={<RequestsPage />} />
            <Route path="/team" element={<TeamPage />} />

            {/* G. Tasks / Kanban */}
            <Route path="/tasks" element={<TasksKanbanPage />} />

            {/* H. Communication & Shared Resources */}
            <Route path="/chat" element={<ChatPage />} />
            <Route path="/files" element={<FilesPage />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="/notifications" element={<NotificationsPage />} />

            {/* I. Settings & Dashboards */}
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/mentor" element={<MentorDashboardPage />} />
            <Route path="/admin" element={<AdminDashboardPage />} />

            {/* 404 Route */}
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
        </Suspense>
      </BrowserRouter>
    </AppProvider>
  );
}
