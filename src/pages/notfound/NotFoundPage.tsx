import { useNavigate } from "react-router-dom";
import AdminLayout from "../../layouts/AdminLayout";


function NotFoundPage() {

    const navigate = useNavigate();


    return (

        <AdminLayout>


            <h1>
                404 - Page Not Found
            </h1>


            <p>
                The page you are looking for does not exist.
            </p>


            <button
                onClick={() => navigate("/")}
            >
                Go To Dashboard
            </button>


        </AdminLayout>

    );

}


export default NotFoundPage;