import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const CrossCircleFill = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M4.44 5.5 5.5 4.44 8 6.94l2.5-2.5 1.06 1.06L9.06 8l2.5 2.5-1.06 1.06L8 9.06l-2.5 2.5-1.06-1.06L6.94 8z" clipRule="evenodd"></path>
        </svg>
    ),
);

CrossCircleFill.displayName = 'CrossCircleFill';
