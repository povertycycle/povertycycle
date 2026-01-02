import { Content } from "../types";
import { Codex } from "./codex/Codex";
import { Inventory } from "./inventory/Inventory";
import { Map } from "./map/Map";
import { Settings } from "./settings/Settings";
import { Skills } from "./skills/Skills";

interface ResumeProps {
    type: Content;
}

export const Resume: React.FC<ResumeProps> = ({ type }) => {
    return (
        <div
            className={`relative w-full h-full flex items-center justify-start max-sm:mt-4`}
        >
            {type === "codex" && <Codex />}
            {type === "skills" && <Skills />}
            {type === "map" && <Map />}
            {type === "inventory" && <Inventory />}
            {type === "settings" && <Settings />}
        </div>
    );
};
