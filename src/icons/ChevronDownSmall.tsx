import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const ChevronDownSmall = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" d="M8.7 10.1a1 1 0 0 1-1.4 0L3.93 6.75 5 5.69l3 3 3-3 1.06 1.06z"></path>
        </svg>
    ),
);

ChevronDownSmall.displayName = 'ChevronDownSmall';
