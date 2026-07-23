import { useEffect, useState } from "react";
import AdminLayout from "../../layouts/AdminLayout";
import api from "../../services/api";


interface AuditLog {

    auditLogId: string;

    employeeId: string;

    employeeName: string;

    action: string;

    details: string | null;

    ipAddress: string | null;

    createdAt: string;
}



function AuditLogsPage() {


    const [logs, setLogs] =
        useState<AuditLog[]>([]);



    const [loading, setLoading] =
        useState(true);



    const [error, setError] =
        useState("");







    const fetchAuditLogs = async () => {


        try {


            setError("");



            const response =
                await api.get<AuditLog[]>(
                    "/auditlog"
                );



            setLogs(
                response.data
            );



        }
        catch(error) {


            console.error(
                "Failed to fetch audit logs:",
                error
            );


            setError(
                "Failed to load audit logs."
            );


        }
        finally {


            setLoading(false);


        }


    };









    useEffect(() => {


        fetchAuditLogs();



    }, []);









    if(loading)
    {
        return (

            <AdminLayout>

                <h2>
                    Loading audit logs...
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
                    onClick={fetchAuditLogs}
                >

                    Retry

                </button>


            </AdminLayout>

        );
    }









    if(logs.length === 0)
    {
        return (

            <AdminLayout>


                <h1>
                    Audit Logs
                </h1>



                <h2>
                    No audit logs found
                </h2>


            </AdminLayout>

        );
    }









    return (

        <AdminLayout>


            <h1>
                Audit Logs
            </h1>







            <table border={1}>


                <thead>


                    <tr>


                        <th>
                            Employee
                        </th>


                        <th>
                            Action
                        </th>


                        <th>
                            Details
                        </th>


                        <th>
                            IP Address
                        </th>


                        <th>
                            Created At
                        </th>


                    </tr>


                </thead>








                <tbody>


                    {
                        logs.map(log => (


                            <tr

                                key={
                                    log.auditLogId
                                }

                            >


                                <td>
                                    {log.employeeName}
                                </td>




                                <td>
                                    {log.action}
                                </td>




                                <td>
                                    {
                                        log.details ??
                                        "N/A"
                                    }
                                </td>




                                <td>
                                    {
                                        log.ipAddress ??
                                        "N/A"
                                    }
                                </td>




                                <td>

                                    {
                                        new Date(
                                            log.createdAt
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



export default AuditLogsPage;