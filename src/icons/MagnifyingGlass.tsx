import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const MagnifyingGlass = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="M6.5 1.5a5 5 0 1 1 0 10 5 5 0 0 1 0-10m5.1 9.04a6.5 6.5 0 1 0-1.06 1.06l3.96 3.96 1.06-1.06z" clipRule="evenodd"></path>
        </svg>
    ),
);

MagnifyingGlass.displayName = 'MagnifyingGlass';
