import { Navigation } from "./navigation/Navigation";
import { Raindrops } from "./raindrops/Raindrops";

/**
 * Main directory display controls
 */
export const Directory: React.FC = () => {
    return (
        <div className="w-full h-dvh sm:h-screen flex flex-col items-center relative">
            <Raindrops />
            <Navigation />
        </div>
    );
};
