import { TalentType } from "@/interfaces/skills";
import { getLevel } from "@/utils/math";
import { Dispatch, SetStateAction, useState } from "react";
import { TALENT_DATA, TALENT_TREES } from "../constants";
import { ViewMode } from "../interfaces";
import { ListView } from "./list-view/ListView";
import { TreeView } from "./tree-view/TreeView";

const VIEW_MODE_ICON: Record<ViewMode, string> = {
    [ViewMode.TREE]: "ri-git-fork-line",
    [ViewMode.LIST]: "ri-align-justify",
};

interface ContentsProps {
    category: TalentType;
    pos: number;
}

export const Contents: React.FC<ContentsProps> = ({ category, pos }) => {
    const [mode, setMode] = useState<ViewMode>(ViewMode.TREE);

    return (
        <div
            className="flex flex-col p-2 sm:px-4 sm:py-3 max-sm:w-screen max-sm:shrink-0 sm:w-full relative select-none h-full"
            style={{ zIndex: 2 - pos }}
        >
            <Navigator title={category} mode={mode} setMode={setMode} />
            <div
                className={`z-2 max-sm:mt-12 sm:m-auto h-full flex flex-col relative items-center`}
            >
                {(() => {
                    switch (mode) {
                        case ViewMode.TREE:
                            return <TreeView category={category} />;
                        case ViewMode.LIST:
                            return <ListView category={category} />;
                        default:
                            return null;
                    }
                })()}
            </div>
        </div>
    );
};

const Navigator: React.FC<{
    title: TalentType;
    mode: ViewMode;
    setMode: Dispatch<SetStateAction<ViewMode>>;
}> = ({ title, mode, setMode }) => {
    return (
        <div className="z-1 absolute left-0 top-0 p-2 sm:px-4 sm:py-3 flex sm:flex-col gap-4 sm:gap-2">
            <div className="flex flex-col">
                <span className="text-xl tracking-widest font-bold font-andes capitalize">
                    {title.toLowerCase()}
                </span>
                <span className="text-xs font-century-gothic font-bold text-neutral-300">
                    {getRemainingPoints(title)} POINTS AVAILABLE
                </span>
            </div>
            <div className="flex sm:flex-col gap-2">
                {(Object.values(ViewMode) as ViewMode[]).map((m) => (
                    <div
                        key={m}
                        className={`${
                            mode === m
                                ? "bg-base-white text-black max-w-6 sm:hover:max-w-full"
                                : "text-base-white bg-black cursor-pointer max-w-full brightness-50 sm:hover:brightness-100"
                        } border border-base-white flex relative overflow-hidden justify-end h-6 transition-[max-width,filter] rounded-xs`}
                        onClick={() => setMode(m)}
                    >
                        <div className="h-full w-full px-3 flex items-center sm:absolute overflow-hidden whitespace-nowrap text-xs sm:text-sm">
                            {m.toUpperCase().replace("_", " ")}
                        </div>
                        <div className="flex items-center justify-center h-full aspect-square shrink-0 bg-inherit z-2 rotate-180 text-sm">
                            <i className={VIEW_MODE_ICON[m]} />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

function getRemainingPoints(title: TalentType) {
    return (
        getLevel() * 3 -
        TALENT_TREES[title].reduce(
            (acc: number, id: number) => (acc += TALENT_DATA[id]?.rank ?? 0),
            0
        )
    );
}
