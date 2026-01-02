import {
    MutableRefObject,
    useEffect,
    useRef,
    useState,
    WheelEvent,
} from "react";
import { POI } from "../poi/POI";
import { Zoom } from "./Zoom";
import { FACTOR, MAX_ZOOM, MIN_ZOOM } from "./constants";

interface ZoomProcessorProps {
    mapRef: MutableRefObject<HTMLDivElement | null>;
    boundRef: MutableRefObject<HTMLDivElement | null>;
    poiRef: MutableRefObject<HTMLDivElement | null>;
}

export const ZoomProcessor: React.FC<ZoomProcessorProps> = ({
    mapRef,
    boundRef,
    poiRef,
}) => {
    const wheelRef = useRef<boolean>(false);
    const [zoom, setZoom] = useState<number>(1);
    const shadowRef = useRef<HTMLDivElement>(null);
    const anchorRef = useRef<[number, number]>([0, 0]);

    function doZoom(zoomLevel: number, e?: WheelEvent<HTMLDivElement>) {
        setZoom(zoomLevel);
        if (!mapRef.current || !poiRef.current || !boundRef.current) return;

        mapRef.current.style.height = poiRef.current.style.height = `${
            zoomLevel * 100
        }%`;

        const { left, top } = mapRef.current.getBoundingClientRect();
        const {
            left: offsetX,
            top: offsetY,
            width,
            height,
        } = boundRef.current.getBoundingClientRect();
        let newLeft, newTop;
        if (!e) {
            newLeft = -(zoomLevel / MAX_ZOOM) * width;
            console.log(newLeft);
            newTop = -(zoomLevel / MAX_ZOOM) * height;
        } else {
            if (e.deltaY < 0) {
                newLeft = Math.round(
                    (left - e.clientX) / (1 - FACTOR / zoomLevel) + width / 2
                );
                newTop = Math.round(
                    (top - e.clientY) / (1 - FACTOR / zoomLevel) + height / 2
                );
            } else {
                newLeft = left - offsetX + (width * FACTOR) / 2;
                newTop = top - offsetY + (height * FACTOR) / 2;
            }
        }
        if (newLeft > 0) {
            newLeft = 0;
        } else if (newLeft < -width * (zoomLevel - 1)) {
            newLeft = -width * (zoomLevel - 1);
        }
        if (newTop > 0) {
            newTop = 0;
        } else if (newTop < -height * (zoomLevel - 1)) {
            newTop = -height * (zoomLevel - 1);
        }
        mapRef.current.style.left = poiRef.current.style.left = `${newLeft}px`;
        mapRef.current.style.top = poiRef.current.style.top = `${newTop}px`;
        setTimeout(() => {
            wheelRef.current = false;
        }, 300);
    }

    const processZoom = (e: WheelEvent<HTMLDivElement>) => {
        if (
            !mapRef.current ||
            !boundRef.current ||
            !poiRef.current ||
            wheelRef.current
        ) {
            return;
        }
        const newZoom = zoom + (e.deltaY < 0 ? FACTOR : -FACTOR);
        if (newZoom < MIN_ZOOM || newZoom > MAX_ZOOM) {
            return;
        }
        wheelRef.current = true;
        doZoom(newZoom, e);
    };

    const removeDrag = () => {
        if (!shadowRef.current || !mapRef.current || !poiRef.current) return;
        mapRef.current.style.transitionProperty =
            poiRef.current.style.transitionProperty = "";
        shadowRef.current.removeEventListener("mousemove", dragging);
    };

    const onDrag = (e: React.MouseEvent<HTMLDivElement>) => {
        e.preventDefault();
        if (
            !mapRef.current ||
            !anchorRef.current ||
            !poiRef.current ||
            !shadowRef.current
        )
            return;
        const { left, top } = mapRef.current.getBoundingClientRect();
        anchorRef.current = [e.clientX - left, e.clientY - top];
        mapRef.current.style.transitionProperty =
            poiRef.current.style.transitionProperty = "none";
        shadowRef.current.addEventListener("mousemove", dragging);
        shadowRef.current.addEventListener("mouseleave", removeDrag);
    };

    const offDrag = (e: React.MouseEvent<HTMLDivElement>) => {
        removeDrag();
    };

    const dragging = (e: MouseEvent) => {
        if (!mapRef.current || !boundRef.current || !poiRef.current) return;
        const {
            left: boundLeft,
            width,
            top: boundTop,
            height,
        } = boundRef.current.getBoundingClientRect();
        let newLeft = e.clientX - anchorRef.current[0] - boundLeft;
        let newTop = e.clientY - anchorRef.current[1] - boundTop;
        if (newLeft > 0) {
            newLeft = 0;
        } else if (newLeft < -width * (zoom - 1)) {
            newLeft = -width * (zoom - 1);
        }
        if (newTop >= 0) {
            newTop = 0;
        } else if (newTop < -height * (zoom - 1)) {
            newTop = -height * (zoom - 1);
        }
        mapRef.current.style.left = poiRef.current.style.left = `${newLeft}px`;
        mapRef.current.style.top = poiRef.current.style.top = `${newTop}px`;
    };

    return (
        <>
            <div
                ref={shadowRef}
                className="z-2 absolute aspect-41/19 max-sm:w-full sm:h-full cursor-grab shadow-[inset_0_0_100px_black,inset_0_0_50px_black]"
                onWheel={processZoom}
                onMouseDown={onDrag}
                onMouseUp={offDrag}
            >
                <POI poiRef={poiRef} />
            </div>
            <Zoom zoom={zoom} doZoom={doZoom} />
        </>
    );
};
