import React, { Fragment, useContext, useRef } from "react";
import { PATCH_NOTES } from "../patch-notes/PatchNotes";
import { BRANCHES } from "./constants";
import { Contents } from "./contents/Contents";
import { TalentType } from "@/interfaces/skills";
import { AspectsContext } from "@/stores/aspects";

export const Talents: React.FC = () => {
    const scrollRef = useRef<HTMLDivElement>(null);
    const { aspect } = useContext(AspectsContext);

    const scrollTo = (index: number) => {
        return () =>
            scrollRef.current?.scrollTo({
                left: index * window.innerWidth,
                behavior: "smooth",
            });
    };

    return (
        aspect && (
            <div
                ref={scrollRef}
                className="flex sm:w-full max-sm:overflow-x-scroll relative h-full overflow-y-hidden"
            >
                {BRANCHES[aspect].map(
                    (category: TalentType, index: number, arr) => {
                        return (
                            <Fragment key={category}>
                                {index !== 0 && <GoldLine />}
                                <div
                                    className="absolute z-10 top-1 -translate-x-full pr-1 sm:hidden"
                                    onClick={scrollTo(arr.length - index - 1)}
                                    style={{
                                        left: window.innerWidth * (index + 1),
                                    }}
                                >
                                    {index === 0 && (
                                        <i className="ri-arrow-right-s-line" />
                                    )}
                                    {index === arr.length - 1 && (
                                        <i className="ri-arrow-left-s-line" />
                                    )}
                                </div>
                                <Contents category={category} pos={index} />
                            </Fragment>
                        );
                    }
                )}
                <TreeVersion />
            </div>
        )
    );
};

const GoldLine: React.FC = () => {
    return (
        <div
            className={`shrink-0 bg-linear-to-b from-transparent via-gold rounded-full h-full w-0.5`}
        />
    );
};

const TreeVersion: React.FC = () => {
    return (
        <div className="absolute whitespace-nowrap bottom-1 right-1.5 font-century-gothic text-xs tracking-widest">
            ver<b>{PATCH_NOTES[0].version}</b>
        </div>
    );
};
