import { SideBarOption } from "@/type/SideBarType";
import { useNavigate } from "react-router-dom";

type OptionProps = {
    option: SideBarOption;
    open: boolean;
    handleSelection: (optionID: string) => void;
    selected: string | undefined;
};
const Option = ({ option, open, handleSelection, selected }: OptionProps) => {
    const navigate = useNavigate();
    const selectOption = () => {
        handleSelection(option.id);
        navigate(option.path);
    };
    const optionSelectedClass = selected === option.id ? " sideBar__option--selected" : "";
    const optionClass = "sideBar__option" + optionSelectedClass;
    return (
        <div className={optionClass}>
            <button className="sideBar__option__button" onClick={selectOption}>
                <div>{option.icon}</div>
                <div>{open && option.label}</div>
            </button>
        </div>
    );
};

export default Option;
