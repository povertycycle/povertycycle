import { Controllers } from "@/features/portfolio/controllers/Controllers";
import { useState } from "react";
import { AspectType, SkillTab } from "./constants";
import { Display } from "./display/Display";
import { Navigator } from "./navigator/Navigator";
import { AspectsContext } from "@/stores/aspects";

/**
 * Skills tab
 */
export const Skills: React.FC = () => {
    const [tab, setTab] = useState<SkillTab>(SkillTab.ASPECTS);
    const [aspect, setAspect] = useState<AspectType | undefined>();
    const value = { tab, setTab, aspect, setAspect };

    return (
        <AspectsContext.Provider value={value}>
            <div
                className={`flex flex-col w-full h-full items-end justify-center font-market-deco select-none`}
            >
                <Display />
                <div className="flex max-sm:flex-col w-full items-end justify-end relative gap-4">
                    <Navigator tab={tab} setTab={setTab} />
                    <Controllers tag="skills" />
                </div>
            </div>
        </AspectsContext.Provider>
    );
};
