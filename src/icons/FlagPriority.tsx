import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const FlagPriority = forwardRef<SVGSVGElement, IconProps>(
    ({ size = 16, color = 'currentColor', style, ...props }, ref) => (
        <svg
            ref={ref}
            viewBox="0 0 16 16"
            height={size}
            width={size}
            data-slot="oxobz-icon"
            style={{ color: color === 'currentColor' ? 'currentColor' : `var(--ds-${color})`, ...style }}
            {...props}
        >
            <path fill="currentColor" d="M1 0h1.74c2.51.08 4.6 1.35 6.41 2.5.96.6 1.82 1.16 2.68 1.58q1.26.65 2.42.67l.42 1.37-.02.01-.04.03-.13.09-.5.3q-.68.38-1.8.89A15 15 0 0 1 6.5 8.75c-1.88 0-2.86.47-3.37.93-.5.46-.63 1-.63 1.32v5H1zm1.5 8.27c.88-.62 2.17-1.02 4-1.02a13 13 0 0 0 5.59-1.42 10 10 0 0 1-.92-.4c-.95-.47-1.9-1.09-2.82-1.67C6.46 2.56 4.63 1.5 2.5 1.5z"></path>
        </svg>
    ),
);

FlagPriority.displayName = 'FlagPriority';
