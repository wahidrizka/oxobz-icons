import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const ClockDashed = forwardRef<SVGSVGElement, IconProps>(
    ({ size = 16, color = 'currentColor', style, ...props }, ref) => (
        <svg
            ref={ref}
            viewBox="0 0 16 16"
            height={size}
            width={size}
            data-slot="oxobz-icon"
            data-glyph="circular"
            style={{ color: color === 'currentColor' ? 'currentColor' : `var(--ds-${color})`, ...style }}
            {...props}
        >
            <path fill="currentColor" fillRule="evenodd" d="M8.68 1.53a6.5 6.5 0 1 1-7.15 7.15l-1.49.15A8 8 0 1 0 8.84.04zm-7.15 5.8q.12-1.06.53-1.98L.7 4.74a8 8 0 0 0-.65 2.43zm1.21-3.15q.6-.83 1.44-1.44L3.3 1.53q-1.03.75-1.77 1.77zm2.61-2.12a7 7 0 0 1 1.97-.53L7.17.04Q5.87.2 4.74.7zM8.75 4h-1.5v3.88a1 1 0 0 0 .4.8l1.9 1.42.6.45.9-1.2-.6-.45-1.7-1.28z" clipRule="evenodd"></path>
        </svg>
    ),
);

ClockDashed.displayName = 'ClockDashed';
