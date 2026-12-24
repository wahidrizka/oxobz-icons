import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const LogoVercelCircle = forwardRef<SVGSVGElement, IconProps>(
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
            <g><path fill="currentColor" fillRule="evenodd" d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0M4.5 10.63h7L8 4.5z" clipRule="evenodd"></path></g>
        </svg>
    ),
);

LogoVercelCircle.displayName = 'LogoVercelCircle';
