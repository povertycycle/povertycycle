import { createContext, Dispatch, SetStateAction } from "react";

type DepthContextProps = {
    dive: boolean;
    goDown: () => void;
    goUp: () => void;
};

/**
 * Depth context for playing animations
 */
export const DepthContext = createContext<DepthContextProps>({
    dive: false,
    goDown() {},
    goUp() {},
});
