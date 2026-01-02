export type Objective = { done: boolean | null; desc: string };

export interface ChapterData {
    title: string;
    objectives?: Objective[];
}
