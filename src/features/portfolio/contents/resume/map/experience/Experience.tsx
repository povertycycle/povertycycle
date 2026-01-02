import { WheelEvent, useContext, useRef, useState } from "react";
import { SelectionContext } from "../store";
import { ICONS } from "../Icons";
import { CUSTOM_ICONS } from "@/constants/icons";
import { PreviousWork } from "../interfaces";

export const Experience: React.FC = () => {
    const { selected } = useContext(SelectionContext);

    return (
        selected && (
            <div
                className={`text-base absolute whitespace-nowrap p-2 overflow-hidden bottom-0 left-0 w-[30%] bg-linear-to-r from-sea-blue-darker from-50% via-sea-green-dark via-75% to-transparent z-20 flex flex-col`}
            >
                <div className="flex gap-4">
                    <div className="h-12 w-12">
                        {selected.icon ? (
                            ICONS[selected.icon]
                        ) : (
                            <div className="bg-white h-full w-full flex items-center justify-center text-sea-blue-darker font-bold">
                                <i className="ri-question-mark" />
                            </div>
                        )}
                    </div>
                    <div className="flex flex-col">
                        <span className={`text-lg w-full overflow-hidden`}>
                            {selected.title}
                        </span>
                        <span className="text-base/5 italic font-century-gothic text-gold font-bold tracking-wide">
                            {selected.job}
                        </span>
                    </div>
                </div>
                <div className="mt-4 text-sm tracking-[0.5px] flex justify-between">
                    <span>{selected.city}</span>
                    {selected.timeStart && selected.timeEnd && (
                        <span>{`${selected.timeStart} - ${selected.timeEnd}`}</span>
                    )}
                </div>
                {selected.description && (
                    <div
                        className={`flex flex-col py-2 my-2 border-y-2 border-gold font-century-gothic w-full whitespace-normal max-h-60`}
                    >
                        <ul className="list-disc flex flex-col gap-4 h-full overflow-y-auto scrollbar pr-2 pl-5 leading-6">
                            {selected.description.map(
                                (desc: string, i: number) => (
                                    <li key={i}>{desc}</li>
                                )
                            )}
                        </ul>
                    </div>
                )}
                {selected.previousWork && (
                    <div className="flex flex-col">
                        {selected.previousWork.map((work) => (
                            <Work key={work.job} work={work} />
                        ))}
                    </div>
                )}
                {selected.externalLink && (
                    <div className="w-full text-[13px] mt-4">
                        <a
                            className="underline hover:text-gold transition-colors"
                            href={selected.externalLink}
                            target="_blank"
                        >
                            {selected.externalLink}
                        </a>
                    </div>
                )}
                {selected.stack && <TechStack stack={selected.stack} />}
            </div>
        )
    );
};

const TechStack: React.FC<{ stack: string[] }> = ({ stack }) => {
    return (
        <div
            className={`scroll-smooth flex flex-wrap gap-2 text-[2rem] mt-4 relative`}
        >
            {stack.map((icon: string, i: number) => {
                const custom = CUSTOM_ICONS[icon];
                return (
                    <div
                        key={i}
                        title={
                            icon.charAt(0).toUpperCase() +
                            icon.slice(1, icon.length)
                        }
                        className={`group/icon w-10 h-10 rounded-semi border-gold border overflow-hidden relative flex`}
                    >
                        <div
                            className={`shrink-0 h-full aspect-square flex items-center justify-center shadow-icon ${custom.background}`}
                        >
                            {custom.Icon}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

const Work: React.FC<{ work: PreviousWork }> = ({ work }) => {
    const [collapse, setCollapse] = useState<boolean>(true);
    return (
        <div className="flex flex-col w-full">
            <div className="flex justify-between w-full">
                <span className="text-base/5 italic font-century-gothic text-gold font-bold tracking-wide">
                    {work.job}
                </span>
                <div className="flex gap-4">
                    <div className="flex gap-2 text-sm tracking-[0.5px]">
                        <span>{work.timeStart}</span> -{" "}
                        <span>{work.timeEnd}</span>
                    </div>
                    <button
                        tabIndex={-1}
                        onClick={() => setCollapse((prev) => !prev)}
                        className="h-5 cursor-pointer brightness-90 hover:brightness-100 rounded-full bg-white flex gap-2 text-black text-sm pl-4 pr-3 items-center"
                    >
                        {collapse ? "Expand" : "Collapse"}
                        <i
                            className={`text-lg mt-0.5 ${
                                collapse
                                    ? "ri-arrow-down-s-line"
                                    : "ri-arrow-up-s-line"
                            }`}
                        />
                    </button>
                </div>
            </div>
            <div
                className={`${
                    collapse ? "max-h-0" : "max-h-64"
                } overflow-hidden transition-[max-height] flex flex-col py-2 my-2 font-century-gothic w-full whitespace-normal`}
            >
                <ul className="list-disc flex flex-col gap-4 h-full overflow-y-auto scrollbar pr-2 pl-5 leading-6">
                    {work.description.map((desc: string, i: number) => (
                        <li key={i}>{desc}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
};
