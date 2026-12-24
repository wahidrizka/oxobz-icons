import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const Eye = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="M13.12 3.8a6.75 6.75 0 0 0-10.24 0L-.32 7.5v.98l3.2 3.72a6.75 6.75 0 0 0 10.24 0l3.2-3.72V7.5zm-9.1.97a5.25 5.25 0 0 1 7.96 0L14.76 8l-2.78 3.23a5.25 5.25 0 0 1-7.96 0L1.24 8zM8 6.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6" clipRule="evenodd"></path>
        </svg>
    ),
);

Eye.displayName = 'Eye';
