import { useEffect, useState } from "react";
import AdminLayout from "../../layouts/AdminLayout";
import api from "../../services/api";


interface Configuration {

    configurationId: string;

    key: string;

    value: string;

    description: string;

    updatedAt: string;
}





function SettingsPage() {


    const [configurations, setConfigurations] =
        useState<Configuration[]>([]);



    const [loading, setLoading] =
        useState(true);



    const [error, setError] =
        useState("");



    const [saving, setSaving] =
        useState(false);





    const [idleTimeout, setIdleTimeout] =
        useState("");



    const [heartbeatInterval, setHeartbeatInterval] =
        useState("");



    const [idleTimeoutId, setIdleTimeoutId] =
        useState("");



    const [heartbeatIntervalId, setHeartbeatIntervalId] =
        useState("");









    const fetchConfigurations = async () => {


        try {


            setError("");



            const response =
                await api.get<Configuration[]>(
                    "/configuration"
                );



            setConfigurations(
                response.data
            );



            response.data.forEach(configuration => {


                if(configuration.key === "IdleTimeout")
                {

                    setIdleTimeout(
                        configuration.value
                    );


                    setIdleTimeoutId(
                        configuration.configurationId
                    );

                }





                if(configuration.key === "HeartbeatInterval")
                {

                    setHeartbeatInterval(
                        configuration.value
                    );


                    setHeartbeatIntervalId(
                        configuration.configurationId
                    );

                }



            });



        }
        catch(error) {


            console.error(
                "Failed to fetch configurations:",
                error
            );


            setError(
                "Failed to load settings."
            );


        }
        finally {


            setLoading(false);


        }


    };









    useEffect(() => {


        fetchConfigurations();



    }, []);









    const handleSave = async () => {


        try {


            setSaving(true);



            const employeeId =
                localStorage.getItem(
                    "employeeId"
                );



            await api.put(
                "/configuration",
                {
                    configurationId:
                        idleTimeoutId,

                    value:
                        idleTimeout,

                    updatedByEmployeeId:
                        employeeId
                }
            );





            await api.put(
                "/configuration",
                {
                    configurationId:
                        heartbeatIntervalId,

                    value:
                        heartbeatInterval,

                    updatedByEmployeeId:
                        employeeId
                }
            );





            alert(
                "Settings updated successfully!"
            );



        }
        catch(error) {


            console.error(
                "Failed to update settings:",
                error
            );


            alert(
                "Failed to update settings."
            );


        }
        finally {


            setSaving(false);


        }


    };









    if(loading)
    {
        return (

            <AdminLayout>

                <h2>
                    Loading settings...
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
                    onClick={fetchConfigurations}
                >

                    Retry

                </button>


            </AdminLayout>

        );
    }









    if(configurations.length === 0)
    {
        return (

            <AdminLayout>

                <h2>
                    No configuration settings found
                </h2>

            </AdminLayout>

        );
    }









    return (

        <AdminLayout>


            <h1>
                Settings
            </h1>









            <div>


                <div>

                    <label>
                        Idle Timeout
                    </label>


                    <br />


                    <select

                        value={idleTimeout}

                        onChange={
                            (e) =>
                                setIdleTimeout(
                                    e.target.value
                                )
                        }

                    >

                        <option value="60">
                            1 Minute
                        </option>


                        <option value="120">
                            2 Minutes
                        </option>


                        <option value="300">
                            5 Minutes
                        </option>


                        <option value="600">
                            10 Minutes
                        </option>


                    </select>


                </div>







                <br />







                <div>


                    <label>
                        Heartbeat Interval
                    </label>


                    <br />



                    <select

                        value={heartbeatInterval}

                        onChange={
                            (e) =>
                                setHeartbeatInterval(
                                    e.target.value
                                )
                        }

                    >


                        <option value="30">
                            30 Seconds
                        </option>


                        <option value="60">
                            60 Seconds
                        </option>


                        <option value="120">
                            120 Seconds
                        </option>


                        <option value="300">
                            300 Seconds
                        </option>


                    </select>



                </div>







                <br />







                <button

                    onClick={handleSave}

                    disabled={saving}

                >

                    {
                        saving
                        ? "Saving..."
                        : "Save Changes"
                    }

                </button>



            </div>





        </AdminLayout>

    );

}



export default SettingsPage;