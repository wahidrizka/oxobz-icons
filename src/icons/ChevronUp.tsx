import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const ChevronUp = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" d="M7.3 5.15a1 1 0 0 1 1.4 0l5.36 5.35L13 11.56l-5-5-5 5-1.06-1.06z"></path>
        </svg>
    ),
);

ChevronUp.displayName = 'ChevronUp';
