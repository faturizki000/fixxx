import { Route, Routes, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage.tsx';
import DashboardPage from './pages/DashboardPage.tsx';
import NotFoundPage from './pages/NotFoundPage.tsx';
import ProtectedRoute from './components/ProtectedRoute.tsx';

import AdminDashboard from './pages/admin/AdminDashboard.tsx';
import UserManagement from './pages/admin/UserManagement.tsx';
import AuditLog from './pages/admin/AuditLog.tsx';
import Logistics from './pages/admin/Logistics.tsx';
import Documents from './pages/admin/Documents.tsx';
import Announcements from './pages/admin/Announcements.tsx';
import Roles from './pages/admin/Roles.tsx';
import Battalions from './pages/admin/Battalions.tsx';
import ShiftSchedule from './pages/admin/ShiftSchedule.tsx';
import AttendanceReport from './pages/admin/AttendanceReport.tsx';
import Settings from './pages/admin/Settings.tsx';
import GatePassMonitorPage from './pages/admin/GatePassMonitorPage.tsx';

import KomandanDashboard from './pages/komandan/KomandanDashboard.tsx';
import TaskManagement from './pages/komandan/TaskManagement.tsx';
import Personnel from './pages/komandan/Personnel.tsx';
import Reports from './pages/komandan/Reports.tsx';
import Evaluation from './pages/komandan/Evaluation.tsx';
import KomandanAttendance from './pages/komandan/KomandanAttendance.tsx';
import LogisticsRequest from './pages/komandan/LogisticsRequest.tsx';
import GatePassApprovalPage from './pages/komandan/GatePassApprovalPage.tsx';

import PrajuritDashboard from './pages/prajurit/PrajuritDashboard.tsx';
import MyTasks from './pages/prajurit/MyTasks.tsx';
import Attendance from './pages/prajurit/Attendance.tsx';
import Messages from './pages/prajurit/Messages.tsx';
import LeaveRequest from './pages/prajurit/LeaveRequest.tsx';
import Profile from './pages/prajurit/Profile.tsx';
import GatePassPage from './pages/prajurit/GatePassPage.tsx';

import GuardDashboard from './pages/guard/GuardDashboard.tsx';
import GateScannerPage from './pages/guard/GateScannerPage.tsx';

export function Router() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute allowedRoles={['admin', 'guard', 'komandan', 'prajurit', 'user']}>
            <DashboardPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/users"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <UserManagement />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/audit"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AuditLog />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/logistics"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <Logistics />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/documents"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <Documents />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/announcements"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <Announcements />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/schedule"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <ShiftSchedule />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/attendance"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AttendanceReport />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/roles"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <Roles />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/battalions"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <Battalions />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/settings"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <Settings />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/gatepass-monitor"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <GatePassMonitorPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/komandan/dashboard"
        element={
          <ProtectedRoute allowedRoles={['komandan', 'admin']}>
            <KomandanDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/komandan/tasks"
        element={
          <ProtectedRoute allowedRoles={['komandan', 'admin']}>
            <TaskManagement />
          </ProtectedRoute>
        }
      />
      <Route
        path="/komandan/personnel"
        element={
          <ProtectedRoute allowedRoles={['komandan', 'admin']}>
            <Personnel />
          </ProtectedRoute>
        }
      />
      <Route
        path="/komandan/reports"
        element={
          <ProtectedRoute allowedRoles={['komandan', 'admin']}>
            <Reports />
          </ProtectedRoute>
        }
      />
      <Route
        path="/komandan/evaluation"
        element={
          <ProtectedRoute allowedRoles={['komandan', 'admin']}>
            <Evaluation />
          </ProtectedRoute>
        }
      />
      <Route
        path="/komandan/attendance"
        element={
          <ProtectedRoute allowedRoles={['komandan', 'admin']}>
            <KomandanAttendance />
          </ProtectedRoute>
        }
      />
      <Route
        path="/komandan/logistics-request"
        element={
          <ProtectedRoute allowedRoles={['komandan', 'admin']}>
            <LogisticsRequest />
          </ProtectedRoute>
        }
      />
      <Route
        path="/komandan/gatepass-approval"
        element={
          <ProtectedRoute allowedRoles={['komandan', 'admin']}>
            <GatePassApprovalPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/komandan/gatepass-monitor"
        element={
          <ProtectedRoute allowedRoles={['komandan', 'admin']}>
            <GatePassMonitorPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/prajurit/dashboard"
        element={
          <ProtectedRoute allowedRoles={['prajurit', 'komandan', 'admin']}>
            <PrajuritDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/prajurit/tasks"
        element={
          <ProtectedRoute allowedRoles={['prajurit', 'komandan', 'admin']}>
            <MyTasks />
          </ProtectedRoute>
        }
      />
      <Route
        path="/prajurit/attendance"
        element={
          <ProtectedRoute allowedRoles={['prajurit', 'komandan', 'admin']}>
            <Attendance />
          </ProtectedRoute>
        }
      />
      <Route
        path="/prajurit/messages"
        element={
          <ProtectedRoute allowedRoles={['prajurit', 'komandan', 'admin']}>
            <Messages />
          </ProtectedRoute>
        }
      />
      <Route
        path="/prajurit/leave"
        element={
          <ProtectedRoute allowedRoles={['prajurit', 'komandan', 'admin']}>
            <LeaveRequest />
          </ProtectedRoute>
        }
      />
      <Route
        path="/prajurit/profile"
        element={
          <ProtectedRoute allowedRoles={['prajurit', 'komandan', 'admin']}>
            <Profile />
          </ProtectedRoute>
        }
      />
      <Route
        path="/prajurit/gatepass"
        element={
          <ProtectedRoute allowedRoles={['prajurit', 'komandan', 'admin']}>
            <GatePassPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/guard/dashboard"
        element={
          <ProtectedRoute allowedRoles={['guard', 'admin']}>
            <GuardDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/guard/gatepass-scan"
        element={
          <ProtectedRoute allowedRoles={['guard', 'admin']}>
            <GateScannerPage />
          </ProtectedRoute>
        }
      />

      <Route path="/not-found" element={<NotFoundPage />} />
      <Route path="/*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
