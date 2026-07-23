import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminLayout from "../../layouts/AdminLayout";
import api from "../../services/api";
import type { Device } from "../../types/device";
import "./DevicesPage.css";


function DevicesPage() {


  const navigate = useNavigate();



  const [devices, setDevices] =
    useState<Device[]>([]);



  const [loading, setLoading] =
    useState(true);



  const [error, setError] =
    useState("");



  const [disablingDeviceId, setDisablingDeviceId] =
    useState<string | null>(null);









  const fetchDevices = async () => {


    try {


      setLoading(true);

      setError("");



      const response =
        await api.get<Device[]>(
          "/device"
        );



      setDevices(
        response.data
      );



    }
    catch(error) {


      console.error(
        "Failed to fetch devices:",
        error
      );


      setError(
        "Failed to load devices."
      );


    }
    finally {


      setLoading(false);


    }


  };









  useEffect(() => {


    fetchDevices();


  }, []);









  const disableDevice = async (
    deviceId: string
  ) => {


    try {


      setDisablingDeviceId(
        deviceId
      );



      await api.put(
        `/device/${deviceId}/disable`
      );



      setDevices(
        (previousDevices) =>

          previousDevices.map(
            (device) =>

              device.deviceId === deviceId

              ?

              {
                ...device,
                isActive: false
              }

              :

              device

          )

      );



    }
    catch(error)
    {


      console.error(
        "Failed to disable device:",
        error
      );


    }
    finally {


      setDisablingDeviceId(
        null
      );


    }


  };









  if(loading)
  {
    return (

      <AdminLayout>

        <h2>
          Loading devices...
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
          onClick={fetchDevices}
        >

          Retry

        </button>


      </AdminLayout>

    );
  }









  return (

    <AdminLayout>


      <h1 className="page-title">

        Devices

      </h1>









      <table className="device-table">


        <thead>


          <tr>

            <th>
              Device Identifier
            </th>


            <th>
              Hostname
            </th>


            <th>
  Employee No.
</th>

<th>
  Employee Name
</th>


            <th>
              Operating System
            </th>


            <th>
              Application Version
            </th>


            <th>
              Last Seen
            </th>


            <th>
              Status
            </th>


            <th>
              Actions
            </th>


          </tr>


        </thead>









        <tbody>


          {
            devices.length === 0 ?


            (

              <tr>

                <td
                  colSpan={8}
                  style={{
                    textAlign: "center"
                  }}
                >

                  No devices found

                </td>


              </tr>


            )


            :


            (

              devices.map((device) => (


                <tr
                  key={device.deviceId}
                >


                  <td>
                    {device.deviceIdentifier}
                  </td>



                  <td>
                    {device.hostname}
                  </td>



                 <td>
  {device.employeeNumber}
</td>

<td>
  {device.employeeName}
</td>


                  <td>
                    {device.operatingSystem}
                  </td>



                  <td>
                    {device.applicationVersion}
                  </td>



                  <td>

                    {
                      device.lastSeenAt

                      ?

                      new Date(
                        device.lastSeenAt
                      ).toLocaleString()

                      :

                      "Never"
                    }

                  </td>



                  <td>

                    {
                      device.isActive
                      ? "Active"
                      : "Inactive"
                    }

                  </td>





                  <td>


               







                    {
                      device.isActive && (


                        <button

                          onClick={() =>
                            disableDevice(
                              device.deviceId
                            )
                          }

                          disabled={
                            disablingDeviceId ===
                            device.deviceId
                          }

                        >

                          {
                            disablingDeviceId ===
                            device.deviceId

                            ?

                            "Disabling..."

                            :

                            "Disable"
                          }

                        </button>


                      )
                    }



                  </td>


                </tr>


              ))

            )

          }


        </tbody>


      </table>


    </AdminLayout>

  );

}


export default DevicesPage;