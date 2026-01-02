import { Fragment, useContext } from "react";
import { AspectType, SkillTab } from "../../constants";
import { ASPECTS } from "./constants";
import { AspectsContext } from "@/stores/aspects";

export const Aspects: React.FC = () => {
    const { setTab, setAspect } = useContext(AspectsContext);
    const aspects = Object.keys(ASPECTS) as AspectType[];

    return (
        <div className="flex w-full h-full max-sm:flex-col">
            {aspects.map((aspect, i) => {
                const aspectData = ASPECTS[aspect];
                const setActive = () => {
                    setAspect(aspect);
                    setTab(SkillTab.TALENTS);
                };
                return (
                    <Fragment key={aspect}>
                        {i !== 0 && <GoldLine />}
                        <div
                            className="h-full w-full m-auto cursor-pointer group/aspects relative p-4 justify-center overflow-hidden flex flex-col gap-2 sm:gap-6 items-center"
                            onClick={setActive}
                        >
                            <Header text={aspect.toLowerCase()} />
                            <div className="max-sm:hidden sm:w-20 aspect-square rounded-full shrink-0 relative">
                                <aspectData.Icon />
                            </div>
                            <div
                                className={`text-base max-sm:hidden text-neutral-400 opacity-0 sm:group-hover/aspects:opacity-100 transition-opacity relative w-full overflow-hidden tracking-wide font-century-gothic text-center italic`}
                            >
                                {aspectData.description}
                            </div>
                        </div>
                    </Fragment>
                );
            })}
        </div>
    );
};

const GoldLine: React.FC = () => (
    <div
        className={`shrink-0 max-sm:bg-linear-to-l sm:bg-linear-to-b from-transparent via-gold rounded-full w-full h-0.5 sm:h-full sm:w-0.5`}
    />
);

const Header: React.FC<{ text: string }> = ({ text }) => (
    <div
        className={`text-base font-andes sm:text-2xl font-bold tracking-widest sm:group-hover/aspects:brightness-100 sm:brightness-50 transition-[filter]`}
    >
        {text}
    </div>
);
