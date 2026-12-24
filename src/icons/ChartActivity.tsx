import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const ChartActivity = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" d="M4.57 1.86a1 1 0 0 1 1.87-.01l4.07 10.6 1.73-4.32.07-.14a1 1 0 0 1 .86-.49H16V9h-2.5l-2.07 5.19a1 1 0 0 1-1.86-.02L5.51 3.62 3.76 8.35a1 1 0 0 1-.93.65H0V7.5h2.48z"></path>
        </svg>
    ),
);

ChartActivity.displayName = 'ChartActivity';
