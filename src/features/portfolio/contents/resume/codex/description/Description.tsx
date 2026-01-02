import { JOURNALS, MISSING, OPTIONS } from "../constants";
import styles from "../codex.module.scss";

export const Description: React.FC<{ active: number }> = ({ active }) => {
    const jKey = OPTIONS[active];
    const selectedJournal = JOURNALS[jKey] ?? MISSING;

    return (
        <div
            className={`${styles.codexAnim} gap-0.5 p-2 sm:p-4 h-full w-full bg-linear-to-l from-black/75 flex flex-col select-none`}
        >
            <div className="w-full items-center text-center text-sm sm:text-lg bg-linear-to-l via-sea-blue-dark/25 flex flex-col gap-1">
                <WhiteLine />
                <Header text={selectedJournal.heading} />
                <WhiteLine />
            </div>
            <div className="flex flex-col w-full gap-2 h-0 grow overflow-y-auto relative scrollbar m-2 sm:mt-4 text-[0.8em] text-base-white brightness-95 tracking-wider">
                <FlavorText text={selectedJournal.flavorText} />
                {selectedJournal.description.map(
                    (text: string, index: number) => {
                        return (
                            <div
                                key={index}
                                className="flex w-full bg-linear-to-l from-black justify-end text-end whitespace-preline py-2 sm:py-3 px-3 sm:px-4"
                            >
                                <span>{text}</span>
                            </div>
                        );
                    }
                )}
            </div>
        </div>
    );
};

const WhiteLine: React.FC = () => (
    <div className="w-full h-0.5 bg-linear-to-l via-white/70" />
);

const Header: React.FC<{ text: string }> = ({ text }) => (
    <div className="font-andes text-xl flex gap-2 h-12">
        {text.split(" ").map((word, i) => (
            <span key={i} className="flex gap-0.5 items-center">
                <span className="text-[2em] font-medium">{word.at(0)}</span>
                <span className="font-bold tracking-widest brightness-95">
                    {word.slice(1, word.length)}
                </span>
            </span>
        ))}
    </div>
);

const FlavorText: React.FC<{ text: string }> = ({ text }) => (
    <div className="flex w-full bg-linear-to-l text-base via-black/35 items-center justify-center">
        <span className="py-6 px-4 text-center italic font-century-gothic text-gold text-sm/5 sm:text-base tracking-wide">
            {text}
        </span>
    </div>
);
