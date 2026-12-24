import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const ArrowLeft = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="M1.4 7.3a1 1 0 0 0 0 1.4L7 14.32l1.06-1.06-4.5-4.5H15v-1.5H3.56l4.5-4.5L7 1.69z" clipRule="evenodd"></path>
        </svg>
    ),
);

ArrowLeft.displayName = 'ArrowLeft';
