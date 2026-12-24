import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const Code = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="M.4 7.3a1 1 0 0 0 0 1.4l4.35 4.36L5.81 12l-4-4 4-4-1.06-1.06zm15.2 0a1 1 0 0 1 0 1.4l-4.35 4.36L10.19 12l4-4-4-4 1.06-1.06z" clipRule="evenodd"></path>
        </svg>
    ),
);

Code.displayName = 'Code';
