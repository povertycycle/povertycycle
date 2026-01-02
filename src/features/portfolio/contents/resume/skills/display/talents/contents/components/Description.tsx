import { RESOURCE_COLORS, ResourceType } from "@/constants/colors";
import { AbilityCost, TalentAbility } from "../../interfaces";

interface DescriptionProps {
    ability: TalentAbility;
}

export const Description: React.FC<DescriptionProps> = ({ ability }) => {
    const abilityCost = ability.cost as AbilityCost[];

    return ability.active ? (
        <>
            <div className="w-full flex justify-between">
                {abilityCost && (
                    <div className="flex gap-4 text-lg/5">
                        {abilityCost.map(([cost, type], i) => (
                            <Cost
                                key={i}
                                cost={cost}
                                type={type}
                                isToggled={
                                    !!ability.cast_time?.startsWith("Toggle")
                                }
                            />
                        ))}
                    </div>
                )}
                <Special special={ability.special} />
            </div>
            <div className="w-full flex justify-between text-sm/4">
                <CastTime time={ability.cast_time} />
                <Cooldown time={ability.cooldown} />
            </div>
        </>
    ) : (
        <div className="flex w-full justify-between items-center">
            <div className="text-sm">Passive</div>
            <div className="flex flex-col items-end">
                <Cooldown time={ability.cooldown} />
                <Special special={ability.special} />
            </div>
        </div>
    );
};

const Cost: React.FC<{
    cost: number;
    type: ResourceType;
    isToggled: boolean;
}> = ({ cost, type, isToggled }) => {
    return (
        <span className={RESOURCE_COLORS[type]}>
            <span className="font-andes font-bold tracking-widest">{cost}</span>{" "}
            <span className="text-[0.6em]">{type}</span>
            {isToggled ? "/s" : ""}
        </span>
    );
};

const CastTime: React.FC<{ time?: string }> = ({ time }) => {
    if (!time) return;

    return <span className="text-[0.8em]/3">{time}</span>;
};

const Cooldown: React.FC<{ time?: number }> = ({ time }) => {
    if (!time) return;

    return <span className="text-[0.8em]/3 italic">{time}s cooldown</span>;
};

const Special: React.FC<{ special?: string }> = ({ special }) => {
    if (!special) return;

    return <span className="text-[0.8em]/3">{special}</span>;
};
