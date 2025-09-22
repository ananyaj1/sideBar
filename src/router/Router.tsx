import { createBrowserRouter } from "react-router-dom";
import { paths } from "@/router/Paths";
import Home from "@/feature/settings/Home";
import Payment from "@/feature/settings/Payment";
import Layout from "@/component/Layout";
import { SettingSideBar } from "@/feature/settings/SettingSideBar";

export const router = createBrowserRouter([
    { path: "/", element: <Layout sideBarConfig={SettingSideBar} />, children: [
        { path: paths.home.path, element: <Home /> },
        { path: paths.app.payment.path, element: <Payment /> },
    ]},
]);
