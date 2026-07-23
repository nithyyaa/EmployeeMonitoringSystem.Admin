import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminLayout from "../../layouts/AdminLayout";
import api from "../../services/api";
import type { Employee } from "../../types/employee";
import type { PagedEmployeeResponse } from "../../types/pagedEmployeeResponse";
import "./EmployeesPage.css";


function EmployeesPage() {


  const navigate = useNavigate();



  const [employees, setEmployees] =
    useState<Employee[]>([]);



  const [searchTerm, setSearchTerm] =
    useState("");



  const [statusFilter, setStatusFilter] =
    useState("All");



  const [pageNumber, setPageNumber] =
    useState(1);



  const [pageSize] =
    useState(2);



  const [totalPages, setTotalPages] =
    useState(1);



  const [loading, setLoading] =
    useState(true);



  const [error, setError] =
    useState("");






  const fetchEmployees = async () => {


    try {


      setLoading(true);

      setError("");



      const isActive =
  statusFilter === "All"
    ? ""
    : statusFilter === "Active"
      ? "true"
      : "false";

const response =
  await api.get<PagedEmployeeResponse>(
    `/employee?pageNumber=${pageNumber}&pageSize=${pageSize}&search=${encodeURIComponent(searchTerm)}&isActive=${isActive}`
  );



      setEmployees(
        response.data.employees
      );


      setTotalPages(
        response.data.totalPages
      );



    }
    catch(error) {


      console.error(
        "Failed to fetch employees:",
        error
      );


      setError(
        "Failed to load employees."
      );


    }
    finally {


      setLoading(false);


    }


  };







 useEffect(() => {

    setPageNumber(1);

}, [searchTerm, statusFilter]);

useEffect(() => {

    fetchEmployees();

}, [pageNumber, pageSize, searchTerm, statusFilter]);








  








  if(loading)
  {
    return (

      <AdminLayout>

        <h2>
          Loading employees...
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
          onClick={fetchEmployees}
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
      Employee Directory
    </h1>

    <p className="page-subtitle">
      View and manage all registered employees.
    </p>

  </div>

  <button
    className="add-employee-btn"
    onClick={() => navigate("/employees/add")}
  >
    + Add Employee
  </button>

</div>





      <div className="toolbar">

<input
  type="text"
  placeholder="Search employees..."
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
  className="toolbar-input"
/>





        <div className="filter-group">

  <button
    className={
      statusFilter === "All"
        ? "filter-btn active"
        : "filter-btn"
    }
    onClick={() => setStatusFilter("All")}
  >
    All
  </button>

  <button
    className={
      statusFilter === "Active"
        ? "filter-btn active"
        : "filter-btn"
    }
    onClick={() => setStatusFilter("Active")}
  >
    Active
  </button>

  <button
    className={
      statusFilter === "Inactive"
        ? "filter-btn active"
        : "filter-btn"
    }
    onClick={() => setStatusFilter("Inactive")}
  >
    Inactive
  </button>

</div>


      </div>









      <div className="table-card">

<table className="employee-table">


        <thead>

          <tr>

            <th>
              Employee Number
            </th>


            <th>
              Full Name
            </th>


            


            <th>
              Role
            </th>


            <th>
              Status
            </th>


          </tr>

        </thead>







        <tbody>


          {
            employees.length === 0 ? (


              <tr>

                <td
                  colSpan={5}
                  style={{
                    textAlign: "center"
                  }}
                >

                  No employees found

                </td>


              </tr>


            ) : (



              employees.map((employee) => (


                <tr

                  key={employee.employeeId}

                  onClick={() =>
                    navigate(
                      `/employees/${employee.employeeId}`
                    )
                  }

                  style={{
                    cursor: "pointer"
                  }}

                >


                  <td>
                    {employee.employeeNumber}
                  </td>


                  <td>

  <div className="employee-info">

    <div className="employee-avatar">

      {employee.fullName.charAt(0)}

    </div>

    <div>

      <div className="employee-name">
        {employee.fullName}
      </div>

      <div className="employee-email">
        {employee.email}
      </div>

    </div>

  </div>

</td>


                  


                  <td>
                    {employee.role}
                  </td>


                  <td>
  <span
    className={
      employee.isActive
        ? "status-badge active"
        : "status-badge inactive"
    }
  >
    {employee.isActive ? "Active" : "Inactive"}
  </span>
</td>


                </tr>


              ))


            )
          }


        </tbody>


      </table>
      </div>









      <div className="pagination">


        <button

          onClick={() =>
            setPageNumber(
              (page) => page - 1
            )
          }

          disabled={pageNumber === 1}

        >

          Previous

        </button>





        <span>

          Page {pageNumber} of {totalPages}

        </span>





        <button

          onClick={() =>
            setPageNumber(
              (page) => page + 1
            )
          }

          disabled={pageNumber === totalPages}

        >

          Next

        </button>



      </div>





    </AdminLayout>

  );

}


export default EmployeesPage;