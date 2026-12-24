import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const InformationFill = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M7.75 7a1 1 0 0 1 1 1v4.25h-1.5V8.5h-1V7zM8 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2" clipRule="evenodd"></path>
        </svg>
    ),
);

InformationFill.displayName = 'InformationFill';
