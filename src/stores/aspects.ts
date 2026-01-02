import {
    AspectType,
    SkillTab,
} from "../features/portfolio/contents/resume/skills/constants";
import { createContext, Dispatch, SetStateAction } from "react";

export const AspectsContext = createContext<{
    tab: SkillTab;
    setTab: Dispatch<SetStateAction<SkillTab>>;
    aspect: AspectType | undefined;
    setAspect: Dispatch<SetStateAction<AspectType | undefined>>;
}>({
    tab: SkillTab.ASPECTS,
    setTab: (tab) => {},
    aspect: undefined,
    setAspect: (aspect) => {},
});
