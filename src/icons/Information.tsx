import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const Information = forwardRef<SVGSVGElement, IconProps>(
    ({ size = 16, color = 'currentColor', style, ...props }, ref) => (
        <svg
            ref={ref}
            viewBox="0 0 16 16"
            height={size}
            width={size}
            data-slot="oxobz-icon"
            data-glyph="circular"
            style={{ color: color === 'currentColor' ? 'currentColor' : `var(--ds-${color})`, ...style }}
            {...props}
        >
            <path fill="currentColor" fillRule="evenodd" d="M14.5 8a6.5 6.5 0 1 0-13 0 6.5 6.5 0 0 0 13 0M8 16A8 8 0 1 1 8 0a8 8 0 0 1 0 16m-.25-9a1 1 0 0 1 1 1v4.25h-1.5V8.5h-1V7zM8 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2" clipRule="evenodd"></path>
        </svg>
    ),
);

Information.displayName = 'Information';
