import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const EyeOff = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="m.75 2.56 13.5 12 .56.5 1-1.12-.56-.5-1.81-1.6 2.88-3.35V7.5l-3.2-3.72a6.75 6.75 0 0 0-9.53-.71L1.75 1.44l-.56-.5-1 1.12zm9.92 6.81 1.65 1.47L14.76 8l-2.78-3.23a5.25 5.25 0 0 0-7.25-.68l1.6 1.42a3 3 0 0 1 4.34 3.86M9.47 8.3a1.5 1.5 0 0 0-1.94-1.72zM2.54 6.5 1.24 8l2.78 3.23A5.25 5.25 0 0 0 9.9 12.7l.54 1.4a6.75 6.75 0 0 1-7.56-1.89l-3.2-3.72V7.5l1.72-2z" clipRule="evenodd"></path>
        </svg>
    ),
);

EyeOff.displayName = 'EyeOff';
