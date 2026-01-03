import { Navigate } from "react-router-dom";
import {userContext } from "react";
import { AuthContext } from "../context/AuthContext";

const ProtectedRoute = ({ children , role }) => {
    const {user} = userContext(AuthContext);

    if (!user || user.role !== role) {
        return <Navigate to="/login" />;
    }
    return children;
};

export default ProtectedRoute;