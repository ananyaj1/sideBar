export interface SideBarConfig {
    sections: SideBarSection[];
    icon: React.ReactNode;
    name: string;
}

export interface SideBarSection {
    id: string;
    label: string;
    options: SideBarOption[];
}
export interface SideBarOption {
    id: string;
    label: string;
    icon: React.ReactNode;
    selected?: boolean;
    path: string;
}
