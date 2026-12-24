import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const ArrowCrossed = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="M12.44 2.5H10V1h4a1 1 0 0 1 1 1v4h-1.5V3.56L2 15.06.94 14z" clipRule="evenodd"></path><path fill="currentColor" fillRule="evenodd" d="m6 7.06-.53-.53-4-4L.94 2 2 .94l.53.53 4 4 .53.53zm7.5 5.38-2.97-2.97-.53-.53L8.94 10l.53.53 2.97 2.97H10V15h4a1 1 0 0 0 1-1v-4h-1.5z" clipRule="evenodd"></path>
        </svg>
    ),
);

ArrowCrossed.displayName = 'ArrowCrossed';
