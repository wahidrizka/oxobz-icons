import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const Key = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="M10.5 1.5a4 4 0 1 1-.98 7.88l-.3-.09-.12-.04H7.25v3H5v2.25H1.5v-2.92l4.88-4.43.33-.3-.1-.43-.05-.22a4 4 0 0 1 3.94-4.7M6.38 7.15l-.5-.56zM10.5 11a5.5 5.5 0 1 0-5.44-4.68L.25 10.7l-.25.22V16h6.5v-2.25h2.25v-3h.11a6 6 0 0 0 1.64.25m0-4.5a1 1 0 1 0 0-2 1 1 0 0 0 0 2" clipRule="evenodd"></path>
        </svg>
    ),
);

Key.displayName = 'Key';
