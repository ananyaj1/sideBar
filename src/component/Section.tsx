import { SideBarSection, SideBarOption } from "@/type/SideBarType";
import Option from "@/component/Option";

type SectionProps = {
    section: SideBarSection;
    open: boolean;
    handleSelection: (optionID: string) => void;
    selected: string | undefined;
};
const Section = ({ section, open, handleSelection, selected }: SectionProps) => {
    return (
        <div>
            <div className="sideBar__section__title">
                {open && section.label}
            </div>
            <div>
                {section.options.map((option: SideBarOption) => (
                    <div key={option.id} className="sideBar__option__container">
                        <Option
                            option={option}
                            open={open}
                            handleSelection={handleSelection}
                            selected={selected}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Section;
