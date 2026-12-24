import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const FloppyDisk = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="M4.5 16h-1l-.26-.01A2.5 2.5 0 0 1 1 13.5V0h8.65l.17.01a1 1 0 0 1 .45.2l4.35 3.49a1 1 0 0 1 .38.78v9.02a2.5 2.5 0 0 1-2.5 2.5h-8m0-1.5h-1a1 1 0 0 1-1-1v-12H5V4h1.5V1.5h2.97l4.03 3.22v8.78a1 1 0 0 1-1 1h-1V11a1 1 0 0 0-1-1h-5a1 1 0 0 0-1 1zm1.5 0h4v-3H6z" clipRule="evenodd"></path>
        </svg>
    ),
);

FloppyDisk.displayName = 'FloppyDisk';
