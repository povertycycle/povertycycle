import { getExperienceData } from "@/utils/math";
import { Dispatch, memo, SetStateAction } from "react";
import { Talent } from "../../interfaces";
import { Icon } from "../components/Icon";
import { Description } from "../components/Description";

interface SkillProps {
    talent: Talent;
    color: string;
}

export const Skill = memo(({ talent, color }: SkillProps) => {
    const { p, req } = getExperienceData(
        talent.experience,
        talent.rank,
        talent.maxRank
    );
    const filter =
        talent.rank <= 0
            ? "grayscale brightness-50 sm:hover:brightness-75 transition-[filter]"
            : "";

    return (
        <div
            className={`w-full relative flex flex-col cursor-pointer px-2 ${filter}`}
        >
            <div className="z-2 flex items-center gap-4">
                <Icon
                    active={talent.ability.active}
                    icon={talent.icon}
                    color={color}
                />
                <div className="flex flex-col">
                    <span>{talent.name}</span>
                    <span className="text-[0.8em] text-gold">
                        Rank {talent.rank}/{talent.maxRank}
                    </span>
                </div>
            </div>
            <div className="mt-3 px-2">
                <Description ability={talent.ability} />
            </div>
            <div className="w-full text-[0.7em] mt-3 px-2">
                <div className="flex justify-between">
                    <div>Experience</div>
                    <div>
                        {talent.experience} year{talent.experience > 1 && "s"}
                    </div>
                </div>
                <div
                    className={`w-full rounded-full bg-gold-pale overflow-hidden my-0.5`}
                >
                    <div
                        className={`h-1 bg-gold`}
                        style={{ width: `${Math.round(p * 100)}%` }}
                    ></div>
                </div>
                <p className="">{req}</p>
            </div>
            <div className={` w-full px-2 overflow-hidden`}>
                <div className="flex flex-col font-century-gothic text-sm font-medium text-gold">
                    <p>
                        {talent.description === ""
                            ? "??????????"
                            : talent.description}
                    </p>
                </div>
            </div>
        </div>
    );
});
