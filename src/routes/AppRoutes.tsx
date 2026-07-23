import { BrowserRouter, Routes, Route } from "react-router-dom";

import ProtectedRoute from "../pages/auth/ProtectedRoute";

import LoginPage from "../pages/auth/LoginPage";

import DashboardPage from "../pages/dashboard/DashboardPage";

import EmployeesPage from "../pages/employees/EmployeesPage";
import EmployeeDetailsPage from "../pages/employees/EmployeeDetailsPage";
import EditEmployeePage from "../pages/employees/EditEmployeePage";
import AddEmployeePage from "../pages/employees/AddEmployeePage";

import DevicesPage from "../pages/devices/DevicesPage";
import EditDevicePage from "../pages/devices/EditDevicePage";

import LiveMonitoringPage from "../pages/monitoring/LiveMonitoringPage";

import ReportsPage from "../pages/reports/ReportsPage";
import EmployeeReportPage from "../pages/reports/EmployeeReportPage";

import SettingsPage from "../pages/settings/SettingsPage";

import NotFoundPage from "../pages/notfound/NotFoundPage";

function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Public Login */}
                <Route
                    path="/login"
                    element={<LoginPage />}
                />

                {/* Dashboard */}
                <Route
                    path="/"
                    element={
                        <ProtectedRoute allowedRoles={["Admin"]}>
                            <DashboardPage />
                        </ProtectedRoute>
                    }
                />

                {/* Employees */}
                <Route
                    path="/employees"
                    element={
                        <ProtectedRoute allowedRoles={["Admin"]}>
                            <EmployeesPage />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/employees/add"
                    element={
                        <ProtectedRoute allowedRoles={["Admin"]}>
                            <AddEmployeePage />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/employees/:employeeId"
                    element={
                        <ProtectedRoute allowedRoles={["Admin"]}>
                            <EmployeeDetailsPage />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/employees/:employeeId/edit"
                    element={
                        <ProtectedRoute allowedRoles={["Admin"]}>
                            <EditEmployeePage />
                        </ProtectedRoute>
                    }
                />

                {/* Devices */}
                <Route
                    path="/devices"
                    element={
                        <ProtectedRoute allowedRoles={["Admin"]}>
                            <DevicesPage />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/devices/:deviceId/edit"
                    element={
                        <ProtectedRoute allowedRoles={["Admin"]}>
                            <EditDevicePage />
                        </ProtectedRoute>
                    }
                />

                {/* Live Monitoring */}
                <Route
                    path="/monitoring"
                    element={
                        <ProtectedRoute allowedRoles={["Admin"]}>
                            <LiveMonitoringPage />
                        </ProtectedRoute>
                    }
                />

                {/* Reports */}
                <Route
                    path="/reports"
                    element={
                        <ProtectedRoute allowedRoles={["Admin"]}>
                            <ReportsPage />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/reports/:employeeId"
                    element={
                        <ProtectedRoute allowedRoles={["Admin"]}>
                            <EmployeeReportPage />
                        </ProtectedRoute>
                    }
                />

                {/* Settings */}
                <Route
                    path="/settings"
                    element={
                        <ProtectedRoute allowedRoles={["Admin"]}>
                            <SettingsPage />
                        </ProtectedRoute>
                    }
                />

                {/* 404 */}
                <Route
                    path="*"
                    element={<NotFoundPage />}
                />

            </Routes>
        </BrowserRouter>
    );
}

export default AppRoutes;