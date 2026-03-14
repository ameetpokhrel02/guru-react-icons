import { forwardRef, ReactNode } from 'react';
import { IconProps } from '../types';

interface IconBaseProps extends IconProps {
  children: ReactNode;
  name: string;
}

export const IconBase = forwardRef<SVGSVGElement, IconBaseProps>(
  ({ color = 'currentColor', size = 24, strokeWidth = 2, viewBox = '0 0 24 24', children, name, ...props }, ref) => {
    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox={viewBox}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`guru guru-${name} ${props.className || ''}`}
        {...props}
      >
        {children}
      </svg>
    );
  }
);

IconBase.displayName = 'IconBase';
