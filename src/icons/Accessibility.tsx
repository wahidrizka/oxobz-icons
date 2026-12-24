import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const Accessibility = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" d="M8 3a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3M4.67 6a2 2 0 0 1 1.98 2.3l-.22 1.43q-.15.73-.43 1.41L4.33 15.2l1.6.69 1.66-3.97c.14-.32.68-.32.82 0l1.67 3.97 1.59-.69L10 11.14q-.3-.68-.43-1.4l-.29-1.31A2 2 0 0 1 11.24 6H14V4.5H2V6z"></path>
        </svg>
    ),
);

Accessibility.displayName = 'Accessibility';
