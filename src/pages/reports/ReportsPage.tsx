import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminLayout from "../../layouts/AdminLayout";
import api from "../../services/api";
import "./ReportsPage.css";

import MetricCard from "../../components/ui/MetricCard";

import {
  FileText,
  Users,
  Clock3,
  Activity,
} from "lucide-react";

interface EmployeeActivityReport {
  employeeId: string;
  employeeNumber: string;
  employeeName: string;
}
function ReportsPage() {
  const [reports, setReports] =
    useState<EmployeeActivityReport[]>([]);

  const [loading, setLoading] =
    useState(true);
    const navigate = useNavigate();

  const [error, setError] =
    useState("");

  const fetchReports = async () => {
    try {
      setError("");

      const response =
        await api.get<EmployeeActivityReport[]>(
          "/reports/employee-activity"
        );

      setReports(response.data);
    }
    catch (error) {
      console.error(
        "Failed to fetch reports:",
        error
      );

      setError(
        "Failed to load reports."
      );
    }
    finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  if (loading) {
    return (
      <AdminLayout>

        <h2>
          Loading reports...
        </h2>

      </AdminLayout>
    );
  }

  if (error) {
    return (
      <AdminLayout>

        <h2>
          {error}
        </h2>

        <button
          onClick={fetchReports}
        >
          Retry
        </button>

      </AdminLayout>
    );
  }


  return (
    <AdminLayout>

      <div className="page-header">

        <div>

          <h1 className="page-title">
            Employee Reports
          </h1>

          <p className="page-subtitle">
            Review employee activity,
            active time and idle time.
          </p>

        </div>

      </div>

      <div className="stats-grid">

        <MetricCard
          title="Employees"
          value={reports.length}
          subtitle="Included in report"
          icon={<Users size={24} />}
        />

       <MetricCard
  title="Reports"
  value={reports.length}
  subtitle="Employees Available"
  icon={<Activity size={24} />}
/>

        <MetricCard
          title="Reports"
          value={reports.length}
          subtitle="Generated records"
          icon={<FileText size={24} />}
        />

        <MetricCard
          title="Status"
          value="Ready"
          subtitle="Latest report"
          icon={<Clock3 size={24} />}
        />

      </div>

      <div className="table-card">

        <table className="reports-table">

          <thead>

            <tr>

  <th>
    Employee No.
  </th>

  <th>
    Employee Name
  </th>

  <th>
    Report
  </th>

</tr>
          </thead>

          <tbody>

            {
              reports.length === 0 ? (

                <tr>

                  <td
                    colSpan={5}
                    style={{
                      textAlign: "center",
                    }}
                  >
                    No reports found
                  </td>

                </tr>

              ) : (

                reports.map((report) => (    <tr key={report.employeeId}>

  <td>
    {report.employeeNumber}
  </td>

  <td>
    {report.employeeName}
  </td>

  <td>
    <button
      onClick={() =>
        navigate(`/reports/${report.employeeId}`)
      }
    >
      View Report
    </button>
  </td>

</tr>       

                ))

              )
            }

          </tbody>

        </table>

      </div>

    </AdminLayout>
  );
}

export default ReportsPage;