import { DepthContext } from "@/stores/depth";
import { useRef, useState } from "react";
import { Directory } from "../directory/Directory";
import { Portfolio } from "../portfolio/Portfolio";
import { WaterBackground } from "./WaterBackground";
import { scrollDom } from "@/utils/dom";

/**
 * Top level container
 */
export const MainContainer: React.FC = () => {
    const [dive, setDive] = useState<boolean>(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    const goUp = () => {
        setDive(false);
    };

    const goDown = () => {
        setDive(true);
        scrollDom(scrollRef.current, window.innerHeight, 2000);
    };

    return (
        <div
            ref={scrollRef}
            className={`animate-load-in w-screen h-dvh sm:h-screen overflow-hidden relative`}
        >
            <WaterBackground />
            <DepthContext.Provider value={{ dive, goUp, goDown }}>
                <div className="flex flex-col w-full relative z-1 h-[200vh]">
                    <Directory />
                    <Portfolio />
                </div>
            </DepthContext.Provider>
        </div>
    );
};
