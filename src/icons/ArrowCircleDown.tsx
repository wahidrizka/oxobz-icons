import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const ArrowCircleDown = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="M8 14.5a6.5 6.5 0 1 1 0-13 6.5 6.5 0 0 1 0 13M16 8A8 8 0 1 0 0 8a8 8 0 0 0 16 0M8.75 9.44l2-2 1.06 1.06-3.28 3.28-.06.05a.75.75 0 0 1-1-.05L4.19 8.5l1.06-1.06 2 2V4.5h1.5z" clipRule="evenodd"></path>
        </svg>
    ),
);

ArrowCircleDown.displayName = 'ArrowCircleDown';
