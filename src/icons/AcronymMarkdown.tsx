import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const AcronymMarkdown = forwardRef<SVGSVGElement, IconProps>(
    ({ size = 16, color = 'currentColor', style, ...props }, ref) => (
        <svg
            ref={ref}
            viewBox="0 0 22 16"
            height={size}
            width={size * 1.375}
            data-slot="oxobz-icon"
            style={{ color: color === 'currentColor' ? 'currentColor' : `var(--ds-${color})`, ...style }}
            {...props}
        >
            <path fill="currentColor" fillRule="evenodd" d="M1.25 12.5c0 .69.56 1.25 1.25 1.25h17c.69 0 1.25-.56 1.25-1.25v-9c0-.69-.56-1.25-1.25-1.25h-17c-.69 0-1.25.56-1.25 1.25zM19.5 15h-17A2.5 2.5 0 0 1 0 12.5v-9A2.5 2.5 0 0 1 2.5 1h17A2.5 2.5 0 0 1 22 3.5v9a2.5 2.5 0 0 1-2.5 2.5M4.69 4.5l.3.32L7 7.02l2.01-2.2.3-.32H11v7H9V7.8L7.74 9.18l-.74.8-.74-.8L5 7.8v3.7H3v-7zm10.31 6L12.5 8H15V4.5h2V8h2.5L17 10.5l-1 1z" clipRule="evenodd"></path>
        </svg>
    ),
);

AcronymMarkdown.displayName = 'AcronymMarkdown';
