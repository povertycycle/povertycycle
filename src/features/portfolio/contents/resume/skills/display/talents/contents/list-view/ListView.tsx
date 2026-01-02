import { TalentType } from "@/interfaces/skills";
import { AspectsContext } from "@/stores/aspects";
import { useContext } from "react";
import { ICON_COLORS, TALENT_DATA, TALENT_TREES } from "../../constants";
import { Skill } from "./Skill";

interface ListViewProps {
    category: TalentType;
}

export const ListView: React.FC<ListViewProps> = ({ category }) => {
    const ids = TALENT_TREES[category];
    const { aspect } = useContext(AspectsContext);
    const color = aspect ? ICON_COLORS[aspect] : "bg-sea-blue-dark";

    return ids.length === 0 ? (
        <div className="h-full w-full flex justify-center items-center">
            In Progress
        </div>
    ) : (
        <div
            className={`w-full max-w-120 h-0 grow flex flex-col px-4 gap-4 overflow-y-scroll scrollbar`}
        >
            {ids.map((id) => (
                <Skill key={id} talent={TALENT_DATA[id]} color={color} />
            ))}
        </div>
    );
};
