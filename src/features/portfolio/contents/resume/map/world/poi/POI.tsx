import { MutableRefObject, useState } from "react";
import { LOCATIONS } from "../../constants";
import { Location } from "./Location";

export const POI: React.FC<{
    poiRef: MutableRefObject<HTMLDivElement | null>;
}> = ({ poiRef }) => {
    const [active, setActive] = useState<string | null>(null);

    return (
        <div
            ref={poiRef}
            onClick={() => setActive(null)}
            className="h-full absolute top-0 left-0 z-4 aspect-41/19 transition-[width,height,left,top]"
        >
            {LOCATIONS.map((location) => (
                <Location
                    key={location.location}
                    location={location}
                    active={active}
                    setActive={setActive}
                />
            ))}
        </div>
    );
};
