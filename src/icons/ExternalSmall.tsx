import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const ExternalSmall = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="M7 3H4.75C3.78 3 3 3.78 3 4.75v6.5c0 .97.78 1.75 1.75 1.75h6.5c.97 0 1.75-.78 1.75-1.75V9h-1.5v2.25q-.02.23-.25.25h-6.5a.25.25 0 0 1-.25-.25v-6.5c0-.14.11-.25.25-.25H7zm1.5 1.5h1.94L6.94 8 8 9.06l3.5-3.5V7.5H13V3.75a.75.75 0 0 0-.75-.75H8.5z" clipRule="evenodd"></path>
        </svg>
    ),
);

ExternalSmall.displayName = 'ExternalSmall';
