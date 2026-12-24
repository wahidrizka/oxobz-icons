import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const LockOpenSmall = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" d="M12 4.5c-.83 0-1.5.67-1.5 1.5v1H12v4.5c0 .83-.67 1.5-1.5 1.5h-5A1.5 1.5 0 0 1 4 11.5V7h5V6a3 3 0 1 1 6 0v1h-1.5V6c0-.83-.67-1.5-1.5-1.5"></path>
        </svg>
    ),
);

LockOpenSmall.displayName = 'LockOpenSmall';
