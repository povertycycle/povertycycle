import { BLINK_TIMER, DISPLAY_TEXTS, Menu } from "../constants";
import styles from "./neon.module.scss";

interface NeonLightsProps {
    text: Menu;
}

export const NeonLights: React.FC<NeonLightsProps> = ({ text }) => {
    const { desktop, mobile } = DISPLAY_TEXTS[text];

    return (
        <div
            className={`text-(--neon) font-andes text-3xl sm:text-4xl ${styles.container}`}
        >
            <div className="whitespace-nowrap flex sm:tracking-widest">
                {desktop.map((t: string, i: number) => {
                    return (
                        <Text
                            key={t}
                            textDesktop={t}
                            textMobile={(mobile ?? desktop)[i]}
                            shouldAnimate={text === Menu.NAME}
                            index={i}
                        />
                    );
                })}
            </div>
            <div
                className={`whitespace-nowrap flex tracking-wide sm:tracking-widest ${styles.reflection}`}
            >
                {desktop.map((t: string, i: number) => {
                    return (
                        <Text
                            key={t}
                            textDesktop={t}
                            textMobile={(mobile ?? desktop)[i]}
                            shouldAnimate={text === Menu.NAME}
                            index={i}
                        />
                    );
                })}
            </div>
        </div>
    );
};

const Text: React.FC<{
    textDesktop: string;
    textMobile: string;
    index: number;
    shouldAnimate: boolean;
}> = ({ textDesktop, textMobile, index, shouldAnimate }) => {
    const animation = shouldAnimate
        ? `${styles.blink} linear ${BLINK_TIMER[index]}s`
        : "";
    return (
        <span
            data-mobiletext={textMobile}
            style={{
                animation,
            }}
        >
            <span>{textDesktop}</span>
        </span>
    );
};
