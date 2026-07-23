import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    Activity,
    ArrowLeft,
    Calendar,
    Clock3,
    Coffee,
    MonitorSmartphone,
    UserCircle2
} from "lucide-react";

import {
    getEmployeeReport
} from "../../services/reportService";

import type {
    EmployeeReport
} from "../../services/reportService";

import "./EmployeeReportPage.css";

export default function EmployeeReportPage() {

    const navigate = useNavigate();

    const { employeeId } = useParams();

    const [report, setReport] =
        useState<EmployeeReport | null>(null);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");

    const [selectedDate, setSelectedDate] =
        useState(
            new Date()
                .toISOString()
                .split("T")[0]
        );

    useEffect(() => {

        if (!employeeId)
            return;

        const loadReport = async () => {

            try {

                setLoading(true);

                setError("");

                const response =
                    await getEmployeeReport(
                        employeeId,
                        selectedDate
                    );

                setReport(response);

            }

            catch (err) {

                console.error(err);

                setError(
                    "Failed to load employee report."
                );

            }

            finally {

                setLoading(false);

            }

        };

        loadReport();

    }, [employeeId, selectedDate]);

    const formattedDate =
        useMemo(() => {

            if (!report)
                return "";

            return new Date(
                report.reportDate
            ).toLocaleDateString(
                "en-IN",
                {
                    day: "2-digit",
                    month: "long",
                    year: "numeric"
                }
            );

        }, [report]);

    const employeeInitials =
        useMemo(() => {

            if (!report)
                return "";

            return report.employeeName
                .split(" ")
                .map(name => name[0])
                .join("")
                .substring(0, 2)
                .toUpperCase();

        }, [report]);

    if (loading) {

        return (

            <div className="loading-screen">

                <div className="loading-card">

                    <h2>
                        Loading Employee Report...
                    </h2>

                </div>

            </div>

        );

    }

    if (error) {

        return (

            <div className="loading-screen">

                <div className="loading-card">

                    <h2 className="error-text">
                        {error}
                    </h2>

                </div>

            </div>

        );

    }

    if (!report) {

        return (

            <div className="loading-screen">

                <div className="loading-card">

                    <h2>
                        No Report Found
                    </h2>

                </div>

            </div>

        );

    }

    return (

        <div className="page">

            <div className="container">
                              {/* =========================
                    PAGE HEADER
                ========================== */}

                <div className="page-header">

                    <div>

                        <button
                            className="back-button"
                            onClick={() => navigate("/reports")}
                        >

                            <ArrowLeft size={18} />

                            <span>
                                Back to Reports
                            </span>

                        </button>

                        <h1 className="page-title">

                            Employee Activity Report

                        </h1>

                        <p className="page-subtitle">

                            Daily monitoring summary and employee activity timeline.

                        </p>

                    </div>

                    <div className="date-card">

                        <label>

                            Report Date

                        </label>

                        <input
                            type="date"
                            value={selectedDate}
                            onChange={(e) =>
                                setSelectedDate(
                                    e.target.value
                                )
                            }
                        />

                    </div>

                </div>


                {/* =========================
                    EMPLOYEE CARD
                ========================== */}

                <div className="employee-card">

                    <div className="employee-wrapper">

                        <div className="avatar">

                            {employeeInitials}

                        </div>

                        <div style={{ flex: 1 }}>

                            <h2 className="employee-name">

                                {report.employeeName}

                            </h2>

                            <p className="employee-label">

                                Employee ID

                            </p>

                            <h3 className="employee-number">

                                {report.employeeNumber}

                            </h3>

                        </div>

                        <UserCircle2
                            size={90}
                            color="#CBD5E1"
                        />

                    </div>

                </div>


                {/* =========================
                    KPI CARDS
                ========================== */}

                <div className="kpi-grid">

                    <div className="kpi-card sessions">

                        <MonitorSmartphone
                            size={34}
                        />

                        <p className="kpi-title">

                            Total Sessions

                        </p>

                        <h2 className="kpi-value">

                            {report.totalSessions}

                        </h2>

                    </div>

                    <div className="kpi-card active">

                        <Activity
                            size={34}
                        />

                        <p className="kpi-title">

                            Active Time

                        </p>

                        <h2 className="kpi-value">

                            {report.totalActiveTime}

                        </h2>

                    </div>

                    <div className="kpi-card idle">

                        <Coffee
                            size={34}
                        />

                        <p className="kpi-title">

                            Idle Time

                        </p>

                        <h2 className="kpi-value">

                            {report.totalIdleTime}

                        </h2>

                    </div>

                    <div className="kpi-card active-events">

                        <Activity
                            size={34}
                        />

                        <p className="kpi-title">

                            Active Events

                        </p>

                        <h2 className="kpi-value">

                            {report.totalActiveEvents}

                        </h2>

                    </div>

                    <div className="kpi-card idle-events">

                        <Clock3
                            size={34}
                        />

                        <p className="kpi-title">

                            Idle Events

                        </p>

                        <h2 className="kpi-value">

                            {report.totalIdleEvents}

                        </h2>

                    </div>

                </div>
            </div>
                            {/* =========================
                    REPORT INFORMATION
                ========================== */}

                <div className="report-grid">

                    <div className="report-card">

                        <Calendar
                            size={28}
                        />

                        <p className="report-title">

                            Report Date

                        </p>

                        <h3 className="report-value">

                            {formattedDate}

                        </h3>

                    </div>

                    <div className="report-card">

                        <Clock3
                            size={28}
                        />

                        <p className="report-title">

                            Generated At

                        </p>

                        <h3 className="report-value">

                            {new Date().toLocaleTimeString(
                                "en-IN",
                                {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                    hour12: true
                                }
                            )}

                        </h3>

                    </div>

                    <div className="report-card">

                        <Activity
                            size={28}
                        />

                        <p className="report-title">

                            Report Type

                        </p>

                        <h3 className="report-value">

                            Daily Activity

                        </h3>

                    </div>

                </div>



                {/* =========================
                    ACTIVITY TIMELINE
                ========================== */}

                <div className="timeline-card">

                    <div className="timeline-header">

                        <h2 className="timeline-title">

                            Activity Timeline

                        </h2>

                        <p className="timeline-subtitle">

                            Chronological record of employee activities.

                        </p>

                    </div>

                    <div style={{ overflowX: "auto" }}>

                        <table>

                            <thead>

                                <tr>

                                    <th>

                                        Time

                                    </th>

                                    <th>

                                        Event

                                    </th>

                                    

                                </tr>

                            </thead>

                            <tbody>

                                {report.timeline.length === 0 ? (

                                    <tr>

          <td
    colSpan={2}
    className="empty-state"
>
    No activity found for this date.
</td>

                                    </tr>

                                ) : (

                                    [...report.timeline]
                                        .reverse()
                                        .map((event, index) => (

                                            <tr
                                                key={index}
                                            >

                                                <td>

                                                    {new Date(
                                                        event.eventTime
                                                    ).toLocaleTimeString(
                                                        "en-IN",
                                                        {
                                                            hour: "2-digit",
                                                            minute: "2-digit",
                                                            second: "2-digit",
                                                            hour12: true
                                                        }
                                                    )}

                                                </td>

                                                <td>
                                                                                                      <span
                                                        className={`badge ${
                                                            event.eventType === "Active"
                                                                ? "badge-active"
                                                                : event.eventType === "Idle"
                                                                ? "badge-idle"
                                                                : event.eventType === "EmployeeLogin"
                                                                ? "badge-login"
                                                                : event.eventType === "EmployeeLogout"
                                                                ? "badge-logout"
                                                                : ""
                                                        }`}
                                                    >
                                                        {event.eventType}
                                                    </span>

                                                </td>

                      

                                            </tr>

                                        ))

                                )}

                            </tbody>

                        </table>

                    </div>

                </div>


            </div>
    );
}
