import { SideBarConfig, SideBarSection } from "@/type/SideBarType";
import {
    DoubleArrowLeftIcon,
    DoubleArrowRightIcon,
} from "@radix-ui/react-icons";
import { useState } from "react";
import Section from "@/component/Section";

type SideBarProps = { config: SideBarConfig };
const SideBar = ({ config }: SideBarProps) => {
    const { sections, icon, name } = config;
    const [open, setOpen] = useState(true);
    const [selected, setSelected] = useState(
        config.sections
            .flatMap((section) => section.options)
            .find((option) => option.selected)?.id
    );
    const handleOpen = () => {
        setOpen(!open);
    };

    const handleSelection = (optionID: string) => {
        setSelected(optionID);
    };

    const sideBarClass = open ? "sideBar" : "sideBar sideBar--closed";

    return (
        <div className={sideBarClass}>
            <div className="sideBar__header">
                {open && (
                    <div className="sideBar__header__name">
                        <div>{icon}</div>
                        <div>{name}</div>
                    </div>
                )}
                <button
                    className="sideBar__header__toggle"
                    onClick={handleOpen}
                >
                    {open ? <DoubleArrowLeftIcon /> : <DoubleArrowRightIcon />}
                </button>
            </div>
            <div className="sideBar__content">
                {sections.map((section: SideBarSection) => (
                    <Section
                        section={section}
                        key={section.id}
                        open={open}
                        handleSelection={handleSelection}
                        selected={selected}
                    />
                ))}
            </div>
        </div>
    );
};

export default SideBar;
