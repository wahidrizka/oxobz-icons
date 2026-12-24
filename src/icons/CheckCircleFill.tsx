import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const CheckCircleFill = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-8.97 3.03L12.06 6 11 4.94l-4.5 4.5L5 7.94 3.94 9l2.03 2.03c.3.3.77.3 1.06 0" clipRule="evenodd"></path>
        </svg>
    ),
);

CheckCircleFill.displayName = 'CheckCircleFill';
