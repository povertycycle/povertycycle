import { Dispatch, SetStateAction, WheelEvent } from "react";
import { FACTOR, MAX_ZOOM, MIN_ZOOM } from "./constants";

export const Zoom: React.FC<{
    zoom: number;
    doZoom: (zoom: number, e?: WheelEvent<HTMLDivElement>) => void;
}> = ({ zoom, doZoom }) => {
    const SIZE = 20;
    const LINE_SIZE = 36;

    return (
        <div className="max-sm:scale-50 absolute z-10 left-[30%] bottom-6 w-[40%] flex items-center justify-center flex-col bg-linear-to-r from-transparent to-transparent via-sea-green-dark">
            <div
                className="w-1/2 flex items-center relative"
                style={{ height: `${LINE_SIZE}px` }}
            >
                <div className="w-full h-0.5 bg-white flex justify-between items-center">
                    {Array.from({ length: MAX_ZOOM / FACTOR - 1 }).map(
                        (_, i: number) => (
                            <div
                                key={i}
                                className={`bg-white w-0.5 relative flex items-center justify-center`}
                                style={{
                                    height: `${
                                        i % ((MAX_ZOOM - 1) / FACTOR) === 0
                                            ? LINE_SIZE / 2
                                            : i % 2 === 0
                                            ? LINE_SIZE / 4
                                            : LINE_SIZE / 8
                                    }px`,
                                }}
                            >
                                <div
                                    onClick={() => doZoom(1 + i * FACTOR)}
                                    className="absolute w-8 h-8 cursor-pointer"
                                />
                            </div>
                        )
                    )}
                </div>
                <div
                    className="absolute flex items-center justify-center transition-[left]"
                    style={{
                        width: `${SIZE}px`,
                        height: `${SIZE}px`,
                        transform: `translateX(-${
                            SIZE / 2 +
                            (zoom > (MAX_ZOOM + MIN_ZOOM) / 2 ? 1 : -1)
                        }px)`,
                        left: `${((zoom - 1) / (MAX_ZOOM - 1)) * 100}%`,
                    }}
                >
                    <div className="bg-white rotate-45 w-full h-full" />
                    <span className="text-black text-base absolute">
                        {zoom}
                    </span>
                </div>
            </div>
        </div>
    );
};
