import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const DeviceAlternateSmall = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="M12 5.25c0-.97-.78-1.75-1.75-1.75h-4.5C4.78 3.5 4 4.28 4 5.25v7.25h8zM13.5 14h-11V5.25C2.5 3.45 3.96 2 5.75 2h4.5c1.8 0 3.25 1.46 3.25 3.25zM5 5.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1V9H5zm6 6V10H8.5v1.5z" clipRule="evenodd"></path>
        </svg>
    ),
);

DeviceAlternateSmall.displayName = 'DeviceAlternateSmall';
