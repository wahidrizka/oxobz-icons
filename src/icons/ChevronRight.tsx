import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const ChevronRight = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" d="M10.85 7.3a1 1 0 0 1 0 1.4L5.5 14.07 4.44 13l5-5-5-5L5.5 1.94z"></path>
        </svg>
    ),
);

ChevronRight.displayName = 'ChevronRight';
