import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const FolderClosed = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="M2.5 15h11a2.5 2.5 0 0 0 2.5-2.5v-10H8.83a1 1 0 0 1-.6-.2L6.77 1.2a1 1 0 0 0-.44-.19L6.17 1H0v11.5A2.5 2.5 0 0 0 2.5 15m11-1.5h-11a1 1 0 0 1-1-1v-5h13v5a1 1 0 0 1-1 1m1-7.5h-13V2.5H6l1.33 1q.68.49 1.5.5h5.67z" clipRule="evenodd"></path>
        </svg>
    ),
);

FolderClosed.displayName = 'FolderClosed';
