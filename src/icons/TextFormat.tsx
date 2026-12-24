import { forwardRef } from 'react';
import type { IconProps } from '../types';

export const TextFormat = forwardRef<SVGSVGElement, IconProps>(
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
            <path fill="currentColor" fillRule="evenodd" d="m2.87 11-.65 2.21-.08.3H.57l.21-.72 3-10.25h1.44l3 10.25.2.71H6.87l-.08-.29L6.13 11zm.44-1.5h2.38L4.5 5.42zm10.94-1.33c0-.24-.08-.52-.28-.74-.19-.2-.55-.43-1.3-.43-.56 0-.86.13-1.04.26q-.26.2-.47.6l-1.32-.71c.18-.34.45-.77.92-1.11q.71-.53 1.9-.54c1.09 0 1.88.35 2.4.91.52.55.69 1.22.69 1.76v5.33h-1.5v-.4q-.68.38-1.75.4c-.72 0-1.4-.21-1.92-.65A2.4 2.4 0 0 1 9.75 11a2.76 2.76 0 0 1 2.75-2.75h1.75zm-3 2.83q.02.46.3.7.31.29.95.3c.8 0 1.23-.28 1.47-.52a2 2 0 0 0 .27-.35l.01-.01V9.75H12.5c-.7 0-1.25.59-1.25 1.25" clipRule="evenodd"></path>
        </svg>
    ),
);

TextFormat.displayName = 'TextFormat';
