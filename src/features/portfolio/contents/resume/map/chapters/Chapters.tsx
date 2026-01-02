import { Chapter } from "./Chapter";
import { CHAPTERS } from "./constants";

export const Chapters: React.FC = () => {
    return (
        <div
            className={`absolute top-2 right-0 w-fit bg-linear-to-l from-black z-2 flex flex-col items-end gap-1 sm:gap-2 overflow-hidden whitespace-nowrap`}
        >
            {CHAPTERS.map((chapter, i) => (
                <Chapter key={chapter.title} index={i + 1} chapter={chapter} />
            ))}
        </div>
    );
};
