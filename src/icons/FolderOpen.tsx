import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const FolderOpen = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="M1 1v5H0l.75 6.78A2.5 2.5 0 0 0 3.24 15h9.52l.24-.01a2.5 2.5 0 0 0 2.25-2.21L16 6h-1V2.5H8.83a1 1 0 0 1-.6-.2L6.77 1.2a1 1 0 0 0-.44-.19L6.17 1zm12.5 5V4H8.83a2.5 2.5 0 0 1-1.5-.5L6 2.5H2.5V6zM3.24 13.5a1 1 0 0 1-1-.89L1.68 7.5h12.64l-.56 5.11a1 1 0 0 1-1 .89z" clipRule="evenodd"></path>
        </svg>
    ),
);

FolderOpen.displayName = 'FolderOpen';
