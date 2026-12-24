import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const LogoGitlabMonochrome = forwardRef<SVGSVGElement, IconProps>(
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
            <g><path fill="currentColor" d="m15.53 6.69-.02-.06-2.12-5.53a.55.55 0 0 0-.55-.35.6.6 0 0 0-.32.12.6.6 0 0 0-.19.29L10.9 5.54H5.1L3.67 1.16a.56.56 0 0 0-1.05-.06L.49 6.63l-.02.05a3.94 3.94 0 0 0 1.3 4.55h.02l.02.02 3.22 2.42 1.6 1.2.98.74a.65.65 0 0 0 .79 0l.97-.73 1.6-1.21 3.25-2.43a3.94 3.94 0 0 0 1.3-4.55"></path></g>
        </svg>
    ),
);

LogoGitlabMonochrome.displayName = 'LogoGitlabMonochrome';
