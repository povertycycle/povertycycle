export enum AspectColor {
    GREEN = "green",
    BLUE = "blue",
    RED = "red",
    YELLOW = "yellow",
}

export interface AspectData {
    description: string;
    color: AspectColor;
    Icon: React.FC;
}

export interface AspectColorTypes {
    background: string;
    title: string;
}
