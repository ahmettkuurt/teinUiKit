export interface Spring {
    mass: number;
    stiffness: number;
    damping: number;
}
/**
 * Turns a spring into something CSS can run: a linear() easing curve and the time the spring needs to settle.
 * The curve follows the real motion of the spring, including the overshoot.
 */
export declare function springCurve({ mass, stiffness, damping }: Spring, points?: number): {
    duration: number;
    easing: string;
};
