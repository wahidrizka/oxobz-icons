import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const UserPlus = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="M6.25 1.5C7.22 1.5 8 2.28 8 3.25v.5c0 .97-.78 1.75-1.75 1.75h-.5C4.78 5.5 4 4.72 4 3.75v-.5c0-.97.78-1.75 1.75-1.75zm0 5.5C8.05 7 9.5 5.54 9.5 3.75v-.5C9.5 1.45 8.04 0 6.25 0h-.5A3.25 3.25 0 0 0 2.5 3.25v.5C2.5 5.55 3.96 7 5.75 7zm7.5-1.25V4h-1.5v1.75H10.5v1.5h1.75V9h1.5V7.25h1.75v-1.5zM6.17 9a6.3 6.3 0 0 1 5.76 3.69l.07.15V16H0v-3.16l.07-.15A6.3 6.3 0 0 1 5.83 9zm-.34 1.5a4.8 4.8 0 0 0-4.33 2.68v1.32h9v-1.32a4.8 4.8 0 0 0-4.33-2.68z" clipRule="evenodd"></path>
        </svg>
    ),
);

UserPlus.displayName = 'UserPlus';
