import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const Calendar = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="M4 .5V2H.5v11.5A2.5 2.5 0 0 0 3 16h10a2.5 2.5 0 0 0 2.5-2.5V2H12V.5h-1.5V2h-5V.5zm9 14H3a1 1 0 0 1-1-1v-6h12v6a1 1 0 0 1-1 1M14 6H2V3.5h12z" clipRule="evenodd"></path>
        </svg>
    ),
);

Calendar.displayName = 'Calendar';
