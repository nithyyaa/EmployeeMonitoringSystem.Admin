import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AdminLayout from "../../layouts/AdminLayout";
import api from "../../services/api";

import type { EmployeeProfile } from "../../types/employeeProfile";
import type { LiveMonitoring } from "../../types/liveMonitoring";
import type { LatestLocation } from "../../types/location";
import type { LocationHistory } from "../../types/locationHistory";

function EmployeeDetailsPage() {

    const { employeeId } = useParams();

    const navigate = useNavigate();

    const [employee, setEmployee] =
        useState<EmployeeProfile | null>(null);

    const [liveStatus, setLiveStatus] =
        useState("Offline");

    const [location, setLocation] =
        useState<LatestLocation | null>(null);

    const [locationHistory, setLocationHistory] =
        useState<LocationHistory[]>([]);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");

    const [disabling, setDisabling] =
        useState(false);

    const fetchLiveStatus = async () => {

        if (!employeeId)
            return;

        try {

            const monitoringResponse =
                await api.get<LiveMonitoring[]>(
                    "/monitoring/live"
                );

            const monitoringEmployee =
                monitoringResponse.data.find(
                    monitoring =>
                        monitoring.employeeId === employeeId
                );

            setLiveStatus(
                monitoringEmployee?.status ?? "Offline"
            );

        }
        catch (error) {

            console.error(
                "Failed to load live status:",
                error
            );

        }

    };

    const fetchLatestLocation = async () => {

        if (!employeeId)
            return;

        try {

            const response =
                await api.get<LatestLocation>(
                    `/location/latest/${employeeId}`
                );

            setLocation(response.data);

        }
        catch (error) {

            console.error(
                "Failed to fetch latest location:",
                error
            );

            setLocation(null);

        }

    };

    const fetchLocationHistory = async () => {

        if (!employeeId)
            return;

        try {

            const response =
                await api.get<LocationHistory[]>(
                    `/location/history/${employeeId}?count=10`
                );

            setLocationHistory(response.data);

        }
        catch (error) {

            console.error(
                "Failed to fetch location history:",
                error
            );

            setLocationHistory([]);

        }

    };

    const fetchEmployee = async () => {

        try {

            setLoading(true);

            setError("");

            const response =
                await api.get<EmployeeProfile>(
                    `/employee/${employeeId}`
                );

            await fetchLiveStatus();

            await fetchLatestLocation();

            await fetchLocationHistory();

            setEmployee(response.data);

        }
        catch (error) {

            console.error(
                "Failed to fetch employee:",
                error
            );

            setError(
                "Failed to load employee details."
            );

        }
        finally {

            setLoading(false);

        }

    };
        useEffect(() => {

        if (!employeeId)
            return;

        fetchEmployee();

        const interval = setInterval(() => {

            fetchLiveStatus();

            fetchLatestLocation();

            fetchLocationHistory();

        }, 5000);

        return () => clearInterval(interval);

    }, [employeeId]);

    const handleDisableEmployee = async () => {

        if (
            !window.confirm(
                "Are you sure you want to disable this employee?"
            )
        ) {
            return;
        }

        try {

            setDisabling(true);

            await api.put(
                `/employee/${employeeId}/disable`,
                {
                    disabledByEmployeeId:
                        employeeId
                }
            );

            alert(
                "Employee disabled successfully."
            );

            navigate("/employees");

        }
        catch (error) {

            console.error(
                "Failed to disable employee:",
                error
            );

            alert(
                "Failed to disable employee."
            );

        }
        finally {

            setDisabling(false);

        }

    };

    if (loading) {
        return (
            <AdminLayout>
                <h2>Loading employee...</h2>
            </AdminLayout>
        );
    }

    if (error) {
        return (
            <AdminLayout>

                <h2>{error}</h2>

                <button
                    onClick={fetchEmployee}
                >
                    Retry
                </button>

            </AdminLayout>
        );
    }

    if (!employee) {
        return (
            <AdminLayout>

                <h2>Employee not found</h2>

            </AdminLayout>
        );
    }

    return (

        <AdminLayout>

            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                    marginBottom: "20px",
                }}
            >

                <h1
                    style={{
                        margin: 0,
                    }}
                >
                    Employee Details
                </h1>

                <span
                    style={{
                        padding: "7px 16px",
                        borderRadius: "999px",
                        fontWeight: 600,
                        fontSize: "14px",
                        background:
                            liveStatus === "Active"
                                ? "#DCFCE7"
                                : liveStatus === "Idle"
                                    ? "#FEF3C7"
                                    : "#F3F4F6",
                        color:
                            liveStatus === "Active"
                                ? "#15803D"
                                : liveStatus === "Idle"
                                    ? "#B45309"
                                    : "#4B5563",
                    }}
                >
                    {liveStatus}
                </span>

            </div>

            <div
                style={{
                    marginBottom: "20px"
                }}
            >

                <button
                    className="btn-primary"
                    onClick={() =>
                        navigate(
                            `/employees/${employee.employeeId}/edit`
                        )
                    }
                >
                    Edit Employee
                </button>

                {
                    employee.isActive && (

                        <button
                            className="btn-danger"
                            style={{
                                marginLeft: "12px"
                            }}
                            onClick={handleDisableEmployee}
                            disabled={disabling}
                        >

                            {
                                disabling
                                    ? "Disabling..."
                                    : "Disable Employee"
                            }

                        </button>

                    )
                }

            </div>

                        {/* Current Location */}

            <div
                style={{
                    background: "#fff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "10px",
                    padding: "20px",
                    marginBottom: "20px"
                }}
            >

                <h2
                    style={{
                        marginTop: 0,
                        marginBottom: "15px"
                    }}
                >
                    Current Location
                </h2>

                {
                    location ? (

                        <>

                            <p>
                                <strong>Latitude:</strong>{" "}
                                {location.latitude}
                            </p>

                            <p>
                                <strong>Longitude:</strong>{" "}
                                {location.longitude}
                            </p>

                            <p>
                                <strong>Accuracy:</strong>{" "}
                                {location.accuracyMeters ?? "N/A"} meters
                            </p>

                            <p>
                                <strong>Captured At:</strong>{" "}
                                {new Date(
                                    location.capturedAt
                                ).toLocaleString()}
                            </p>

                            <button
                                className="btn-primary"
                                onClick={() =>
                                    window.open(
                                        `https://www.google.com/maps?q=${location.latitude},${location.longitude}`,
                                        "_blank"
                                    )
                                }
                            >
                                View on Google Maps
                            </button>

                        </>

                    ) : (

                        <p>No location available.</p>

                    )
                }

            </div>

            {/* Location History */}

            <div
                style={{
                    background: "#fff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "10px",
                    padding: "20px",
                    marginBottom: "20px"
                }}
            >

                <h2
                    style={{
                        marginTop: 0,
                        marginBottom: "15px"
                    }}
                >
                    Location History
                </h2>

                {
                    locationHistory.length === 0 ? (

                        <p>No location history found.</p>

                    ) : (

                        locationHistory.map((history, index) => (

                            <div
                                key={`${history.sessionId}-${index}`}
                                style={{
                                    borderBottom:
                                        index === locationHistory.length - 1
                                            ? "none"
                                            : "1px solid #e5e7eb",
                                    paddingBottom: "15px",
                                    marginBottom: "15px"
                                }}
                            >

                                <p>
                                    <strong>Captured At:</strong>{" "}
                                    {new Date(
                                        history.capturedAt
                                    ).toLocaleString()}
                                </p>

                                <p>
                                    <strong>Latitude:</strong>{" "}
                                    {history.latitude}
                                </p>

                                <p>
                                    <strong>Longitude:</strong>{" "}
                                    {history.longitude}
                                </p>

                                <p>
                                    <strong>Accuracy:</strong>{" "}
                                    {history.accuracyMeters ?? "N/A"} meters
                                </p>

                                <button
                                    className="btn-primary"
                                    onClick={() =>
                                        window.open(
                                            `https://www.google.com/maps?q=${history.latitude},${history.longitude}`,
                                            "_blank"
                                        )
                                    }
                                >
                                    View on Google Maps
                                </button>

                            </div>

                        ))

                    )
                }

            </div>
                        <table className="employee-table">

                <tbody>

                    <tr>
                        <th>Employee Number</th>
                        <td>{employee.employeeNumber}</td>
                    </tr>

                    <tr>
                        <th>First Name</th>
                        <td>{employee.firstName}</td>
                    </tr>

                    <tr>
                        <th>Last Name</th>
                        <td>{employee.lastName}</td>
                    </tr>

                    <tr>
                        <th>Email</th>
                        <td>{employee.email}</td>
                    </tr>

                    <tr>
                        <th>Role</th>
                        <td>{employee.role}</td>
                    </tr>

                    <tr>
                        <th>Status</th>
                        <td>
                            {employee.isActive
                                ? "Active"
                                : "Inactive"}
                        </td>
                    </tr>

                    <tr>
                        <th>Created At</th>
                        <td>
                            {new Date(
                                employee.createdAt
                            ).toLocaleString()}
                        </td>
                    </tr>

                </tbody>

            </table>

        </AdminLayout>

    );

}

export default EmployeeDetailsPage;