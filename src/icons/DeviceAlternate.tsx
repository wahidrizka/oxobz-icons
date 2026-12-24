import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const DeviceAlternate = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="M13.5 3.25c0-.97-.78-1.75-1.75-1.75h-7.5c-.97 0-1.75.78-1.75 1.75V14.5h11zM15 16H1V3.25C1 1.45 2.46 0 4.25 0h7.5C13.55 0 15 1.46 15 3.25zM4 4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v6H4zm8 9v-1.5H9V13z" clipRule="evenodd"></path>
        </svg>
    ),
);

DeviceAlternate.displayName = 'DeviceAlternate';
