import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const Download = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="M7.25 1h1.5v7.69l2.5-2.5 1.06 1.06-3.6 3.6a1 1 0 0 1-1.34.07l-.08-.07-3.6-3.6 1.06-1.06 2.5 2.5zM1 14a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8.5h-1.5v5h-11v-5H1z" clipRule="evenodd"></path>
        </svg>
    ),
);

Download.displayName = 'Download';
