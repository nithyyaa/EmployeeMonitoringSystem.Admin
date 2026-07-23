import { useEffect, useState } from "react";
import AdminLayout from "../../layouts/AdminLayout";
import api from "../../services/api";

interface LiveMonitoring {
    employeeId: string;
    employeeNumber: string;
    fullName: string;
    deviceId: string;
    deviceIdentifier: string;
    hostname: string;
    operatingSystem: string;
    applicationVersion: string;
    status: string;
    lastActivity: string;
    lastHeartbeat: string;
    loginTime: string;
    lastSeenAt: string;
}

function LiveMonitoringPage() {
    const [employees, setEmployees] = useState<LiveMonitoring[]>([]);
    const [selectedEmployee, setSelectedEmployee] =
        useState<LiveMonitoring | null>(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");

    const fetchLiveMonitoring = async () => {
        try {
            setError("");

            const response =
                await api.get<LiveMonitoring[]>("/monitoring/live");

            setEmployees(response.data);
        } catch (error) {
            console.error("Failed to fetch monitoring:", error);
            setError("Failed to load monitoring data.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLiveMonitoring();

        const interval = setInterval(() => {
            fetchLiveMonitoring();
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    const filteredEmployees = employees.filter((employee) => {
        const matchesSearch =
            employee.fullName
                .toLowerCase()
                .includes(searchTerm.toLowerCase()) ||
            employee.employeeNumber
                .toLowerCase()
                .includes(searchTerm.toLowerCase()) ||
            employee.hostname
                .toLowerCase()
                .includes(searchTerm.toLowerCase());

        const matchesStatus =
            statusFilter === "All" ||
            employee.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    const formatSessionDuration = (loginTime: string) => {
        const login = new Date(loginTime).getTime();
        const now = Date.now();

        const diff = now - login;

        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

        return `${hours}h ${minutes}m`;
    };

    if (loading) {
        return (
            <AdminLayout>
                <h2>Loading monitoring data...</h2>
            </AdminLayout>
        );
    }

if (error) {
    return (
        <AdminLayout>
            <h2>{error}</h2>

            <button onClick={fetchLiveMonitoring}>
                Retry
            </button>
        </AdminLayout>
    );
}

return (
    <AdminLayout>

        <div
            style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "20px",
                marginBottom: "20px",
                flexWrap: "wrap"
            }}
        >
            <div>
                <h1 style={{ margin: 0 }}>
                    Live Monitoring
                </h1>

                <p
                    style={{
                        margin: "5px 0 0",
                        color: "#666"
                    }}
                >
                    Monitor employee activity in real time.
                </p>
            </div>

            <input
                type="text"
                placeholder="Search employee, employee number or hostname..."
                value={searchTerm}
                onChange={(e) =>
                    setSearchTerm(e.target.value)
                }
                style={{
                    width: "350px",
                    padding: "10px",
                    border: "1px solid #ddd",
                    borderRadius: "6px"
                }}
            />

            <select
                value={statusFilter}
                onChange={(e) =>
                    setStatusFilter(e.target.value)
                }
                style={{
                    padding: "10px",
                    border: "1px solid #ddd",
                    borderRadius: "6px"
                }}
            >
                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Idle">Idle</option>
                <option value="Offline">Offline</option>
            </select>

            <button
                onClick={fetchLiveMonitoring}
                style={{
                    padding: "10px 18px",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer"
                }}
            >
                Refresh Now
            </button>
        </div>

        <div
            style={{
                background: "#ffffff",
                borderRadius: "10px",
                padding: "20px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                overflowX: "auto"
            }}
        >
            <table
                style={{
                    width: "100%",
                    borderCollapse: "collapse"
                }}
            >
                <thead
                    style={{
                        background: "#f8fafc"
                    }}
                >
                    <tr>
                        <th style={{ padding: "14px", textAlign: "left" }}>
                            Employee
                        </th>

                        <th style={{ padding: "14px", textAlign: "left" }}>
                            Employee Number
                        </th>

                        <th style={{ padding: "14px", textAlign: "left" }}>
                            Device
                        </th>

                        <th style={{ padding: "14px", textAlign: "left" }}>
                            Hostname
                        </th>

                        <th style={{ padding: "14px", textAlign: "left" }}>
                            Status
                        </th>
                    </tr>
                </thead>

                <tbody>
                    {filteredEmployees.length === 0 ? (
                        <tr>
                            <td
                                colSpan={5}
                                style={{
                                    textAlign: "center",
                                    padding: "24px"
                                }}
                            >
                                No active monitoring data found.
                            </td>
                        </tr>
                    ) : (
                        filteredEmployees.map((employee) => (
                            <tr
                                key={employee.employeeId}
                                onClick={() =>
                                    setSelectedEmployee(employee)
                                }
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.background =
                                        "#f8fafc";
                                }}
                                onMouseLeave={(e) => {
                                    if (
                                        selectedEmployee?.employeeId !==
                                        employee.employeeId
                                    ) {
                                        e.currentTarget.style.background =
                                            "white";
                                    }
                                }}
                                style={{
                                    cursor: "pointer",
                                    transition: "0.2s",
                                    background:
                                        selectedEmployee?.employeeId ===
                                        employee.employeeId
                                            ? "#eff6ff"
                                            : "white"
                                }}
                            >
                                <td
                                    style={{
                                        padding: "14px",
                                        borderBottom: "1px solid #e5e7eb",
                                        fontWeight: 500
                                    }}
                                >
                                    {employee.fullName}
                                </td>

                                <td
                                    style={{
                                        padding: "14px",
                                        borderBottom: "1px solid #e5e7eb"
                                    }}
                                >
                                    {employee.employeeNumber}
                                </td>

                                <td
                                    style={{
                                        padding: "14px",
                                        borderBottom: "1px solid #e5e7eb"
                                    }}
                                >
                                    {employee.deviceIdentifier}
                                </td>

                                <td
                                    style={{
                                        padding: "14px",
                                        borderBottom: "1px solid #e5e7eb"
                                    }}
                                >
                                    {employee.hostname}
                                </td>

                                <td
                                    style={{
                                        padding: "14px",
                                        borderBottom: "1px solid #e5e7eb"
                                    }}
                                >
                                    <span
                                        style={{
                                            padding: "6px 14px",
                                            borderRadius: "999px",
                                            fontWeight: 600,
                                            fontSize: "13px",
                                            display: "inline-block",
                                            minWidth: "85px",
                                            textAlign: "center",
                                            backgroundColor:
                                                employee.status === "Active"
                                                    ? "#dcfce7"
                                                    : employee.status === "Idle"
                                                    ? "#fef3c7"
                                                    : "#fee2e2",
                                            color:
                                                employee.status === "Active"
                                                    ? "#166534"
                                                    : employee.status === "Idle"
                                                    ? "#92400e"
                                                    : "#991b1b"
                                        }}
                                    >
                                        {employee.status}
                                    </span>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>

        {selectedEmployee && (
    <div
        onClick={() => setSelectedEmployee(null)}
        style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.45)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000
        }}
    >
        <div
            onClick={(e) => e.stopPropagation()}
            style={{
                width: "700px",
                maxWidth: "90%",
                maxHeight: "90vh",
                overflowY: "auto",
                background: "#ffffff",
                borderRadius: "16px",
                boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
                padding: "30px"
            }}
        >
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    borderBottom: "1px solid #e5e7eb",
                    paddingBottom: "20px",
                    marginBottom: "24px"
                }}
            >
                <div>
                    <div
                        style={{
                            fontSize: "13px",
                            color: "#64748b",
                            fontWeight: 600,
                            letterSpacing: "1px",
                            marginBottom: "8px"
                        }}
                    >
                        EMPLOYEE DETAILS
                    </div>

                    <h2
                        style={{
                            margin: 0,
                            fontSize: "28px",
                            fontWeight: 700
                        }}
                    >
                        {selectedEmployee.fullName}
                    </h2>

                    <p
                        style={{
                            margin: "8px 0 0",
                            color: "#64748b",
                            fontSize: "15px"
                        }}
                    >
                        {selectedEmployee.employeeNumber}
                    </p>
                </div>

                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "flex-end",
                        gap: "12px"
                    }}
                >
                    <button
                        onClick={() =>
                            setSelectedEmployee(null)
                        }
                        style={{
                            width: "36px",
                            height: "36px",
                            borderRadius: "50%",
                            border: "none",
                            background: "#f1f5f9",
                            cursor: "pointer",
                            fontSize: "18px",
                            fontWeight: 600
                        }}
                    >
                        ✕
                    </button>

                    <span
                        style={{
                            padding: "8px 18px",
                            borderRadius: "999px",
                            fontWeight: 600,
                            fontSize: "14px",
                            backgroundColor:
                                selectedEmployee.status === "Active"
                                    ? "#dcfce7"
                                    : selectedEmployee.status === "Idle"
                                    ? "#fef3c7"
                                    : "#fee2e2",
                            color:
                                selectedEmployee.status === "Active"
                                    ? "#166534"
                                    : selectedEmployee.status === "Idle"
                                    ? "#92400e"
                                    : "#991b1b"
                        }}
                    >
                        {selectedEmployee.status}
                    </span>
                </div>
            </div>

            <h3
                style={{
                    marginTop: 0,
                    marginBottom: "18px",
                    color: "#1e293b"
                }}
            >
                Device Information
            </h3>
            <div
    style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "16px",
        marginBottom: "30px"
    }}
>
    {/* Device Identifier */}
    <div
        style={{
            background: "#f8fafc",
            border: "1px solid #e2e8f0",
            borderRadius: "10px",
            padding: "16px"
        }}
    >
        <div
            style={{
                fontSize: "13px",
                color: "#64748b",
                marginBottom: "6px"
            }}
        >
            Device Identifier
        </div>

        <div
            style={{
                fontWeight: 600,
                fontSize: "15px"
            }}
        >
            {selectedEmployee.deviceIdentifier}
        </div>
    </div>

    {/* Hostname */}
    <div
        style={{
            background: "#f8fafc",
            border: "1px solid #e2e8f0",
            borderRadius: "10px",
            padding: "16px"
        }}
    >
        <div
            style={{
                fontSize: "13px",
                color: "#64748b",
                marginBottom: "6px"
            }}
        >
            Hostname
        </div>

        <div
            style={{
                fontWeight: 600,
                fontSize: "15px"
            }}
        >
            {selectedEmployee.hostname}
        </div>
    </div>

    {/* Operating System */}
    <div
        style={{
            background: "#f8fafc",
            border: "1px solid #e2e8f0",
            borderRadius: "10px",
            padding: "16px"
        }}
    >
        <div
            style={{
                fontSize: "13px",
                color: "#64748b",
                marginBottom: "6px"
            }}
        >
            Operating System
        </div>

        <div
            style={{
                fontWeight: 600,
                fontSize: "15px",
                wordBreak: "break-word"
            }}
        >
            {selectedEmployee.operatingSystem}
        </div>
    </div>

    {/* Application Version */}
    <div
        style={{
            background: "#f8fafc",
            border: "1px solid #e2e8f0",
            borderRadius: "10px",
            padding: "16px"
        }}
    >
        <div
            style={{
                fontSize: "13px",
                color: "#64748b",
                marginBottom: "6px"
            }}
        >
            Application Version
        </div>

        <div
            style={{
                fontWeight: 600,
                fontSize: "15px"
            }}
        >
            {selectedEmployee.applicationVersion}
        </div>
    </div>

    
    </div>

<h3
    style={{
        marginBottom: "18px",
        color: "#1e293b"
    }}
>
    Current Session
</h3>

<div
    style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "16px"
    }}
>
    {/* Last Activity */}
    <div
        style={{
            background: "#f8fafc",
            border: "1px solid #e2e8f0",
            borderRadius: "10px",
            padding: "16px"
        }}
    >
        <div
            style={{
                fontSize: "13px",
                color: "#64748b",
                marginBottom: "6px"
            }}
        >
            Last Activity
        </div>

        <div
            style={{
                fontWeight: 600,
                fontSize: "15px"
            }}
        >
            {new Date(selectedEmployee.lastActivity).toLocaleString()}
        </div>
    </div>

    {/* Login Time */}
    <div
        style={{
            background: "#f8fafc",
            border: "1px solid #e2e8f0",
            borderRadius: "10px",
            padding: "16px"
        }}
    >
        <div
            style={{
                fontSize: "13px",
                color: "#64748b",
                marginBottom: "6px"
            }}
        >
            Login Time
        </div>

        <div
    style={{
        fontWeight: 600,
        fontSize: "15px"
    }}
>
    {new Date(selectedEmployee.loginTime).toLocaleString()}
</div>
    </div>

   {/* Session Duration */}
<div
    style={{
        background: "#f8fafc",
        border: "1px solid #e2e8f0",
        borderRadius: "10px",
        padding: "16px"
    }}
> <div
        style={{
            fontSize: "13px",
            color: "#64748b",
            marginBottom: "6px"
        }}
    >
        Session Duration
    </div>
<div
    style={{
        fontWeight: 600,
        fontSize: "15px"
    }}
>
    {formatSessionDuration(selectedEmployee.loginTime)}
</div>
</div>
    {/* Last Heartbeat */}
    <div
        style={{
            background: "#f8fafc",
            border: "1px solid #e2e8f0",
            borderRadius: "10px",
            padding: "16px"
        }}
    >
        <div
            style={{
                fontSize: "13px",
                color: "#64748b",
                marginBottom: "6px"
            }}
        >
            Last Heartbeat
        </div>
  <div
        style={{
            fontWeight: 600,
            fontSize: "15px"
        }}
    >
        {new Date(selectedEmployee.lastHeartbeat).toLocaleString()}
    </div>
    </div>
</div>
<div
    style={{
        background: "#f8fafc",
        border: "1px solid #e2e8f0",
        borderRadius: "10px",
        padding: "16px"
    }}
>
    <div
        style={{
            fontSize: "13px",
            color: "#64748b",
            marginBottom: "6px"
        }}
    >
        Last Seen
    </div>

    <div
        style={{
            fontWeight: 600,
            fontSize: "15px"
        }}
    >
        {selectedEmployee.lastSeenAt
            ? new Date(selectedEmployee.lastSeenAt).toLocaleString()
            : "Never"}
    </div>
</div>
        </div>
    </div>
)}

    </AdminLayout>
);
}

export default LiveMonitoringPage;