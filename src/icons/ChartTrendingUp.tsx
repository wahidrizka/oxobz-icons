import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const ChartTrendingUp = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="M13.44 4.5h-3.37V3H15a1 1 0 0 1 1 1v4.92h-1.5V5.56l-5.3 5.3a1 1 0 0 1-1.4 0l-2.3-2.3-3.72 3.72-.53.53-1.06-1.06 4.6-4.6.08-.07a1 1 0 0 1 1.26 0l.08.07L8.5 9.44z" clipRule="evenodd"></path>
        </svg>
    ),
);

ChartTrendingUp.displayName = 'ChartTrendingUp';
