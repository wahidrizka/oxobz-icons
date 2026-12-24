import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const ArrowRight = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="m9 14.31 5.6-5.6a1 1 0 0 0 0-1.42L9 1.7 7.94 2.75l4.5 4.5H1v1.5h11.44l-4.5 4.5z" clipRule="evenodd"></path>
        </svg>
    ),
);

ArrowRight.displayName = 'ArrowRight';
