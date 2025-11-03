
import React from 'react';

const WandIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 4V2" />
    <path d="M15 10V8" />
    <path d="M12.5 6.5L14 5" />
    <path d="M6 22l3-3" />
    <path d="M17.5 8.5L19 7" />
    <path d="M20 21l2-2" />
    <path d="M2 6l3-3" />
    <path d="M7 19l-5-5" />
    <path d="M20 13h2" />
    <path d="M3 11H1" />
    <path d="M9 15c-1.7 1.7-4.3 1.7-6 0" />
    <path d="M15 9c1.7-1.7 4.3-1.7 6 0" />
  </svg>
);

export default WandIcon;
