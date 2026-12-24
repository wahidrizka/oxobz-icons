import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const RefreshClockwise = forwardRef<SVGSVGElement, IconProps>(
    ({ size = 16, color = 'currentColor', style, ...props }, ref) => (
        <svg
            ref={ref}
            viewBox="0 0 16 16"
            height={size}
            width={size}
            data-slot="oxobz-icon"
            data-glyph="circular"
            style={{ color: color === 'currentColor' ? 'currentColor' : `var(--ds-${color})`, ...style }}
            {...props}
        >
            <path fill="currentColor" fillRule="evenodd" d="M1.5 10.6V13H0V8.83c0-.42.34-.75.75-.75h4.18v1.5h-2.2a5.5 5.5 0 0 0 10.1 1.06l.36-.66 1.31.72-.36.66A7 7 0 0 1 1.5 10.6m13-5.2a7 7 0 0 0-12.66-.73l-.36.66 1.32.72.36-.66a5.5 5.5 0 0 1 10.11 1.03h-2.2v1.5h4.18c.41 0 .75-.33.75-.75V3h-1.5z" clipRule="evenodd"></path>
        </svg>
    ),
);

RefreshClockwise.displayName = 'RefreshClockwise';
