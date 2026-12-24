import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const Question = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="M14.5 8a6.5 6.5 0 1 0-13 0 6.5 6.5 0 0 0 13 0M8 16A8 8 0 1 1 8 0a8 8 0 0 1 0 16m1-5a1 1 0 1 1-2 0 1 1 0 0 1 2 0M8 5.25a1 1 0 0 1 .23 1.97l-.09.02c-.44.06-.89.44-.89 1.01v1h1.5v-.62a2.5 2.5 0 1 0-3-3.45l-.33.68 1.35.64.33-.68a1 1 0 0 1 .9-.57" clipRule="evenodd"></path>
        </svg>
    ),
);

Question.displayName = 'Question';
