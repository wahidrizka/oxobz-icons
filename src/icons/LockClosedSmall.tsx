import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const LockClosedSmall = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" d="M8 3a3 3 0 0 1 3 3v1h1v4.5c0 .83-.67 1.5-1.5 1.5h-5A1.5 1.5 0 0 1 4 11.5V7h1V6a3 3 0 0 1 3-3m0 1.5c-.83 0-1.5.67-1.5 1.5v1h3V6c0-.83-.67-1.5-1.5-1.5"></path>
        </svg>
    ),
);

LockClosedSmall.displayName = 'LockClosedSmall';
