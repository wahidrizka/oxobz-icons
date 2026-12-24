import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const ListFilter = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="M15 2v1.5H1V2zm-4 10v1.5H5V12zm2-3.5V7H3v1.5z" clipRule="evenodd"></path>
        </svg>
    ),
);

ListFilter.displayName = 'ListFilter';
