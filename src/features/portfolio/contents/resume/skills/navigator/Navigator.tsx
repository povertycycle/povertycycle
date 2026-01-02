import { Dispatch, SetStateAction } from "react";
import { SkillTab } from "../constants";
import styles from "./navigator.module.scss";

interface NavigatorProps {
    tab: SkillTab;
    setTab: Dispatch<SetStateAction<SkillTab>>;
}

export const Navigator: React.FC<NavigatorProps> = ({ tab, setTab }) => {
    return (
        <div
            className={`sm:absolute z-2 left-0 top-0 flex  sm:px-6 max-sm:w-full h-fit overflow-hidden text-xs sm:text-sm ${styles.aspectAnim}`}
        >
            {Object.values(SkillTab).map((option) => (
                <div
                    key={option}
                    className={`${
                        tab === option
                            ? "brightness-100"
                            : "cursor-pointer brightness-75 sm:hover:brightness-90"
                    } h-full -ml-1 sm:h-3/4 max-sm:w-full px-4 bg-sea-blue-dark flex items-center py-1 border-gold/75 sm:border-x-2 border-b sm:border-b-2`}
                    onClick={() => setTab(option)}
                >
                    <span className="mx-auto">
                        {option.toUpperCase().replaceAll("-", " ")}
                    </span>
                </div>
            ))}
        </div>
    );
};
