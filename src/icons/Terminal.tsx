import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const Terminal = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="m1 2.69 4.6 4.6a1 1 0 0 1 0 1.42L1 13.3l-1.06-1.06L4.19 8-.06 3.75zM16 14v-1.5H8V14z" clipRule="evenodd"></path>
        </svg>
    ),
);

Terminal.displayName = 'Terminal';
