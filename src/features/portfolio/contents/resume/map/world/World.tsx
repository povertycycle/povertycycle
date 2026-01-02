import { useEffect, useRef } from "react";
import { Continents } from "./Continents";
import { ZoomProcessor } from "./zoom-processor/ZoomProcessor";

export const World: React.FC = () => {
    const boundRef = useRef<HTMLDivElement | null>(null);
    const mapRef = useRef<HTMLDivElement | null>(null);
    const poiRef = useRef<HTMLDivElement | null>(null);

    return (
        <div
            ref={boundRef}
            className="aspect-41/19 max-sm:w-full sm:h-full relative overflow-hidden z-1"
        >
            <ZoomProcessor
                boundRef={boundRef}
                mapRef={mapRef}
                poiRef={poiRef}
            />
            <Continents mapRef={mapRef} />
        </div>
    );
};
