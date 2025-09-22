import {
    AvatarIcon,
    LockClosedIcon,
    DesktopIcon,
    GlobeIcon,
    IdCardIcon,
} from "@radix-ui/react-icons";
import type { SideBarConfig } from "@/type/SideBarType";
import SettingIcon from "@/feature/settings/SettingIcon";
import { paths } from "@/router/Paths";

export const SettingSideBar: SideBarConfig = {
    sections: [
        {
            id: "main",
            label: "Main",
            options: [
                { id: "profile", label: "Profile", icon: <AvatarIcon />, path: paths.home.getHref() },
                {
                    id: "password",
                    label: "Security / Password",
                    icon: <LockClosedIcon />,
                    path: ""
                },
                {
                    id: "device",
                    label: "Device Management",
                    icon: <DesktopIcon />,
                    path: ""
                },
                {
                    id: "language",
                    label: "Language & Region",
                    icon: <GlobeIcon />,
                    path: ""
                },
                {
                    id: "payment",
                    label: "Payment Methods",
                    icon: <IdCardIcon />,
                    path: paths.app.payment.getHref("12345")
                },
            ],
        },
    ],
    icon: <SettingIcon />,
    name: "Settings",
};
