import { MouseEvent } from "react";
import { ExperienceData, POIType } from "../../interfaces";
import { LEGENDS_ICON } from "./constants";
import { Experiences } from "./Experiences";

const SIZE = 36;

interface LocationProps {
    location: ExperienceData;
    active: string | null;
    setActive: (location: string) => void;
}

export const Location: React.FC<LocationProps> = ({
    location,
    active,
    setActive,
}) => {
    const isActive = location.location === active;

    const select = (e: MouseEvent<HTMLDivElement>) => {
        e.stopPropagation();
        setActive(location.location);
    };

    return (
        <div
            className={`absolute flex items-center justify-center group/loc text-base cursor-pointer ${
                isActive ? "z-2" : "hover:z-3"
            } ${location.unlocked ? "text-gold" : "text-white"}`}
            style={{
                width: `${SIZE}px`,
                height: `${SIZE}px`,
                transform: `translate(-${SIZE / 2}px, -${SIZE / 2}px)`,
                left: `${location.pos[0]}%`,
                top: `${location.pos[1]}%`,
            }}
            onClick={select}
        >
            <HorizontalLine
                isActive={isActive}
                color={location.unlocked ? "bg-gold" : "bg-white"}
            />
            <VerticalLine
                isActive={isActive}
                color={location.unlocked ? "bg-gold" : "bg-white"}
            />
            <Name
                xPos={location.pos[0] >= 90}
                isActive={isActive}
                color={location.unlocked ? "border-gold" : "border-white"}
                name={location.location}
            />
            <CenterIcon
                isActive={isActive}
                type={location.type}
                color={location.unlocked ? "border-gold" : "border-white"}
            />
            {isActive && (
                <Experiences
                    data={location.details}
                    unlocked={location.unlocked}
                    xPos={location.pos[0]}
                />
            )}
        </div>
    );
};

const HorizontalLine: React.FC<{ isActive: boolean; color: string }> = ({
    isActive,
    color,
}) => (
    <div
        className={`h-0.5 transition-width ${
            isActive ? "w-[300%]" : "w-0 group-hover/loc:w-[300%]"
        } absolute z-0 duration-300 ${color}`}
    />
);
const VerticalLine: React.FC<{ isActive: boolean; color: string }> = ({
    isActive,
    color,
}) => (
    <div
        className={`w-0.5 transition-height  ${
            isActive ? "h-[300%]" : "h-0 group-hover/loc:h-[300%]"
        } absolute z-0 duration-300 ${color}`}
    />
);

const Name: React.FC<{
    xPos: boolean;
    isActive: boolean;
    color: string;
    name: string;
}> = ({ xPos, isActive, color, name }) => (
    <div
        className={`absolute bottom-full ${
            xPos ? "right-full" : "left-full"
        } rounded-sm ${
            isActive ? "opacity-100" : "group-hover/loc:opacity-100 opacity-0"
        } duration-300 whitespace-nowrap bg-black px-2 border-2 ${color}`}
    >
        <div
            className={`absolute right-0 h-full bg-black ${
                isActive ? "w-0" : "w-full group-hover/loc:w-0"
            } transition-width duration-300`}
        />
        {name}
    </div>
);

const CenterIcon: React.FC<{
    isActive: boolean;
    type: POIType;
    color: string;
}> = ({ isActive, color, type }) => (
    <div
        className={`${
            isActive
                ? "w-full border-2 h-full"
                : "group-hover/loc:w-full group-hover/loc:h-full h-0 w-0 group-hover/loc:border-2"
        } transition-[height,width] flex items-center justify-center rounded-full z-1 bg-black ${color}`}
    >
        <div
            className={`${
                isActive
                    ? "w-0"
                    : "w-[50%] group-hover/loc:w-0 group-hover/loc:opacity-100 opacity-0"
            } delay-200 transition-width h-full right-1/2 absolute rounded-l-full bg-black`}
        />
        <div
            className={`${
                isActive
                    ? "w-0"
                    : "w-1/2 group-hover/loc:w-0 group-hover/loc:opacity-100 opacity-0"
            } delay-200 transition-width h-full left-1/2 absolute rounded-r-full bg-black`}
        />
        <div className="z-2 max-sm:scale-50">
            <i className={LEGENDS_ICON[type]} />
        </div>
    </div>
);
