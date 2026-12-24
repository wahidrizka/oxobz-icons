import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const FolderPlus = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="M13.5 15h-11A2.5 2.5 0 0 1 0 12.5V1h6.17l.16.01a1 1 0 0 1 .44.19l1.46 1.1a1 1 0 0 0 .6.2H16v10a2.5 2.5 0 0 1-2.5 2.5m-11-1.5h11a1 1 0 0 0 1-1V4H8.83a2.5 2.5 0 0 1-1.5-.5L6 2.5H1.5v10a1 1 0 0 0 1 1M10.75 8v1.5h-2v2h-1.5v-2h-2V8h2V6h1.5v2z" clipRule="evenodd"></path>
        </svg>
    ),
);

FolderPlus.displayName = 'FolderPlus';
