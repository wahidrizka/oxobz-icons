import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const Star = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" d="m8.66 1.64 1.93 3.54 3.97.75-.14.73.14-.73 1.35.25-.95 1-2.77 2.93.52 4 .18 1.37-1.24-.6.32-.67-.32.68L8 13.16l-3.65 1.73-1.24.59.18-1.37.52-4-2.77-2.93-.95-1 1.35-.25 3.97-.75 1.93-3.54L8 .44zm-2.1 4.57-.18.32-.34.06-2.97.56 2.07 2.19.25.26-.05.35-.39 3 2.73-1.3.32-.15.32.15 2.73 1.3-.4-3-.04-.35.25-.26 2.07-2.2-2.97-.55-.34-.06-.18-.32L8 3.57z"></path>
        </svg>
    ),
);

Star.displayName = 'Star';
