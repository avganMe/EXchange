
import React from 'react';

const TokenFactoryIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12.22 2h-4.44l-2 2-2-2-5.78 5.78 2 2-2 2v4.44l2 2-2 2 5.78 5.78 2-2 2 2h4.44l2-2 2 2 5.78-5.78-2-2 2-2v-4.44l-2-2 2-2L16.66 2l-2 2-2-2z"></path>
    <circle cx="12" cy="12" r="3"></circle>
  </svg>
);

export default TokenFactoryIcon;
