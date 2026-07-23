import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminLayout from "../../layouts/AdminLayout";
import api from "../../services/api";
import type { RegisterRequest } from "../../types/registerRequest";
import "./AddEmployeePage.css";

function AddEmployeePage() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState<RegisterRequest>({
        fullName: "",
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (
        e: React.FormEvent
    ) => {
        e.preventDefault();

        try {
            setLoading(true);

            await api.post("/auth/register", formData);

            alert("Employee added successfully!");

            navigate("/employees");
        } catch (error: any) {
            alert(
                error.response?.data?.message ??
                "Failed to add employee."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <AdminLayout>
            <div className="add-employee-container">

                <h1 className="add-employee-title">
                    Add Employee
                </h1>

                <p className="add-employee-subtitle">
                    Create a new employee account for the Employee Monitoring System.
                </p>

                <form onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label htmlFor="fullName">Full Name</label>

                        <input
                            id="fullName"
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            placeholder="Enter employee name"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email</label>

                        <input
                            id="email"
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter employee email"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>

                        <input
                            id="password"
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Enter password"
                            required
                        />
                    </div>

                    <div className="button-group">

                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={() => navigate("/employees")}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="submit-btn"
                            disabled={loading}
                        >
                            {loading ? "Adding..." : "Add Employee"}
                        </button>

                    </div>

                </form>

            </div>
        </AdminLayout>
    );
}

export default AddEmployeePage;