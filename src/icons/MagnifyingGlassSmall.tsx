import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const MagnifyingGlassSmall = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="M7 3.5a3.5 3.5 0 0 1 2.63 5.81l-.32.32A3.5 3.5 0 1 1 7 3.5m2.97 7.53a5 5 0 1 1 1.06-1.06l3.53 3.53-1.06 1.06z" clipRule="evenodd"></path>
        </svg>
    ),
);

MagnifyingGlassSmall.displayName = 'MagnifyingGlassSmall';
