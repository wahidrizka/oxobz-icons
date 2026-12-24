import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const RotateCounterClockwise = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="M7.96 1A7 7 0 0 1 15 8a7.04 7.04 0 0 1-12.73 4.11l-.44-.6 1.2-.89.45.6A5.54 5.54 0 0 0 13.5 8 5.53 5.53 0 0 0 2.64 6.5H6V8H.75A.75.75 0 0 1 0 7.25V2h1.5v3.23A7 7 0 0 1 7.96 1" clipRule="evenodd"></path>
        </svg>
    ),
);

RotateCounterClockwise.displayName = 'RotateCounterClockwise';
