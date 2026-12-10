import { DEFAULT_DESKTOP } from "@/features/portfolio/constants";
import { UserSettings } from "@/interfaces/user";
import { createContext } from "react";

type RaptureContextProps = {
  settings: UserSettings;
  updateSettings: (settings: UserSettings) => void;
};

export const RaptureContext = createContext<RaptureContextProps>({
  settings: DEFAULT_DESKTOP,
  updateSettings: () => {},
});
