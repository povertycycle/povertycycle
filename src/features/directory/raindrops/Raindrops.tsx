import { DepthContext } from "@/stores/depth";
import { useContext, useEffect, useState } from "react";
import styles from "./index.module.css";

interface DropletData {
    left: number;
    top: number;
    height: number;
    opacity: number;
    delay: number;
    duration: number;
    scale: number;
}
/**
 * Constants
 */
const START_DELAY = 5;

/**
 * Raindrop container
 */
export const Raindrops: React.FC = () => {
    const { dive } = useContext(DepthContext);

    return (
        <div className="absolute z-1 w-full h-full overflow-hidden mx-auto max-w-7xl">
            {Array.from({ length: !dive ? 24 : 0 }, (_, i: number) => (
                <Droplet key={i} />
            ))}
        </div>
    );
};

/**
 * Droplet component
 */
const Droplet: React.FC = () => {
    const [droplet, setDroplet] = useState<DropletData | null>(null);

    useEffect(() => {
        if (droplet === null) {
            const left = Math.round(Math.random() * 100);
            setDroplet({
                left,
                height: Math.round((Math.random() * 0.7 + 0.3) * 10) / 10,
                top: Math.random() * 5 + 55,
                opacity: 1 - Math.pow((left - 50) / 60, 2),
                delay: Math.random() * 5 + START_DELAY,
                duration: Math.random() + 0.5,
                scale: Math.random(),
            });
        }
    }, []);

    return (
        droplet && (
            <div
                className="absolute flex items-center justify-center"
                style={{
                    left: `${droplet.left}%`,
                    top: `${droplet.top}%`,
                    opacity: droplet.opacity,
                }}
            >
                <div
                    className={`absolute border border-rain-pale opacity-0 ${styles.raindrop}`}
                    style={{
                        height: `${droplet.height}rem`,
                        animationDelay: `${droplet.delay}s`,
                        animationDuration: `${droplet.duration}s`,
                        transform: `scaleY(${droplet.scale})`,
                    }}
                />
                <div
                    className={`absolute`}
                    style={{
                        transform: "perspective(100vh) rotateX(75deg)",
                    }}
                >
                    <div
                        className="opacity-0 border border-rain rounded-full w-12 h-12"
                        style={{
                            animationIterationCount: "infinite",
                            animationName:
                                styles[
                                    "ripple" +
                                        Math.ceil(droplet.duration * 3 - 1.5)
                                ],
                            animationDelay: `${
                                droplet.delay + droplet.duration - 0.15
                            }s`,
                            animationDuration: `${droplet.duration}s`,
                        }}
                    />
                </div>
            </div>
        )
    );
};

/**
 * Canvas animation
 */
// const START_DELAY = 5000;
// interface DropletData {
//     left: number;
//     height: number;
//     distance: number;
//     duration: number;
//     opacity: number;
//     rippleOn: false;
//     rippleSize: number;
// }

// export const Raindrops: React.FC = () => {
//     const canvasRef = useRef<HTMLCanvasElement>(null);
//     const animationId = useRef<number>();
//     const { dive } = useContext(DepthContext);

//     useEffect(() => {
//         if (canvasRef.current) {
//             canvasRef.current.width = window.innerWidth;
//             canvasRef.current.height = window.innerHeight;
//             const ctx = canvasRef.current.getContext("2d");

//             if (!ctx) return;

//             window.setTimeout(() => {
//                 animationId.current = animateRain(ctx, animationId);
//             }, START_DELAY);
//         }

//         return () => {
//             animationId.current !== undefined &&
//                 window.cancelAnimationFrame(animationId.current);
//         };
//     }, []);

//     return <canvas ref={canvasRef} className="absolute z-1 w-full h-full" />;
// };

// export function animateRain(
//     ctx: CanvasRenderingContext2D,
//     animRef: MutableRefObject<number | undefined>
// ) {
//     let zero: number;
//     const rainList = Array.from({ length: 24 }, (_) => generateRandomDroplet());

//     function firstFrame(timestamp: DOMHighResTimeStamp) {
//         zero = timestamp;
//         animate(timestamp);
//     }

//     function animate(timestamp: DOMHighResTimeStamp) {
//         const d = timestamp - zero;
//         ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
//         rainList.forEach(
//             ({ left, height, distance, duration, rippleOn, rippleSize }, i) => {
//                 const opacity =
//                     1 -
//                     Math.pow(((left / window.innerWidth) * 100 - 50) / 60, 2);
//                 const value = (d / duration) % 1;
//                 const easeD = value * distance;
//                 ctx.strokeStyle = `rgba(86,89,96,${opacity})`;
//                 ctx.beginPath();
//                 ctx.moveTo(left, easeD);
//                 ctx.lineTo(left, easeD + height);
//                 ctx.stroke();
//                 if (easeD + height >= distance) {
//                     rainList[i] = generateRandomDroplet();
//                 }

//                 if (rippleOn) {
//                     const easeRipple = value * rippleSize * 16;
//                     const o = Math.pow((1 - value) * opacity, 3);
//                     ctx.strokeStyle = `rgba(161,198,204,${o})`;
//                     ctx.beginPath();
//                     ctx.ellipse(
//                         left,
//                         distance + height,
//                         easeRipple / 4,
//                         easeRipple,
//                         Math.PI / 2,
//                         0,
//                         2 * Math.PI
//                     );
//                     ctx.stroke();
//                 }
//             }
//         );
//         animRef.current = requestAnimationFrame((t) => animate(t));
//     }
//     return requestAnimationFrame(firstFrame);
// }

// function generateRandomDroplet() {
//     return {
//         left: ((20 + Math.random() * 60) / 100) * window.innerWidth,
//         height: Math.floor((Math.random() * 0.7 + 0.3) * 24),
//         distance: ((Math.random() * 5 + 55) / 100) * window.innerHeight,
//         duration: (Math.random() + 0.5) * 750,
//         rippleOn: false,
//         rippleSize: Math.floor(1 + Math.random() * 3),
//     };
// }
