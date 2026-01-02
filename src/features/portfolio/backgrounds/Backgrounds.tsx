import { Bubbles } from "./bubbles/Bubbles";
import { Fishes } from "./fishes/Fishes";
import { Rapture } from "./rapture/Rapture";

export const Backgrounds: React.FC = () => {
    return (
        <div className="w-full h-full relative z-1">
            <Bubbles />
            <Fishes />
            <Rapture />
        </div>
    );
};
