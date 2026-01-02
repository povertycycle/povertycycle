import { Controllers } from "@/features/portfolio/controllers/Controllers";
import { useState } from "react";
import { Details, ExperienceData } from "./interfaces";
import styles from "./map.module.scss";
import { SelectionContext } from "./store";
import { World } from "./world/World";
import { Chapters } from "./chapters/Chapters";
import { Experience } from "./experience/Experience";

export const Map: React.FC = () => {
    const [selected, setSelected] = useState<Details | null>(null);
    const value = { selected, setSelected };

    return (
        <div
            className={`${styles.mapAnim} flex flex-col w-full h-full items-end justify-center text-2xl font-market-deco relative`}
        >
            <div className="h-full w-full flex relative items-center justify-center bg-linear-to-r from-black via-transparent to-black">
                <SelectionContext.Provider value={value}>
                    <World />
                    <Chapters />
                    <Experience />
                </SelectionContext.Provider>
            </div>
            <Controllers tag="map" />
        </div>
    );
};
