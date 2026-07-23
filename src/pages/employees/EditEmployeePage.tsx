import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AdminLayout from "../../layouts/AdminLayout";
import api from "../../services/api";
import type { EmployeeProfile } from "../../types/employeeProfile";
import type { LiveMonitoring } from "../../types/liveMonitoring";
import "./EditEmployeePage.css";


function EditEmployeePage() {


  const { employeeId } = useParams();

  const navigate = useNavigate();




  const [employee, setEmployee] =
    useState<EmployeeProfile | null>(null);
    const [liveStatus, setLiveStatus] =
  useState("Offline");



  const [loading, setLoading] =
    useState(true);



  const [error, setError] =
    useState("");





  const [firstName, setFirstName] =
    useState("");



  const [lastName, setLastName] =
    useState("");



  const [email, setEmail] =
    useState("");









  const fetchEmployee = async () => {


    try {


      setLoading(true);

      setError("");



      const response =
        await api.get<EmployeeProfile>(
          `/employee/${employeeId}`
        );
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



      setEmployee(
        response.data
      );



      setFirstName(
        response.data.firstName
      );



      setLastName(
        response.data.lastName
      );



      setEmail(
        response.data.email
      );



    }
    catch(error) {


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


    if(employeeId)
    {
      fetchEmployee();
    }


  }, [employeeId]);









  const handleSubmit = async (
    e: React.FormEvent
  ) => {


    e.preventDefault();



    try {


      await api.put(
        `/employee/${employeeId}`,
        {
          firstName,

          lastName,

          email,

          updatedByEmployeeId:
            employeeId
        }
      );



      alert(
        "Employee updated successfully."
      );



      navigate(
        `/employees/${employeeId}`
      );



    }
    catch(error) {


      console.error(
        "Failed to update employee:",
        error
      );


      alert(
        "Failed to update employee."
      );


    }


  };









  if(loading)
  {
    return (

      <AdminLayout>

        <h2>
          Loading employee...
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
          onClick={fetchEmployee}
        >

          Retry

        </button>


      </AdminLayout>

    );
  }









  if(!employee)
  {
    return (

      <AdminLayout>


        <h2>
          Employee not found
        </h2>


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
    marginBottom: "24px",
  }}
>
<div className="employee-header">

  <h1>
    Edit Employee
  </h1>

  <span
    className={`live-status ${liveStatus.toLowerCase()}`}
  >
    {liveStatus}
  </span>

</div>

  <span
    style={{
      padding: "6px 14px",
      borderRadius: "999px",
      fontSize: "13px",
      fontWeight: 600,
      background: employee.isActive
        ? "#DCFCE7"
        : "#FEE2E2",
      color: employee.isActive
        ? "#15803D"
        : "#B91C1C",
    }}
  >
    {employee.isActive ? "Active" : "Inactive"}
  </span>
</div>







      <form
        onSubmit={handleSubmit}
      >


        <div>

          <label>
            First Name
          </label>

          <br />


          <input

            value={firstName}

            onChange={
              (e) =>
                setFirstName(
                  e.target.value
                )
            }

          />

        </div>







        <br />







        <div>

          <label>
            Last Name
          </label>

          <br />


          <input

            value={lastName}

            onChange={
              (e) =>
                setLastName(
                  e.target.value
                )
            }

          />

        </div>







        <br />







        <div>

          <label>
            Email
          </label>

          <br />


          <input

            type="email"

            value={email}

            onChange={
              (e) =>
                setEmail(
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



export default EditEmployeePage;