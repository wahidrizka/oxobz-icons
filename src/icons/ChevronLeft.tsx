import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const ChevronLeft = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" d="M5.15 8.7a1 1 0 0 1 0-1.4l5.35-5.36L11.56 3l-5 5 5 5-1.06 1.06z"></path>
        </svg>
    ),
);

ChevronLeft.displayName = 'ChevronLeft';
