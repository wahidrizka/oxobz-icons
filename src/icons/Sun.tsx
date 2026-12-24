import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const Sun = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="M7.25 2h1.5V0h-1.5zm-5.4.9L2.9 1.86l1.41 1.41-1.06 1.06zm11.24-1.05 1.06 1.06-1.41 1.41-1.06-1.06zM11.25 8a3.25 3.25 0 1 0-6.5 0 3.25 3.25 0 0 0 6.5 0M8 12.75a4.75 4.75 0 1 1 0-9.5 4.75 4.75 0 0 1 0 9.5m8-4h-2v-1.5h2zm-14 0v-1.5H0v1.5zm2.31 4-1.06-1.06-1.41 1.41 1.06 1.06zm8.44-1.06-1.06 1.06 1.41 1.41 1.06-1.06zM7.25 16v-2h1.5v2z" clipRule="evenodd"></path>
        </svg>
    ),
);

Sun.displayName = 'Sun';
