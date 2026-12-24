import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const LogoBitbucketColor = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="#94C748" d="M0 4a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4z"></path>
<path fill="#101214" d="m11.9 7.84-.66 4.02a.44.44 0 0 1-.46.38H5.21a.44.44 0 0 1-.46-.38L3.59 4.7q-.04-.38.32-.4h8.17c.23 0 .36.16.32.4l-.32 1.88q-.06.4-.46.39H6.71q-.12 0-.1.13l.38 2.37q.03.1.12.1h1.77q.1 0 .11-.1l.28-1.71c.02-.22.17-.3.37-.3h1.93q.4.01.33.38"></path>
        </svg>
    ),
);

LogoBitbucketColor.displayName = 'LogoBitbucketColor';
