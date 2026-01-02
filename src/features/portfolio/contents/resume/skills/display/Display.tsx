import { useContext } from "react";
import { SkillTab } from "../constants";
import { Aspects } from "./aspects/Aspects";
import styles from "./display.module.css";
import { PatchNotes } from "./patch-notes/PatchNotes";
import { Talents } from "./talents/Talents";
import { AspectsContext } from "@/stores/aspects";

export const Display: React.FC = () => {
    const { tab } = useContext(AspectsContext);

    return (
        <div
            className={`w-full h-full flex relative justify-center bg-black/40 border-y sm:border-y-2 border-gold/75 ${styles.skillsAnim}`}
        >
            {tab === SkillTab.ASPECTS && <Aspects />}
            {tab === SkillTab.TALENTS && <Talents />}
            {tab === SkillTab.PATCH_NOTES && <PatchNotes />}
        </div>
    );
};
