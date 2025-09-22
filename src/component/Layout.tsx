import { Outlet } from "react-router-dom";
import SideBar from "@/component/SideBar";
import { SideBarConfig } from "@/type/SideBarType";
interface LayoutProps {
    sideBarConfig: SideBarConfig;
};
const Layout = ({ sideBarConfig }: LayoutProps) => {
    return (
        <div className="layoutFrame">
            <div className="layoutFrame__sideBar">
                <SideBar config={sideBarConfig}/>
            </div>
            <div className="layoutFrame__main">
                <Outlet />
            </div>
        </div>
    );
};
export default Layout;