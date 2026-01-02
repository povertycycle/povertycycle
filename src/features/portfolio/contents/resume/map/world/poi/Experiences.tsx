import { useContext } from "react";
import { Details, POIType } from "../../interfaces";
import { SelectionContext } from "../../store";

type Grouping = Record<POIType, Details[]>;

export const Experiences: React.FC<{
    data: Details[];
    unlocked?: boolean;
    xPos: number;
}> = ({ data, unlocked, xPos }) => {
    const { selected, setSelected } = useContext(SelectionContext);

    const grouping: Grouping = generateGroup(data);

    return (
        <div
            className={`absolute z-20 top-full flex flex-col bg-black rounded-xs text-xs sm:text-sm ${
                unlocked ? "border-gold" : "border-white"
            } border-2 ${xPos >= 90 ? "right-full" : "left-full"}`}
        >
            {Object.entries(grouping).map((entries: [string, Details[]]) => (
                <div key={entries[0]} className="flex flex-col">
                    <span
                        className={`font-andes font-bold tracking-widest p-1 text-black ${
                            unlocked ? "bg-gold" : "bg-white"
                        }`}
                    >
                        {entries[0]}
                    </span>
                    {entries[1].map((loc: Details) => {
                        const selectLocation = () => setSelected(loc);

                        return (
                            <div
                                onClick={selectLocation}
                                className={`px-2 py-1 ${
                                    selected?.title === loc.title
                                        ? "bg-white/10 brightness-100 text-neon"
                                        : "hover:bg-white/10 brightness-75 hover:brightness-100 hover:text-neon"
                                } transition-[colors,filter] whitespace-nowrap`}
                                key={loc.title}
                            >
                                {loc.title}
                            </div>
                        );
                    })}
                </div>
            ))}
        </div>
    );
};

function generateGroup(data: Details[]) {
    return data.reduce((acc: any, curr: Details) => {
        const type = curr.type ?? POIType.Exploration;
        if (acc[type]) {
            acc[type].push(curr);
        } else {
            acc[type] = [curr];
        }
        return acc;
    }, {});
}
