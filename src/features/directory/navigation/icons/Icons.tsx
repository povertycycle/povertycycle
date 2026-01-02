import { Dispatch, SetStateAction, useContext } from "react";
import styles from "./icons.module.scss";
import { DISPLAY_TEXTS, Menu } from "../constants";
import { DepthContext } from "@/stores/depth";
import Link from "next/link";

interface IconsProps {
    setText: Dispatch<SetStateAction<Menu>>;
}

/**
 * Directory icons
 */
export const Icons: React.FC<IconsProps> = ({ setText }) => {
    const menu = Object.values(Menu).filter((m) => m !== Menu.NAME);

    return (
        <div
            className={`absolute bottom-8 sm:bottom-64 text-3xl z-3 text-base-white ${styles.container}`}
        >
            {menu.map((icon) => (
                <div onMouseEnter={() => setText(icon)} key={icon}>
                    {(() => {
                        switch (icon) {
                            case Menu.ABOUT:
                                return <About />;
                            case Menu.LINKEDIN:
                                return <LinkedIn />;
                            case Menu.GITHUB:
                                return <Github />;
                            case Menu.RESUME:
                                return <Resume />;
                            case Menu.PHONE:
                                return <Phone />;
                            case Menu.EMAIL:
                                return <Email />;
                            default:
                                return null;
                        }
                    })()}
                </div>
            ))}
        </div>
    );
};

const Email: React.FC = () => {
    const email = DISPLAY_TEXTS[Menu.EMAIL].desktop.join("");
    const { copy } = useCopyToClipboard(email);

    return (
        <Link tabIndex={-1} href={`mailto:${email}`} onClick={copy}>
            <i className="ri-mail-line" />
        </Link>
    );
};

const Phone: React.FC = () => {
    const phone = DISPLAY_TEXTS[Menu.PHONE].desktop.join("");
    const { copy } = useCopyToClipboard(phone);
    const url = `https://api.whatsapp.com/send?phone=${phone.replace("+", "")}`;

    return (
        <Link tabIndex={-1} href={url} target="_blank" onClick={copy}>
            <i className="ri-whatsapp-line" />
        </Link>
    );
};

const Resume: React.FC = () => {
    const gDocs =
        "https://docs.google.com/document/d/1wCx9U0Ecq8Uct1nVCWB16PpNLwkgJvGf";
    return (
        <Link tabIndex={-1} href={gDocs} target="_blank">
            <i className="ri-file-text-line" />
        </Link>
    );
};

const Github: React.FC = () => {
    const github = "https://github.com/povertycycle";
    return (
        <Link tabIndex={-1} href={github} target="_blank">
            <i className="ri-github-fill" />
        </Link>
    );
};

const LinkedIn: React.FC = () => {
    const url = "https://www.linkedin.com/in/william-sentosatio/";
    return (
        <Link tabIndex={-1} href={url} target="_blank">
            <i className="ri-linkedin-fill" />
        </Link>
    );
};

const About: React.FC = () => {
    const { goDown } = useContext(DepthContext);
    return (
        <div
            tabIndex={-1}
            className="text-gold cursor-pointer"
            onClick={goDown}
        >
            <i className="ri-user-fill" />
        </div>
    );
};

const useCopyToClipboard = (text: string) => {
    async function copy(): Promise<string | null> {
        return new Promise((result) => {
            if (!navigator.clipboard) {
                var textArea = document.createElement("textarea");
                textArea.value = text;
                textArea.style.top = textArea.style.left = "0";
                textArea.style.position = "fixed";
                document.body.appendChild(textArea);
                textArea.focus();
                textArea.select();

                try {
                    document.execCommand("copy");
                    result(null);
                } catch (err) {
                    result(String(err));
                }

                document.body.removeChild(textArea);
            } else {
                navigator.clipboard
                    .writeText(text)
                    .then(() => {
                        result(null);
                    })
                    .catch((err) => {
                        result(String(err));
                    });
            }
        });
    }

    return { copy };
};
