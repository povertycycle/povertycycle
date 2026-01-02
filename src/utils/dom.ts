export const EASING_EQUATIONS = {
    linear(t: number) {
        return t;
    },
    easeInOutQuad(t: number) {
        return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
    },
    easeInOutCubic(t: number) {
        return t < 0.5
            ? 4 * t * t * t
            : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
    },
    easeInOutSine(t: number) {
        return -0.5 * (Math.cos(Math.PI * t) - 1);
    },
    easeOutCubic(t: number) {
        const t1 = t - 1;
        return t1 * t1 * t1 + 1;
    },
};

export function scrollDom(
    elem: HTMLElement | null,
    scrollPos: number,
    duration: number,
    easeFunction: (t: number) => number = EASING_EQUATIONS.easeInOutQuad
) {
    if (!elem) return;

    const startPos = elem.scrollTop;
    const distance = scrollPos - startPos;
    let zero: number;
    requestAnimationFrame(firstFrame);

    function firstFrame(timestamp: DOMHighResTimeStamp) {
        zero = timestamp;
        animate(timestamp);
    }

    function animate(timestamp: DOMHighResTimeStamp) {
        if (!elem) return;
        const value = (timestamp - zero) / duration;
        if (value < 1) {
            const easeD = easeFunction(value) * distance;
            const currDistance = easeD + startPos;

            elem.scrollTop = currDistance;
            requestAnimationFrame((t) => animate(t));
        } else elem.scrollTop = scrollPos;
    }
}
