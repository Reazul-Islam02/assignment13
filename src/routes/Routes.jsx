import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import PrivateRoute from "./PrivateRoute";
import DashboardLayout from "../layout/DashboardLayout";
import DashboardHome from "../pages/dashboard/DashboardHome";
import AddTask from "../pages/dashboard/AddTask";
import TaskList from "../pages/dashboard/TaskList";
import TaskDetails from "../pages/dashboard/TaskDetails";
import BuyerSubmissions from "../pages/dashboard/BuyerSubmissions";
import Withdrawals from "../pages/dashboard/Withdrawals";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            {
                path: "/",
                element: <Home />,
            },
            {
                path: "/login",
                element: <Login />,
            },
            {
                path: "/register",
                element: <Register />,
            },
        ],
    },
    {
        path: "/dashboard",
        element: <PrivateRoute><DashboardLayout /></PrivateRoute>,
        children: [
            {
                path: "",
                element: <DashboardHome />
            },
            {
                path: "add-task",
                element: <AddTask />
            },
            {
                path: "task-list",
                element: <TaskList />
            },
            {
                path: "task/:id",
                element: <TaskDetails />
            },
            {
                path: "submissions", // For worker
                element: <div>My Submissions (Worker)</div>
            },
            {
                path: "buyer-submissions", // For buyer
                element: <BuyerSubmissions />
            },
            {
                path: "withdrawals",
                element: <Withdrawals />
            },
        ]
    }
]);
