import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const LockClosed = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" d="M8 1a3.5 3.5 0 0 1 3.5 3.5V6H14v6.5a2.5 2.5 0 0 1-2.5 2.5h-7l-.26-.01A2.5 2.5 0 0 1 2 12.5V6h2.5V4.5A3.5 3.5 0 0 1 8 1M3.5 12.5a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1v-5h-9zM8 2.5a2 2 0 0 0-2 2V6h4V4.5a2 2 0 0 0-2-2"></path>
        </svg>
    ),
);

LockClosed.displayName = 'LockClosed';
