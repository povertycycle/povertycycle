import { TalentType } from "@/interfaces/skills";
import { AspectType } from "../../constants";
import talentData from "./talents.json";
import { Talent } from "./interfaces";

export const TALENT_DATA = talentData.talents as {
    [key: string]: Talent;
};

export const BRANCHES: Record<AspectType, TalentType[]> = {
    [AspectType.SCIENCE]: [TalentType.ENGINEERING, TalentType.THEORY],
    [AspectType.ARTS]: [TalentType.FORM, TalentType.STUDY],
    [AspectType.RECREATION]: [TalentType.ENTERTAINMENT, TalentType.KNOWLEDGE],
    [AspectType.NATURE]: [TalentType.APPLICATION, TalentType.ESSENCE],
};

export const TALENT_TREES: { [key in TalentType]: number[] } = {
    [TalentType.ENGINEERING]: Array.from(
        { length: 95 - 48 },
        (_, index) => index + 48
    ),
    [TalentType.THEORY]: Array.from({ length: 48 }, (_, index) => index),
    [TalentType.FORM]: Array.from(
        { length: 199 - 151 },
        (_, index) => index + 151
    ),
    [TalentType.STUDY]: Array.from(
        { length: 151 - 95 },
        (_, index) => index + 95
    ),
    [TalentType.ENTERTAINMENT]: Array.from(
        { length: 300 - 245 },
        (_, index) => index + 245
    ),
    [TalentType.KNOWLEDGE]: Array.from(
        { length: 245 - 199 },
        (_, index) => index + 199
    ),
    [TalentType.APPLICATION]: Array.from(
        { length: 384 - 339 },
        (_, index) => index + 339
    ),
    [TalentType.ESSENCE]: Array.from(
        { length: 339 - 300 },
        (_, index) => index + 300
    ),
};

export const ICON_COLORS: { [key in AspectType]: string } = {
    [AspectType.SCIENCE]: "bg-aspect-green-dark",
    [AspectType.ARTS]: "bg-aspect-blue-dark",
    [AspectType.RECREATION]: "bg-aspect-red-dark",
    [AspectType.NATURE]: "bg-aspect-yellow-dark",
};

export const LIST_COLORS: Record<AspectType, string[]> = {
    [AspectType.SCIENCE]: ["via-aspect-green-dark/50", "from-aspect-green/75"],
    [AspectType.ARTS]: ["via-aspect-blue-dark/50", "from-aspect-blue/75"],
    [AspectType.RECREATION]: ["via-aspect-red-dark/50", "from-aspect-red/75"],
    [AspectType.NATURE]: ["via-aspect-yellow-dark/50", "from-aspect-yellow/75"],
};

export const { SIZE, GAP } = { SIZE: 48, GAP: 24 };
export const OFFSET_IN_PX = SIZE + 4;
const MAX_WIDTH = 9;
const MAX_HEIGHT = 10;
export const TALENTS_WIDTH = MAX_WIDTH * SIZE + (MAX_WIDTH - 1) * GAP;
export const TALENTS_HEIGHT = MAX_HEIGHT * SIZE + MAX_WIDTH * GAP;
