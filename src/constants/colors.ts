export enum ResourceType {
    MANA = "Mana",
    FLAIR = "Flair",
    FOCUS = "Focus",
    LIFE = "Life",
}

export const RESOURCE_COLORS: Record<ResourceType, string> = {
    [ResourceType.LIFE]: "text-life",
    [ResourceType.MANA]: "text-mana",
    [ResourceType.FLAIR]: "text-flair",
    [ResourceType.FOCUS]: "text-focus",
};
