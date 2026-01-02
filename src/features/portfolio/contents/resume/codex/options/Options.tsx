import { Dispatch, SetStateAction } from "react";
import { OPTIONS } from "../constants";
import styles from "../codex.module.scss";

interface OptionsProps {
    active: number;
    setActive: Dispatch<SetStateAction<number>>;
}

export const Options: React.FC<OptionsProps> = ({ active, setActive }) => {
    return (
        <div
            className={`${styles.codexAnim} gap-0.5 p-2 sm:p-4 h-1/4 sm:h-full w-full sm:w-1/4 bg-linear-to-r sm:from-black flex flex-col overflow-y-auto scrollbar`}
        >
            {OPTIONS.map((journal, index: number) => {
                const isActive = active === index;
                const handleChangeActive = () => {
                    setActive(index);
                };
                return (
                    <div
                        className={`w-[90%] flex relative group cursor-pointer ${
                            isActive ? "text-black" : "text-base-white"
                        }`}
                        key={index}
                        onClick={handleChangeActive}
                    >
                        <div
                            className={`absolute w-full h-full rounded-semi transition-transform from-60% ${
                                active == index
                                    ? "-skew-x-12 bg-linear-to-r from-base-white translate-x-2"
                                    : "bg-linear-to-r from-sea-blue-dark/25 group-hover:from-sea-blue-dark/75 group-hover:-skew-x-12 group-hover:translate-x-2"
                            }`}
                        />
                        <div
                            className={`flex gap-2 px-2 py-1 w-full relative z-2 transition-transform ${
                                isActive
                                    ? "translate-x-4"
                                    : "group-hover:translate-x-4"
                            }`}
                        >
                            <span className="w-8 sm:w-12">
                                {index.toString().padStart(3, "0")}
                            </span>
                            <span>{journal}</span>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};
