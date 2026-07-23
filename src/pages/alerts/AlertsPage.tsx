import { useEffect, useState } from "react";
import AdminLayout from "../../layouts/AdminLayout";
import api from "../../services/api";


interface Alert {

    auditLogId: string;

    employeeName: string;

    alertType: string;

    message: string;

    createdAt: string;
}



function AlertsPage() {


    const [alerts, setAlerts] =
        useState<Alert[]>([]);



    const [loading, setLoading] =
        useState(true);



    const [error, setError] =
        useState("");







    const fetchAlerts = async () => {


        try {


            setError("");



            const response =
                await api.get<Alert[]>(
                    "/alert"
                );



            setAlerts(
                response.data
            );



        }
        catch(error) {


            console.error(
                "Failed to fetch alerts:",
                error
            );


            setError(
                "Failed to load alerts."
            );


        }
        finally {


            setLoading(false);


        }


    };









    useEffect(() => {


        fetchAlerts();



    }, []);









    if(loading)
    {
        return (

            <AdminLayout>

                <h2>
                    Loading alerts...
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
                    onClick={fetchAlerts}
                >

                    Retry

                </button>


            </AdminLayout>

        );
    }









    if(alerts.length === 0)
    {
        return (

            <AdminLayout>


                <h1>
                    Alerts
                </h1>



                <h2>
                    No alerts found
                </h2>


            </AdminLayout>

        );
    }









    return (

        <AdminLayout>


            <h1>
                Alerts
            </h1>







            <table border={1}>


                <thead>

                    <tr>

                        <th>
                            Employee
                        </th>


                        <th>
                            Type
                        </th>


                        <th>
                            Message
                        </th>


                        <th>
                            Created At
                        </th>


                    </tr>

                </thead>








                <tbody>


                    {
                        alerts.map(alert => (


                            <tr

                                key={
                                    alert.auditLogId
                                }

                            >


                                <td>
                                    {alert.employeeName}
                                </td>


                                <td>
                                    {alert.alertType}
                                </td>


                                <td>
                                    {alert.message}
                                </td>


                                <td>

                                    {
                                        new Date(
                                            alert.createdAt
                                        ).toLocaleString()
                                    }

                                </td>


                            </tr>


                        ))
                    }


                </tbody>


            </table>


        </AdminLayout>

    );

}



export default AlertsPage;