import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const ChartPie = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="M14.46 8.75H8.25a1 1 0 0 1-1-1v-6.2a6.5 6.5 0 1 0 7.2 7.2m0-1.5a6.5 6.5 0 0 0-5.71-5.7v5.7zM0 8a8 8 0 1 0 16 0A8 8 0 0 0 0 8" clipRule="evenodd"></path>
        </svg>
    ),
);

ChartPie.displayName = 'ChartPie';
