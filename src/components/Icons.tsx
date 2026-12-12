export type IconProps = {
  size?: number;
  className?: string;
};

export function ArrowUpRight({ size = 14, className }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path d="M4 12L12 4M12 4H5.5M12 4V10.5" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function ArrowRight({ size = 16, className }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 20 12"
      fill="none"
      aria-hidden="true"
    >
      <path d="M0 6h18M13 1l5 5-5 5" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function ArrowLeft({ size = 16, className }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 20 12"
      fill="none"
      aria-hidden="true"
    >
      <path d="M20 6H2M7 1L2 6l5 5" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function Check({ size = 14, className }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path d="M2.5 8.5L6 12l7.5-8" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function Plus({ size = 12, className }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
    >
      <path d="M6 0v12M0 6h12" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function BrandMark({ size = 34, className }: IconProps) {
  return (
    <svg
      className={className}
      width={size * 0.88}
      height={size}
      viewBox="0 0 30 34"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2.2 32V14.2C2.2 7.02 7.93 1.6 15 1.6s12.8 5.42 12.8 12.6V32"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M8.6 32V15.1a6.4 6.4 0 0 1 12.8 0V32"
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.55"
      />
      <circle cx="15" cy="12.6" r="2.4" fill="currentColor" />
      <path d="M15 32V23.6" stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
    </svg>
  );
}

export function Phone({ size = 16, className }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5.4 2.2 3.2 2.9c-.7.2-1.1.9-1 1.6.4 2.4 1.5 4.6 3.2 6.3 1.7 1.7 3.9 2.8 6.3 3.2.7.1 1.4-.3 1.6-1l.7-2.2c.2-.6-.1-1.2-.7-1.4l-2-.6c-.5-.1-1 .1-1.2.5l-.5.8a10.4 10.4 0 0 1-3.4-3.4l.8-.5c.4-.2.6-.7.5-1.2l-.6-2c-.1-.6-.7-.9-1.3-.7Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Asterisk({ size = 14, className }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path d="M8 1v14M1.9 4.5l12.2 7M14.1 4.5L1.9 11.5" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

export function Instagram({ size = 16, className }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="3.2"
        y="3.2"
        width="17.6"
        height="17.6"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="12" cy="12" r="4.1" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17.2" cy="6.8" r="1.15" fill="currentColor" />
    </svg>
  );
}

export function YouTube({ size = 16, className }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="2.4"
        y="5.4"
        width="19.2"
        height="13.2"
        rx="4"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path d="M10.3 9.2v5.6l4.7-2.8-4.7-2.8Z" fill="currentColor" />
    </svg>
  );
}
