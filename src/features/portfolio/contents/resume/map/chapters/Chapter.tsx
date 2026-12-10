import { CURRENT_CHAPTER } from "./constants";
import { ChapterData, Objective } from "./interfaces";

interface ChapterProps {
  chapter: ChapterData;
  index: number;
}

export const Chapter = ({ chapter, index }: ChapterProps) => {
  const isActive = index === CURRENT_CHAPTER;
  const filter = isActive ? "" : "brightness-50";

  return (
    <div
      className={`bg-linear-to-l from-sea-green via-30% via-sea-green-dark ${filter} flex flex-col justify-center items-end gap-0.5 sm:gap-1 px-2 py-1`}
    >
      <Title current={isActive} chapter={index} title={chapter.title} />
      {chapter.objectives && <Objectives objectives={chapter.objectives} />}
    </div>
  );
};

interface TitleProps {
  current: boolean;
  chapter: number;
  title: string;
}

const Title = ({ current, chapter, title }: TitleProps) => {
  return (
    <>
      <div
        className={`${
          current ? "text-xl" : "text-lg"
        } items-center flex gap-2 font-andes tracking-widest`}
      >
        <b className={current ? "text-gold" : ""}>{title}</b>{" "}
        <div
          className={`shrink-0 bg-white ${current ? "h-0.5 w-4" : "w-3 h-0.5"}`}
        />{" "}
        Chapter {chapter}
      </div>
      {!current && (
        <div className="absolute w-full h-0.5 bg-linear-to-l from-white from-25%" />
      )}
    </>
  );
};

interface ObjectivesProps {
  objectives: Objective[];
}

const Objectives = ({ objectives }: ObjectivesProps) => {
  const nextInLine = objectives.findIndex((o) => o.done === null);
  return (
    <div className="flex flex-col text-[13px] mt-4 gap-0.5 sm:gap-1 w-full pl-1 items-end">
      {objectives.map((objective: Objective, i: number) => (
        <div key={i} className={`flex items-center gap-2 w-full`}>
          <div
            className={`flex items-center relative w-full justify-end ${
              objective.done === false ? "text-gold-gray" : ""
            }`}
          >
            <div
              className={`relative flex items-center ${
                objective.done !== null
                  ? "text-neutral-400"
                  : i === nextInLine
                    ? "text-gold"
                    : ""
              }`}
            >
              <span>{objective.desc}</span>
              {objective.done !== null && (
                <div className={`absolute w-full bg-neutral-400 h-0.5`} />
              )}
            </div>
          </div>
          <Completion done={objective.done} />
        </div>
      ))}
    </div>
  );
};

interface CompletionProps {
  done: boolean | null;
}

const Completion = ({ done }: CompletionProps) => {
  return (
    <div
      className={`shrink-0 flex items-center justify-center font-bold w-3 h-3 sm:w-4 sm:h-4 ${
        done !== null
          ? done
            ? "text-sea-green bg-rain"
            : "text-neutral-400 bg-aspect-red-dark"
          : "border sm:border-2 border-white"
      }`}
    >
      {(() => {
        switch (done) {
          case false:
            return <i className="ri-close-line" />;
          case true:
            return <i className="ri-check-line" />;
        }
      })()}
    </div>
  );
};
