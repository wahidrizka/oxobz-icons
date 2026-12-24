import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const LogoBitbucketMonochrome = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" clipRule="evenodd" d="M12 0a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4V4a4 4 0 0 1 4-4zM3.9 4.3c-.22 0-.35.16-.3.4l1.15 7.16q.07.37.46.38h5.57q.37-.01.46-.38l.66-4.02q.07-.37-.33-.38H9.64c-.2 0-.35.08-.37.3l-.28 1.71q-.02.1-.11.1H7.11q-.09 0-.12-.1L6.61 7.1q-.02-.13.1-.13h4.91q.4.01.46-.39l.32-1.88c.04-.24-.09-.4-.32-.4z"></path>
        </svg>
    ),
);

LogoBitbucketMonochrome.displayName = 'LogoBitbucketMonochrome';
