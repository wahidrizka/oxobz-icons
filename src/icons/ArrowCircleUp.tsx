import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const ArrowCircleUp = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="M8 1.5a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13M0 8a8 8 0 1 0 16 0A8 8 0 0 0 0 8m7.25-1.44-2 2L4.19 7.5l3.28-3.28.06-.05a.75.75 0 0 1 1 .05l3.28 3.28-1.06 1.06-2-2v4.94h-1.5z" clipRule="evenodd"></path>
        </svg>
    ),
);

ArrowCircleUp.displayName = 'ArrowCircleUp';
