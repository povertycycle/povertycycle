import { MutableRefObject, useEffect, useRef, useState } from "react";
import { SVG } from "./SVG";

interface ContinentsProps {
    mapRef: MutableRefObject<HTMLDivElement | null>;
}

export const Continents: React.FC<ContinentsProps> = ({ mapRef }) => {
    return (
        <div
            ref={mapRef}
            className="z-1 top-0 left-0 absolute transition-[height,top,left] aspect-41/19 max-sm:w-full sm:h-full"
        >
            <Grids mapRef={mapRef} />
            <SVG />
        </div>
    );
};

const Grids: React.FC<{ mapRef: MutableRefObject<HTMLDivElement | null> }> = ({
    mapRef,
}) => {
    const boxSize = 2;
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [dimension, setDimension] = useState<[number, number]>([0, 0]);

    useEffect(() => {
        if (!mapRef.current) return;
        setDimension([mapRef.current.clientWidth, mapRef.current.clientHeight]);

        const canvas = canvasRef.current;
        if (!canvas) return;

        const context = canvas.getContext("2d");
        if (!context) return;
        const width = canvas.width;
        const height = canvas.height;

        context.clearRect(0, 0, width, height);

        for (let x = boxSize; x <= 100 - boxSize; x += boxSize) {
            context.beginPath();
            context.moveTo((x / 100) * width, 0);
            context.lineTo((x / 100) * width, height);
            context.strokeStyle = "#1a827c";
            context.lineWidth = 1;
            context.stroke();
        }
        const yStart = Math.round((boxSize * width) / height);
        for (let y = yStart; y <= 100 - yStart; y += yStart) {
            context.beginPath();
            context.moveTo(0, (y / 100) * height);
            context.lineTo(width, (y / 100) * height);
            context.strokeStyle = "#1a827c";
            context.lineWidth = 1;
            context.stroke();
        }
    }, [mapRef.current]);

    return (
        <canvas
            className="z-1 absolute w-full h-full"
            width={dimension[0]}
            height={dimension[1]}
            ref={canvasRef}
        />
    );
};
