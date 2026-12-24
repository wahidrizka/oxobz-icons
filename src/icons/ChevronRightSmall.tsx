import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const ChevronRightSmall = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" d="M10.1 7.3a1 1 0 0 1 0 1.4l-3.35 3.36L5.69 11l3-3-3-3 1.06-1.06z"></path>
        </svg>
    ),
);

ChevronRightSmall.displayName = 'ChevronRightSmall';
