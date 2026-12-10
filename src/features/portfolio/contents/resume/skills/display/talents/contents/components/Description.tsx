import { RESOURCE_COLORS, ResourceType } from "@/constants/colors";
import { AbilityCost, TalentAbility } from "../../interfaces";

interface DescriptionProps {
  ability: TalentAbility;
}

export const Description = ({ ability }: DescriptionProps) => {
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
                isToggled={!!ability.cast_time?.startsWith("Toggle")}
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

interface CostProps {
  cost: number;
  type: ResourceType;
  isToggled: boolean;
}

const Cost = ({ cost, type, isToggled }: CostProps) => {
  return (
    <span className={RESOURCE_COLORS[type]}>
      <span className="font-andes font-bold tracking-widest">{cost}</span>{" "}
      <span className="text-[0.6em]">{type}</span>
      {isToggled ? "/s" : ""}
    </span>
  );
};

interface CastTimeProps {
  time?: string;
}

const CastTime = ({ time }: CastTimeProps) => {
  if (!time) return;

  return <span className="text-[0.8em]/3">{time}</span>;
};

interface CooldownProps {
  time?: number;
}

const Cooldown = ({ time }: CooldownProps) => {
  if (!time) return;

  return <span className="text-[0.8em]/3 italic">{time}s cooldown</span>;
};

interface SpecialProps {
  special?: string;
}

const Special = ({ special }: SpecialProps) => {
  if (!special) return;

  return <span className="text-[0.8em]/3">{special}</span>;
};
