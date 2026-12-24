import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const Cross = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="M3 1.94 1.94 3l5 5-5 5L3 14.06l5-5 5 5L14.06 13l-5-5 5-5L13 1.94l-5 5z" clipRule="evenodd"></path>
        </svg>
    ),
);

Cross.displayName = 'Cross';
