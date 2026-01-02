import { useEffect, useRef, useState } from "react";
import { AbilityCost, DetailsPayload, TalentAbility } from "../../interfaces";
import { checkOverlap, getExperienceData } from "@/utils/math";
import { OFFSET_IN_PX, SIZE } from "../../constants";
import { RESOURCE_COLORS, ResourceType } from "@/constants/colors";
import { Description } from "../components/Description";

interface DetailsProps {
    data: DetailsPayload;
}

export const Details: React.FC<DetailsProps> = ({
    data: { talent, x, bottom },
}) => {
    const ref = useRef<HTMLDivElement>(null);
    const [pos, setPos] = useState<[number, number]>([
        x + OFFSET_IN_PX,
        bottom + OFFSET_IN_PX,
    ]);
    const { p, req } = getExperienceData(
        talent.experience,
        talent.rank,
        talent.maxRank
    );

    useEffect(() => {
        if (ref.current) {
            const bound = ref.current.getBoundingClientRect();
            if (bound.top < 0 || bound.right > window.innerWidth) {
                setPos((prev) => {
                    const newPos = [
                        bound.right > window.innerWidth
                            ? window.innerWidth - bound.width - 8
                            : prev[0],
                        bound.top < 0 ? prev[1] + bound.top - 8 : prev[1],
                    ] as [number, number];
                    return checkOverlap(newPos, [x + SIZE, bottom + SIZE])
                        ? [newPos[0], bottom - bound.height - 4]
                        : [newPos[0], newPos[1]];
                });
            }
            return;
        }
    }, []);

    return (
        <div
            ref={ref}
            className="fixed z-100 border-gold/75 border-2 rounded-md w-96 select-none bg-black/75 flex flex-col px-3 pt-2 pb-3 gap-2"
            style={{
                left: `${pos[0]}px`,
                bottom: `${pos[1]}px`,
            }}
        >
            <div className="flex flex-col w-full">
                <div className="text-lg/6">{talent.name}</div>
                <div className="text-[0.7em]/3 text-gold tracking-wide">
                    Rank {talent.rank}/{talent.maxRank}
                </div>
            </div>
            <div className="flex flex-col w-full text-sm">
                <Description ability={talent.ability} />
            </div>
            <div className="flex flex-col font-century-gothic my-3 text-sm/4 tracking-wide text-gold">
                <p>{talent.description || "??????????"}</p>
            </div>
            <div className="w-full text-[0.7em]">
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
        </div>
    );
};
