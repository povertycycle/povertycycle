import { Dispatch, SetStateAction, useRef } from "react";
import { DetailsPayload, Talent } from "../../interfaces";
import { GAP, SIZE } from "../../constants";
import { CUSTOM_ICONS } from "@/constants/icons";
import { Icon } from "../components/Icon";

interface SkillIconProps {
    talent: Talent;
    color: string;
    setDetails: Dispatch<SetStateAction<DetailsPayload | null>>;
}

export const SkillIcon: React.FC<SkillIconProps> = ({
    talent,
    color,
    setDetails,
}) => {
    const filter =
        talent.rank <= 0
            ? "grayscale brightness-50 sm:hover:brightness-75 transition-[filter]"
            : "";
    const ref = useRef<HTMLDivElement>(null);
    const enter = () => {
        if (ref.current) {
            const bound = ref.current.getBoundingClientRect();
            setDetails({
                talent,
                x: bound.x ?? ref.current.offsetWidth,
                bottom: window.innerHeight - (bound.bottom ?? 0),
            });
        }
    };

    const leave = () => setDetails(null);

    return (
        <div
            className={`${filter} ${
                talent.rank < talent.maxRank ? "cursor-pointer" : ""
            } absolute`}
            style={{
                left: `${talent.x * (SIZE + GAP)}px`,
                top: `${talent.y * (SIZE + GAP)}px`,
                width: `${SIZE}px`,
                height: `${SIZE}px`,
            }}
        >
            <div
                className="h-full w-full"
                ref={ref}
                onMouseEnter={enter}
                onMouseLeave={leave}
            >
                <Icon
                    active={talent.ability.active}
                    icon={talent.icon}
                    color={color}
                />
            </div>
            <div
                className={`text-gold border-gold absolute rounded-semi text-sm/4 -right-5 -bottom-1.5 px-1 z-3 bg-black border-2`}
            >
                {talent.rank}/{talent.maxRank}
            </div>
        </div>
    );
};
