import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const ChartBarPeak = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="M12.5 1H14v14h-1.5zM7.25 6h1.5v9h-1.5zM3.5 10H2v5h1.5z" clipRule="evenodd"></path>
        </svg>
    ),
);

ChartBarPeak.displayName = 'ChartBarPeak';
