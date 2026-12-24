import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const LogoVercel = forwardRef<SVGSVGElement, IconProps>(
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
            <g><path fill="currentColor" fillRule="evenodd" d="m8 1 8 14H0z" clipRule="evenodd"></path></g>
        </svg>
    ),
);

LogoVercel.displayName = 'LogoVercel';
