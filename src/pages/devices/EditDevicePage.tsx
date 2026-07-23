import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AdminLayout from "../../layouts/AdminLayout";
import api from "../../services/api";
import type { Device } from "../../types/device";


function EditDevicePage() {


  const { deviceId } = useParams();

  const navigate = useNavigate();





  const [device, setDevice] =
    useState<Device | null>(null);



  const [loading, setLoading] =
    useState(true);



  const [error, setError] =
    useState("");





  const [hostname, setHostname] =
    useState("");



  const [operatingSystem, setOperatingSystem] =
    useState("");



  const [applicationVersion, setApplicationVersion] =
    useState("");









  const fetchDevice = async () => {


    try {


      setLoading(true);

      setError("");



      const response =
        await api.get<Device>(
          `/device/${deviceId}`
        );



      setDevice(
        response.data
      );



      setHostname(
        response.data.hostname
      );



      setOperatingSystem(
        response.data.operatingSystem
      );



      setApplicationVersion(
        response.data.applicationVersion
      );



    }
    catch(error) {


      console.error(
        "Failed to fetch device:",
        error
      );


      setError(
        "Failed to load device details."
      );


    }
    finally {


      setLoading(false);


    }


  };









  useEffect(() => {


    if(deviceId)
    {
      fetchDevice();
    }


  }, [deviceId]);









  const handleSubmit = async (
    e: React.FormEvent
  ) => {


    e.preventDefault();



    try {


      const employeeId =
        localStorage.getItem("employeeId");



      await api.put(
        `/device/${deviceId}`,
        {

          hostname,

          operatingSystem,

          applicationVersion,


          updatedByEmployeeId:
            employeeId

        }
      );



      alert(
        "Device updated successfully."
      );



      navigate("/devices");



    }
    catch(error) {


      console.error(
        "Failed to update device:",
        error
      );


      alert(
        "Failed to update device."
      );


    }


  };









  if(loading)
  {
    return (

      <AdminLayout>

        <h2>
          Loading device...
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
          onClick={fetchDevice}
        >

          Retry

        </button>


      </AdminLayout>

    );
  }









  if(!device)
  {
    return (

      <AdminLayout>


        <h2>
          Device not found
        </h2>


      </AdminLayout>

    );
  }









  return (

    <AdminLayout>


      <h1>
        Edit Device
      </h1>







      <form
        onSubmit={handleSubmit}
      >


        <div>

          <label>
            Hostname
          </label>

          <br />


          <input

            value={hostname}

            onChange={
              (e) =>
                setHostname(
                  e.target.value
                )
            }

          />

        </div>







        <br />







        <div>

          <label>
            Operating System
          </label>

          <br />


          <input

            value={operatingSystem}

            onChange={
              (e) =>
                setOperatingSystem(
                  e.target.value
                )
            }

          />

        </div>







        <br />







        <div>

          <label>
            Application Version
          </label>

          <br />


          <input

            value={applicationVersion}

            onChange={
              (e) =>
                setApplicationVersion(
                  e.target.value
                )
            }

          />

        </div>







        <br />







        <button
          type="submit"
        >

          Save Changes

        </button>



      </form>


    </AdminLayout>

  );

}



export default EditDevicePage;