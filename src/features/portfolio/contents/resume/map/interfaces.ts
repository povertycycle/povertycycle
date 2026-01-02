export enum POIType {
    Education = "Education",
    Work = "Work",
    Exploration = "Settlement",
}

export type PreviousWork = {
    job: string;
    timeStart: string;
    timeEnd: string;
    description: string[];
};

export interface Details {
    title: string;
    type?: POIType;
    icon?: string;
    city?: string;
    job?: string;
    timeStart?: string;
    timeEnd?: string;
    description?: string[];
    previousWork?: PreviousWork[];
    externalLink?: string;
    stack?: string[];
}

export interface ExperienceData {
    type: POIType;
    pos: [number, number];
    location: string;
    unlocked?: boolean;
    details: Details[];
}
