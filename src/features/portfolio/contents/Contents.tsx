import { DepthContext } from "@/stores/depth";
import { useContext, useState } from "react";
import { Navigations } from "./navigations/Navigations";
import { Resume } from "./resume/Resume";
import { Content } from "./types";

/**
 * Resume contents
 */
export const Contents: React.FC = () => {
    const [active, setActive] = useState<Content>("codex");
    const { dive } = useContext(DepthContext);

    return (
        <div className="w-full h-full absolute top-0 left-0 z-20 font-market-deco text-base-white flex flex-col items-center">
            {dive && (
                <>
                    <Navigations active={active} setActive={setActive} />
                    <Resume type={active} />
                </>
            )}
        </div>
    );
};
