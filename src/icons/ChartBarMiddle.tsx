import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const ChartBarMiddle = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="M7.25 1h1.5v14h-1.5zM2 9h1.5v6H2zm12-3h-1.5v9H14z" clipRule="evenodd"></path>
        </svg>
    ),
);

ChartBarMiddle.displayName = 'ChartBarMiddle';
