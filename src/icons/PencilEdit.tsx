import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const PencilEdit = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="M15.81 4.25 5.16 14.9c-.7.7-1.66 1.1-2.65 1.1H0v-2.5c0-1 .4-1.96 1.1-2.66L11.75.2zM1.5 14.5h1c.6 0 1.18-.24 1.6-.66l6.59-6.59-1.94-1.94-6.6 6.6c-.41.41-.65.99-.65 1.58zM9.81 4.25l1.94 1.94 1.94-1.94-1.94-1.94zM16 16v-1.5H9V16z" clipRule="evenodd"></path>
        </svg>
    ),
);

PencilEdit.displayName = 'PencilEdit';
