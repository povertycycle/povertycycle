import { TalentType } from "@/interfaces/skills";
import { AspectsContext } from "@/stores/aspects";
import { Dispatch, memo, SetStateAction, useContext } from "react";
import { ICON_COLORS, TALENT_DATA, TALENT_TREES } from "../../constants";
import { DetailsPayload } from "../../interfaces";
import { Branches } from "./Branches";
import { SkillIcon } from "./SkillIcon";

interface TalentTreeProps {
    category: TalentType;
    setDetails: Dispatch<SetStateAction<DetailsPayload | null>>;
}

export const TalentTree = memo(({ category, setDetails }: TalentTreeProps) => {
    const tree = TALENT_TREES[category];
    const { aspect } = useContext(AspectsContext);
    const color = aspect ? ICON_COLORS[aspect] : "bg-sea-blue-dark";

    return tree.length === 0 ? (
        <div className="h-full w-full flex justify-center items-center">
            In Progress
        </div>
    ) : (
        <>
            {tree.map((id) => {
                const talentData = TALENT_DATA[id];
                return (
                    talentData && (
                        <SkillIcon
                            key={id}
                            talent={talentData}
                            color={color}
                            setDetails={setDetails}
                        />
                    )
                );
            })}
            <Branches tree={tree} />
        </>
    );
});
