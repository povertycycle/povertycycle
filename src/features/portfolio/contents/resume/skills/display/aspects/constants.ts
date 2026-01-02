import { AspectType } from "../../constants";
import {
    AspectArtsIcon,
    AspectNatureIcon,
    AspectRecreationIcon,
    AspectScienceIcon,
} from "./Icons";
import { AspectColor, AspectColorTypes, AspectData } from "./interfaces";

export const ASPECTS: Record<AspectType, AspectData> = {
    [AspectType.SCIENCE]: {
        description:
            "An aspect assembled from the uncharted depths of knowledge; the mind revels in its enigmatic concepts.",
        color: AspectColor.GREEN,
        Icon: AspectScienceIcon,
    },
    [AspectType.ARTS]: {
        description:
            "An aspect crafted from the endless well of imagination; the soul wallows in the beauty it evokes.",
        color: AspectColor.BLUE,
        Icon: AspectArtsIcon,
    },
    [AspectType.RECREATION]: {
        description:
            "An aspect forged from the pinnacle of extreme discipline; the body basks in all of its vigorous glories.",
        color: AspectColor.RED,
        Icon: AspectRecreationIcon,
    },
    [AspectType.NATURE]: {
        description:
            "An aspect molded from the vast history of men; none knows the full potential of its reaches.",
        color: AspectColor.YELLOW,
        Icon: AspectNatureIcon,
    },
};
