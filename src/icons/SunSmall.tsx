import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const SunSmall = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="M7.25 3h1.5V1.25h-1.5zM10 8a2 2 0 1 0-4 0 2 2 0 0 0 4 0m-2 3.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7m-.75 3.25V13h1.5v1.75zm7.5-6H13v-1.5h1.75zM3 8.75v-1.5H1.25v1.5zm9.24-6.05 1.06 1.06-1.23 1.23L11 3.93zM5 12.07 3.93 11 2.7 12.24l1.06 1.06zM2.7 3.76 3.77 2.7l1.23 1.23L3.93 5zM12.08 11 11 12.07l1.23 1.23 1.06-1.06z" clipRule="evenodd"></path>
        </svg>
    ),
);

SunSmall.displayName = 'SunSmall';
