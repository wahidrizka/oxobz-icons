import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const Plus = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="M7.25 14.5h1.5V8.75h5.75v-1.5H8.75V1.5h-1.5v5.75H1.5v1.5h5.75z" clipRule="evenodd"></path>
        </svg>
    ),
);

Plus.displayName = 'Plus';
