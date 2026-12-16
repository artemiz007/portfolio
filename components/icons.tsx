type IconProps = {
  className?: string;
};

function iconClass(className?: string) {
  return className ? `icon ${className}` : "icon";
}

export function ArrowRight({ className }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={iconClass(className)}>
      <path d="M4 10h11.5M11 5.5 15.5 10 11 14.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowDown({ className }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={iconClass(className)}>
      <path d="M10 4v11.5M5.5 11 10 15.5 14.5 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowUpRight({ className }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={iconClass(className)}>
      <path d="M6 14 14 6M7 6h7v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconDesktop({ className }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={iconClass(className)}>
      <rect x="2.75" y="3.5" width="14.5" height="10" rx="1.75" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7 16.5h6M10 13.5v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function IconMobile({ className }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={iconClass(className)}>
      <rect x="5.75" y="2.5" width="8.5" height="15" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 14.75h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function IconCheck({ className }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={iconClass(className)}>
      <path d="m4.5 10.5 3.5 3.5 7.5-8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconBrand({ className }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={iconClass(className)}>
      <rect x="2.75" y="2.75" width="8.5" height="8.5" rx="1" stroke="currentColor" strokeWidth="1.5" />
      <rect x="8.75" y="8.75" width="8.5" height="8.5" rx="1" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function IconWorkflow({ className }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={iconClass(className)}>
      <circle cx="4.5" cy="5" r="1.9" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="15.5" cy="5" r="1.9" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="10" cy="15" r="1.9" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6.4 5h7.2M5.5 6.7l3.2 6.6M14.5 6.7l-3.2 6.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function IconCode({ className }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={iconClass(className)}>
      <path d="m7 6-4 4 4 4M13 6l4 4-4 4M11.5 4.5l-3 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
