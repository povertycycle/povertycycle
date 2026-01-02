import { useState } from "react";
import { Controllers } from "../../../controllers/Controllers";
import { Description } from "./description/Description";
import { Options } from "./options/Options";

export const Codex: React.FC = () => {
    const [active, setActive] = useState<number>(0);

    return (
        <div className="flex max-sm:flex-col w-full h-full gap-4 justify-between text-xs sm:text-base">
            <Options active={active} setActive={setActive} />
            <div className="flex flex-col gap-1 w-full sm:w-[40%] max-sm:h-0 max-sm:grow sm:h-full items-end">
                <Description active={active} />
                <Controllers tag="codex" />
            </div>
        </div>
    );
};
