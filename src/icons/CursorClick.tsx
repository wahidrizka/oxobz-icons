import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const CursorClick = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="M7 0v2H5.5V0zM2.47 3.53l1.06-1.06-1.5-1.5L.97 2.03zm2.32 2.23 3 8.25.68 1.84.73-1.82 1.07-2.7 3.2 3.2 1.06-1.06-3.2-3.2 2.7-1.07 1.82-.73-1.84-.68-8.25-3-1.51-.54zm6.86 2.77-1.53.61q-.7.29-.98.98l-.6 1.53-1.79-4.9zM2 7V5.5H0V7z" clipRule="evenodd"></path>
        </svg>
    ),
);

CursorClick.displayName = 'CursorClick';
