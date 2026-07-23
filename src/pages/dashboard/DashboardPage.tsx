import { useEffect, useState } from "react";
import AdminLayout from "../../layouts/AdminLayout";
import api from "../../services/api";
import "./DashboardPage.css";
import MetricCard from "../../components/ui/MetricCard";
import SectionCard from "./SectionCard";
import ActivityItem from "./ActivityItem";
import {
  Users,
  Clock3,
  Wifi,
  Laptop,
} from "lucide-react";

interface LiveMonitoring {

    employeeId: string;

    employeeNumber: string;

    fullName: string;

    deviceId: string;

    deviceIdentifier: string;

    hostname: string;

    status: string;

    lastActivity: string;
}



interface Alert {

    auditLogId: string;

    employeeName: string;

    alertType: string;

    message: string;

    createdAt: string;
}




interface AuditLog {

    auditLogId: string;

    employeeName: string;

    action: string;

    details: string | null;

    createdAt: string;
}
interface DashboardStats {

    activeEmployees: number;

    idleEmployees: number;

    offlineEmployees: number;

    registeredDevices: number;
}





function DashboardPage() {


    const [employees, setEmployees] =
        useState<LiveMonitoring[]>([]);



    const [alerts, setAlerts] =
        useState<Alert[]>([]);



    const [activities, setActivities] =
        useState<AuditLog[]>([]);
    const [stats, setStats] =
    useState<DashboardStats>({
        activeEmployees: 0,
        idleEmployees: 0,
        offlineEmployees: 0,
        registeredDevices: 0,
    });



    const [loading, setLoading] =
        useState(true);



    const [error, setError] =
        useState("");








    const fetchDashboardData = async () => {


        try {


            setError("");



            const employeesResponse =
                await api.get<LiveMonitoring[]>(
                    "/monitoring/live"
                );
            const statsResponse =
    await api.get<DashboardStats>(
        "/dashboard/stats"
    );



            const alertsResponse =
                await api.get<Alert[]>(
                    "/alert"
                );



            const auditResponse =
                await api.get<AuditLog[]>(
                    "/auditlog"
                );





            setEmployees(
                employeesResponse.data
            );
            setStats(
    statsResponse.data
);



            setAlerts(
                alertsResponse.data.slice(0, 5)
            );



            setActivities(
                auditResponse.data.slice(0, 5)
            );



        }
        catch(error) {


            console.error(
                "Failed to load dashboard data:",
                error
            );


            setError(
                "Failed to load dashboard data."
            );


        }
        finally {


            setLoading(false);


        }


    };









    useEffect(() => {


        fetchDashboardData();




        const interval =
            setInterval(() => {


                fetchDashboardData();



            }, 5000);





        return () => {


            clearInterval(interval);


        };



    }, []);









    const activeEmployees =
    stats.activeEmployees;

const idleEmployees =
    stats.idleEmployees;

const offlineEmployees =
    stats.offlineEmployees;

const totalDevices =
    stats.registeredDevices;







    if(loading)
    {
        return (

            <AdminLayout>

                <h2>
                    Loading dashboard...
                </h2>

            </AdminLayout>

        );
    }









    if(error)
    {
        return (

            <AdminLayout>


                <h2>
                    {error}
                </h2>



                <button
                    onClick={fetchDashboardData}
                >

                    Retry

                </button>



            </AdminLayout>

        );
    }









    return (

        <AdminLayout>

<div className="dashboard-header">

  <div>

    <h1 className="dashboard-title">
      Employee Monitoring Dashboard
    </h1>

    <p className="dashboard-subtitle">
      Real-time workforce intelligence and employee activity monitoring.
    </p>

  </div>

  <div className="dashboard-status">

    <span className="status-dot"></span>

    <span>System Online</span>

  </div>

</div>









           <div className="stats-grid">

  <MetricCard
    title="Online Employees"
    value={activeEmployees}
    subtitle="Currently Active"
    icon={<Users size={24} />}
  />

  <MetricCard
    title="Idle Employees"
    value={idleEmployees}
    subtitle="Awaiting Activity"
    icon={<Clock3 size={24} />}
  />

  <MetricCard
    title="Offline Employees"
    value={offlineEmployees}
    subtitle="Disconnected"
    icon={<Wifi size={24} />}
  />

  <MetricCard
    title="Registered Devices"
    value={totalDevices}
    subtitle="Managed Devices"
    icon={<Laptop size={24} />}
  />

</div>





            <br />









            <div className="dashboard-grid">

  <SectionCard title="Recent Alerts">
    {
      alerts.length === 0 ? (

        <p>No alerts available.</p>

      ) : (

        alerts.map((alert) => (

          <ActivityItem
            key={alert.auditLogId}
            title={alert.alertType}
            subtitle={`${alert.employeeName} • ${alert.message}`}
            time={
              new Date(alert.createdAt).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })
            }
            color="orange"
          />

        ))

      )
    }
  </SectionCard>

  <SectionCard title="Recent Activity">
    {
      activities.length === 0 ? (

        <p>No recent activity.</p>

      ) : (

        activities.map((activity) => (

          <ActivityItem
            key={activity.auditLogId}
            title={activity.action}
            subtitle={
              activity.details
                ? `${activity.employeeName} • ${activity.details}`
                : activity.employeeName
            }
            time={
              new Date(activity.createdAt).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })
            }
            color="blue"
          />

        ))

      )
    }
  </SectionCard>

</div>

        </AdminLayout>

    );

}

export default DashboardPage;