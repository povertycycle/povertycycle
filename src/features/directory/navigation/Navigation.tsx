import { useState } from "react";
import { Menu } from "./constants";
import { Icons } from "./icons/Icons";
import { NeonLights } from "./neon-lights/NeonLights";
import { Version } from "./Version";

/**
 * Navigational display
 */
export const Navigation: React.FC = () => {
    const [text, setText] = useState<Menu>(Menu.NAME);

    return (
        <div className="w-full h-full flex flex-col items-center relative z-2">
            <NeonLights text={text} />
            <Icons setText={setText} />
            <Version />
        </div>
    );
};
