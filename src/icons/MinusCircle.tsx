import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const MinusCircle = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="M8 1.5a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13M0 8a8 8 0 1 0 16 0A8 8 0 0 0 0 8m11.75.75v-1.5h-7.5v1.5z" clipRule="evenodd"></path>
        </svg>
    ),
);

MinusCircle.displayName = 'MinusCircle';
