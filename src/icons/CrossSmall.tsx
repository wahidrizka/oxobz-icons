import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const CrossSmall = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" d="M11.56 5.5 9.06 8l2.5 2.5-1.06 1.06L8 9.06l-2.5 2.5-1.06-1.06L6.94 8l-2.5-2.5L5.5 4.44 8 6.94l2.5-2.5z"></path>
        </svg>
    ),
);

CrossSmall.displayName = 'CrossSmall';
