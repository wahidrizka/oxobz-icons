import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const BookOpen = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" d="M5 1c1.23 0 2.32.59 3 1.5A3.7 3.7 0 0 1 11 1h5v12.75h-5.26c-.6 0-1.17.24-1.59.66l-.62.62H7.47l-.62-.62c-.42-.42-1-.66-1.6-.66H0V1zM1.5 12.25h3.76c.7 0 1.4.2 1.99.57V4.75c0-1.24-1-2.25-2.25-2.25H1.5zm7.25.57q.91-.56 2-.57h3.75V2.5H11c-1.24 0-2.25 1-2.25 2.25z"></path>
        </svg>
    ),
);

BookOpen.displayName = 'BookOpen';
