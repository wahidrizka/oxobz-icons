import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const ArrowUp = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="M8.7 1.4a1 1 0 0 0-1.33-.07l-.08.07L1.7 7l1.06 1.06 4.5-4.5V15h1.5V3.56l4.5 4.5L14.31 7z" clipRule="evenodd"></path>
        </svg>
    ),
);

ArrowUp.displayName = 'ArrowUp';
