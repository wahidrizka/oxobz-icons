import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const Check = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" d="m15.56 4-9.32 9.32c-.69.69-1.8.69-2.48 0L.44 10 1.5 8.94l3.32 3.32c.1.1.26.1.36 0l9.32-9.32z"></path>
        </svg>
    ),
);

Check.displayName = 'Check';
