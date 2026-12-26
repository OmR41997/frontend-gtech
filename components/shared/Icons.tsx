import type { ServiceIconKey, SocialLink } from "@/types/site";

interface IconProps {
  className?: string;
}

const baseIconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true as const,
};

export function PhoneIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg className={`shrink-0 ${className}`} {...baseIconProps}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}

export function DownloadIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg className={`shrink-0 ${className}`} {...baseIconProps}>
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 20h14" />
    </svg>
  );
}

export function ExternalLinkIcon({ className = "h-3.5 w-3.5" }: IconProps) {
  return (
    <svg className={`shrink-0 ${className}`} {...baseIconProps}>
      <path d="M14 5h5v5" />
      <path d="M10 14 19 5" />
      <path d="M19 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4" />
    </svg>
  );
}

export function ChevronDownIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg className={`shrink-0 ${className}`} {...baseIconProps}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function ChevronLeftIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={`shrink-0 ${className}`} {...baseIconProps}>
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

export function ChevronRightIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={`shrink-0 ${className}`} {...baseIconProps}>
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

export function ChevronUpIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={`shrink-0 ${className}`} {...baseIconProps}>
      <path d="m18 15-6-6-6 6" />
    </svg>
  );
}

export function MenuIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={`shrink-0 ${className}`} {...baseIconProps}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  );
}

export function CloseIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={`shrink-0 ${className}`} {...baseIconProps}>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

export function ArrowRightIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg className={`shrink-0 ${className}`} {...baseIconProps}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function GalleryIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={`shrink-0 ${className}`} {...baseIconProps}>
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <circle cx="8.5" cy="9.5" r="1.5" />
      <path d="m21 15.5-4.5-4.5a1.2 1.2 0 0 0-1.7 0L6 20" />
    </svg>
  );
}

export function CheckIcon({ className = "h-3.5 w-3.5" }: IconProps) {
  return (
    <svg className={`shrink-0 ${className}`} {...baseIconProps} strokeWidth={2.2}>
      <path d="m5 12 4.5 4.5L19 7" />
    </svg>
  );
}

export function EyeIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={`shrink-0 ${className}`} {...baseIconProps}>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function TargetIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={`shrink-0 ${className}`} {...baseIconProps}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function MapPinIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={`shrink-0 ${className}`} {...baseIconProps}>
      <path d="M21 10c0 6-9 12-9 12s-9-6-9-12a9 9 0 0 1 18 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export function ServiceIcon({
  iconKey,
  className = "h-8 w-8",
}: {
  iconKey: ServiceIconKey;
  className?: string;
}) {
  switch (iconKey) {
    case "web":
      return (
        <svg className={`shrink-0 ${className}`} {...baseIconProps}>
          <rect x="3" y="4" width="18" height="13" rx="2" />
          <path d="M3 8.5h18" />
          <path d="M8 20h8" />
          <path d="M12 17v3" />
        </svg>
      );
    case "software":
      return (
        <svg className={`shrink-0 ${className}`} {...baseIconProps}>
          <path d="m8 9-3 3 3 3" />
          <path d="m16 9 3 3-3 3" />
          <path d="m14 5-4 14" />
        </svg>
      );
    case "mobile":
      return (
        <svg className={`shrink-0 ${className}`} {...baseIconProps}>
          <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
          <path d="M10.5 18h3" />
        </svg>
      );
    case "seo":
      return (
        <svg className={`shrink-0 ${className}`} {...baseIconProps}>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4.2-4.2" />
          <path d="M8 12.5l2-2 1.8 1.8 2.7-3" />
        </svg>
      );
    case "sms":
      return (
        <svg className={`shrink-0 ${className}`} {...baseIconProps}>
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
        </svg>
      );
    case "hosting":
      return (
        <svg className={`shrink-0 ${className}`} {...baseIconProps}>
          <rect x="3" y="4" width="18" height="6" rx="1.5" />
          <rect x="3" y="14" width="18" height="6" rx="1.5" />
          <path d="M7 7h.01" />
          <path d="M7 17h.01" />
          <path d="M11 7h6" />
          <path d="M11 17h6" />
        </svg>
      );
  }
}

export function SocialIcon({
  id,
  className = "h-3.5 w-3.5",
}: {
  id: SocialLink["id"];
  className?: string;
}) {
  switch (id) {
    case "facebook":
      return (
        <svg className={`shrink-0 ${className}`} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M14 9h3V5h-3c-2.2 0-4 1.8-4 4v2H7v4h3v6h4v-6h3l1-4h-4V9c0-.6.4-1 1-1Z" />
        </svg>
      );
    case "twitter":
      return (
        <svg className={`shrink-0 ${className}`} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M22 5.9a8.3 8.3 0 0 1-2.4.7 4.1 4.1 0 0 0 1.8-2.3 8.2 8.2 0 0 1-2.6 1 4.1 4.1 0 0 0-7 3.7A11.7 11.7 0 0 1 3.4 4.7a4.1 4.1 0 0 0 1.3 5.5 4 4 0 0 1-1.9-.5v.1a4.1 4.1 0 0 0 3.3 4 4.2 4.2 0 0 1-1.8.1 4.1 4.1 0 0 0 3.8 2.8A8.3 8.3 0 0 1 2 18.4a11.7 11.7 0 0 0 6.3 1.8c7.5 0 11.7-6.3 11.7-11.7v-.5A8.4 8.4 0 0 0 22 5.9Z" />
        </svg>
      );
    case "google-plus":
      return (
        <svg className={`shrink-0 ${className}`} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M8.5 11v2.2h3.6c-.2 1-.9 2.9-3.6 2.9a4.1 4.1 0 0 1 0-8.2c1.2 0 2 .5 2.5 1l1.7-1.6A6.5 6.5 0 0 0 8.5 5.5a6.5 6.5 0 1 0 0 13c3.7 0 6.2-2.6 6.2-6.3 0-.4 0-.8-.1-1.2H8.5Zm11 0v-2h-1.8v2h-2v1.8h2v2h1.8v-2h2V11h-2Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg className={`shrink-0 ${className}`} {...baseIconProps}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "pinterest":
      return (
        <svg className={`shrink-0 ${className}`} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2.5a9.5 9.5 0 0 0-3.5 18.3c-.1-.8-.1-2 0-2.9l1.2-5s-.3-.6-.3-1.5c0-1.4.8-2.5 1.9-2.5.9 0 1.3.7 1.3 1.5 0 .9-.6 2.2-.9 3.5-.2 1 .5 1.9 1.6 1.9 1.9 0 3.3-2 3.3-4.8 0-2.5-1.8-4.2-4.4-4.2-3 0-4.7 2.2-4.7 4.5 0 .9.3 1.8.8 2.4.1.1.1.2.1.3l-.3 1.1c0 .2-.2.2-.4.1-1.2-.6-2-2.4-2-3.9 0-3.2 2.3-6.1 6.7-6.1 3.5 0 6.2 2.5 6.2 5.9 0 3.5-2.2 6.3-5.2 6.3-1 0-2-.5-2.3-1.1l-.6 2.4c-.2.9-.8 2-1.2 2.7a9.5 9.5 0 1 0 3.4-18.3Z" />
        </svg>
      );
  }
}
