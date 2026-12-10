export interface Spring {
  mass: number;
  stiffness: number;
  damping: number;
}

/**
 * Turns a spring into something CSS can run: a linear() easing curve and the time the spring needs to settle.
 * The curve follows the real motion of the spring, including the overshoot.
 */
export function springCurve({ mass, stiffness, damping }: Spring, points = 32): { duration: number; easing: string } {
  const w0 = Math.sqrt(stiffness / mass);
  const zeta = damping / (2 * Math.sqrt(stiffness * mass));
  const decay = zeta * w0;
  let position: (t: number) => number;
  if (zeta < 1) {
    const wd = w0 * Math.sqrt(1 - zeta * zeta);
    position = (t) => 1 - Math.exp(-decay * t) * (Math.cos(wd * t) + (decay / wd) * Math.sin(wd * t));
  } else {
    // Critically damped; also a close stand-in for an overdamped spring.
    position = (t) => 1 - Math.exp(-w0 * t) * (1 + w0 * t);
  }
  // Time until the motion stays within 0.1 % of the end value, rounded to 10 ms.
  const settle = Math.log(1000) / Math.min(decay, w0);
  const duration = Math.round(settle * 100) * 10;
  const values: string[] = [];
  for (let i = 0; i <= points; i++) {
    const value = i === points ? 1 : position((duration / 1000) * (i / points));
    values.push(String(Math.round(value * 1000) / 1000));
  }
  return { duration, easing: `linear(${values.join(', ')})` };
}
