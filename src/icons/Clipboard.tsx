import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const Clipboard = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="M6.75 4h2.5a2 2 0 0 0 1.73-1h1.52v9.75c0 .97-.78 1.75-1.75 1.75h-5.5c-.97 0-1.75-.78-1.75-1.75V3h1.52a2 2 0 0 0 1.53.99zM4.81 1.5A2 2 0 0 1 6.75 0h2.5a2 2 0 0 1 1.94 1.5H14v11.25c0 1.8-1.46 3.25-3.25 3.25h-5.5A3.25 3.25 0 0 1 2 12.75V1.5zm4.44 1h-2.5a.5.5 0 0 1 0-1h2.5a.5.5 0 0 1 0 1" clipRule="evenodd"></path>
        </svg>
    ),
);

Clipboard.displayName = 'Clipboard';
