import React from 'react';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  bgColor?: 'dark' | 'darker';
}

export default function Section({ 
  children, 
  className = "", 
  id,
  bgColor = 'dark'
}: SectionProps) {
  
  const baseClasses = bgColor === 'darker' 
    ? "bg-zinc-950" 
    : "bg-zinc-900";

  return (
    <section 
      id={id}
      className={`${baseClasses} ${className}`}
    >
      <div className="max-w-7xl mx-auto">
        {children}
      </div>
    </section>
  );
}