import { useEffect, useRef } from "react";
import {
    GAP,
    SIZE,
    TALENT_DATA,
    TALENTS_HEIGHT,
    TALENTS_WIDTH,
} from "../../constants";

interface BranchesProps {
    tree: number[];
}

export const Branches: React.FC<BranchesProps> = ({ tree }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        if (!canvasRef.current) return;
        const context = canvasRef.current.getContext("2d");
        if (!context) return;
        context.clearRect(0, 0, TALENTS_WIDTH, TALENTS_HEIGHT);

        const drawArrow = (
            x1: number,
            y1: number,
            x2: number,
            y2: number,
            active: boolean
        ) => {
            context.beginPath();
            context.moveTo(x1, y1);
            context.lineTo(x2, y2);
            context.strokeStyle = active ? "#E69A10" : "#5e5e5e";
            context.lineWidth = 2;
            context.stroke();

            const angle = Math.atan2(y2 - y1, x2 - x1);
            const arrowSize = 10;
            context.beginPath();
            context.moveTo(
                x2 - arrowSize * Math.cos(angle - Math.PI / 6),
                y2 - arrowSize * Math.sin(angle - Math.PI / 6)
            );
            context.lineTo(x2, y2);
            context.lineTo(
                x2 - arrowSize * Math.cos(angle + Math.PI / 6),
                y2 - arrowSize * Math.sin(angle + Math.PI / 6)
            );
            context.fillStyle = active ? "#E69A10" : "#5e5e5e";
            context.fill();
        };

        tree.forEach((id: number) => {
            const talent = TALENT_DATA[id];

            talent?.children?.forEach((child: string) => {
                const childTalent = TALENT_DATA[child];
                if (!childTalent) return;
                const dir =
                    Math.abs(talent.x - childTalent.x) < 1
                        ? 0
                        : talent.x - childTalent.x > 0
                        ? 1
                        : -1;
                const passivePad =
                    dir !== 0 && !childTalent.ability.active
                        ? (SIZE / 2) * (1 - Math.sin((45 * Math.PI) / 180))
                        : 0;
                drawArrow(
                    talent.x * (SIZE + GAP) + SIZE / 2,
                    talent.y * (SIZE + GAP) + SIZE / 2,
                    childTalent.x * (SIZE + GAP) +
                        SIZE / 2 +
                        dir * (SIZE / 2 - passivePad),
                    childTalent.y * (SIZE + GAP) + passivePad,
                    talent.experience > 0
                );
            });
        });
    }, []);

    return (
        <canvas ref={canvasRef} width={TALENTS_WIDTH} height={TALENTS_HEIGHT} />
    );
};
