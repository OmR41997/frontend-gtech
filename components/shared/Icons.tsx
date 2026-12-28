import type { ReactNode, SVGProps } from "react";
import type { ServiceIconKey, SocialLink } from "@/types/site";

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  /** Optional accessible label. When omitted, the icon is treated as decorative (`aria-hidden`). */
  title?: string;
  /** Optional pixel shortcut for equal width and height when not using Tailwind `h-* w-*` classes. */
  size?: number | string;
}

interface IconBaseProps extends IconProps {
  children: ReactNode;
  variant?: "stroke" | "solid";
  defaultClassName?: string;
  defaultStrokeWidth?: number;
}

/**
 * Shared zero-dependency React icon primitive.
 * Keeps geometry, accessibility, stroke weight, and sizing consistent across the app
 * without requiring third-party icon packages.
 */
export function IconBase({
  children,
  variant = "stroke",
  className,
  defaultClassName = "h-5 w-5",
  defaultStrokeWidth = 1.75,
  strokeWidth,
  size,
  title,
  viewBox = "0 0 24 24",
  width,
  height,
  ...rest
}: IconBaseProps) {
  const isDecorative = !title;
  const resolvedClassName = ["shrink-0", className ?? defaultClassName]
    .filter(Boolean)
    .join(" ");

  const visualProps =
    variant === "solid"
      ? { fill: "currentColor" }
      : {
          fill: "none",
          stroke: "currentColor",
          strokeWidth: strokeWidth ?? defaultStrokeWidth,
          strokeLinecap: "round" as const,
          strokeLinejoin: "round" as const,
        };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBox}
      width={size ?? width}
      height={size ?? height}
      className={resolvedClassName}
      aria-hidden={isDecorative ? true : undefined}
      role={isDecorative ? undefined : "img"}
      focusable="false"
      {...visualProps}
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}

interface IconConfig {
  displayName: string;
  defaultClassName?: string;
  defaultStrokeWidth?: number;
  variant?: "stroke" | "solid";
  nodes: ReactNode;
}

function createIcon({
  displayName,
  defaultClassName = "h-5 w-5",
  defaultStrokeWidth = 1.75,
  variant = "stroke",
  nodes,
}: IconConfig) {
  function IconComponent(props: IconProps) {
    return (
      <IconBase
        variant={variant}
        defaultClassName={defaultClassName}
        defaultStrokeWidth={defaultStrokeWidth}
        {...props}
      >
        {nodes}
      </IconBase>
    );
  }
  IconComponent.displayName = displayName;
  return IconComponent;
}

/* -------------------------------------------------------------------------- */
/*                               UI & Action Icons                            */
/* -------------------------------------------------------------------------- */

export const PhoneIcon = createIcon({
  displayName: "PhoneIcon",
  defaultClassName: "h-4 w-4",
  nodes: (
    <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
  ),
});

export const DownloadIcon = createIcon({
  displayName: "DownloadIcon",
  defaultClassName: "h-4 w-4",
  nodes: (
    <>
      <path d="M12 15V3" />
      <path d="m7 10 5 5 5-5" />
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    </>
  ),
});

export const ExternalLinkIcon = createIcon({
  displayName: "ExternalLinkIcon",
  defaultClassName: "h-3.5 w-3.5",
  nodes: (
    <>
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </>
  ),
});

export const ChevronDownIcon = createIcon({
  displayName: "ChevronDownIcon",
  defaultClassName: "h-4 w-4",
  defaultStrokeWidth: 2,
  nodes: <path d="m6 9 6 6 6-6" />,
});

export const ChevronLeftIcon = createIcon({
  displayName: "ChevronLeftIcon",
  defaultClassName: "h-5 w-5",
  defaultStrokeWidth: 2,
  nodes: <path d="m15 18-6-6 6-6" />,
});

export const ChevronRightIcon = createIcon({
  displayName: "ChevronRightIcon",
  defaultClassName: "h-5 w-5",
  defaultStrokeWidth: 2,
  nodes: <path d="m9 18 6-6-6-6" />,
});

export const ChevronUpIcon = createIcon({
  displayName: "ChevronUpIcon",
  defaultClassName: "h-5 w-5",
  defaultStrokeWidth: 2,
  nodes: <path d="m18 15-6-6-6 6" />,
});

export const MenuIcon = createIcon({
  displayName: "MenuIcon",
  defaultClassName: "h-5 w-5",
  defaultStrokeWidth: 2,
  nodes: (
    <>
      <path d="M4 6h16" />
      <path d="M4 12h16" />
      <path d="M4 18h16" />
    </>
  ),
});

export const CloseIcon = createIcon({
  displayName: "CloseIcon",
  defaultClassName: "h-5 w-5",
  defaultStrokeWidth: 2,
  nodes: (
    <>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </>
  ),
});

export const ArrowRightIcon = createIcon({
  displayName: "ArrowRightIcon",
  defaultClassName: "h-4 w-4",
  defaultStrokeWidth: 2,
  nodes: (
    <>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
});

export const ArrowUpRightIcon = createIcon({
  displayName: "ArrowUpRightIcon",
  defaultClassName: "h-4 w-4",
  defaultStrokeWidth: 2,
  nodes: (
    <>
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </>
  ),
});

export const GalleryIcon = createIcon({
  displayName: "GalleryIcon",
  defaultClassName: "h-5 w-5",
  nodes: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2.5" />
      <circle cx="9" cy="9" r="1.75" />
      <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
    </>
  ),
});

export const CheckIcon = createIcon({
  displayName: "CheckIcon",
  defaultClassName: "h-3.5 w-3.5",
  defaultStrokeWidth: 2.35,
  nodes: <path d="m5 12 4.5 4.5L19 7" />,
});

export const EyeIcon = createIcon({
  displayName: "EyeIcon",
  defaultClassName: "h-5 w-5",
  nodes: (
    <>
      <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
});

export const TargetIcon = createIcon({
  displayName: "TargetIcon",
  defaultClassName: "h-5 w-5",
  nodes: (
    <>
      <circle cx="12" cy="12" r="9.5" />
      <circle cx="12" cy="12" r="5.5" />
      <circle cx="12" cy="12" r="1.75" fill="currentColor" stroke="none" />
    </>
  ),
});

export const MapPinIcon = createIcon({
  displayName: "MapPinIcon",
  defaultClassName: "h-5 w-5",
  nodes: (
    <>
      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
});

export const ShieldCheckIcon = createIcon({
  displayName: "ShieldCheckIcon",
  defaultClassName: "h-5 w-5",
  nodes: (
    <>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
});

export const MailIcon = createIcon({
  displayName: "MailIcon",
  defaultClassName: "h-5 w-5",
  nodes: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
    </>
  ),
});

export const LayersIcon = createIcon({
  displayName: "LayersIcon",
  defaultClassName: "h-5 w-5",
  nodes: (
    <>
      <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
      <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />
      <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />
    </>
  ),
});

export const CpuIcon = createIcon({
  displayName: "CpuIcon",
  defaultClassName: "h-5 w-5",
  nodes: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <rect x="9" y="9" width="6" height="6" rx="1" />
      <path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2" />
    </>
  ),
});

export const GlobeIcon = createIcon({
  displayName: "GlobeIcon",
  defaultClassName: "h-5 w-5",
  nodes: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </>
  ),
});

export const SparklesIcon = createIcon({
  displayName: "SparklesIcon",
  defaultClassName: "h-4 w-4",
  nodes: (
    <>
      <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
      <path d="M20 3v4" />
      <path d="M22 5h-4" />
      <path d="M4 17v2" />
      <path d="M5 18H3" />
    </>
  ),
});

export const QuoteIcon = createIcon({
  displayName: "QuoteIcon",
  defaultClassName: "h-6 w-6",
  variant: "solid",
  nodes: (
    <path d="M10.4 6.5c.33 0 .6.27.6.6v2.1a.6.6 0 0 1-.56.6c-1.7.12-2.64 1.07-2.82 2.7H10a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H5.2a1 1 0 0 1-1-1v-4.1c0-4.3 2.38-6.9 6.2-6.9Zm9.4 0c.33 0 .6.27.6.6v2.1a.6.6 0 0 1-.56.6c-1.7.12-2.64 1.07-2.82 2.7H19.4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-4.8a1 1 0 0 1-1-1v-4.1c0-4.3 2.38-6.9 6.2-6.9Z" />
  ),
});

export const FileTextIcon = createIcon({
  displayName: "FileTextIcon",
  defaultClassName: "h-5 w-5",
  nodes: (
    <>
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M10 9H8" />
      <path d="M16 13H8" />
      <path d="M16 17H8" />
    </>
  ),
});

export const PenToolIcon = createIcon({
  displayName: "PenToolIcon",
  defaultClassName: "h-5 w-5",
  nodes: (
    <>
      <path d="M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z" />
      <path d="m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18" />
      <path d="m2.3 2.3 7.286 7.286" />
      <circle cx="11" cy="11" r="2" />
    </>
  ),
});

export const LayoutIcon = createIcon({
  displayName: "LayoutIcon",
  defaultClassName: "h-5 w-5",
  nodes: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18" />
      <path d="M9 21V9" />
    </>
  ),
});

export const CodeIcon = createIcon({
  displayName: "CodeIcon",
  defaultClassName: "h-5 w-5",
  nodes: (
    <>
      <path d="m16 18 6-6-6-6" />
      <path d="m8 6-6 6 6 6" />
    </>
  ),
});

/* -------------------------------------------------------------------------- */
/*                               Service Icons                                */
/* -------------------------------------------------------------------------- */

const SERVICE_ICON_NODES: Record<ServiceIconKey, ReactNode> = {
  web: (
    <>
      <rect x="2.5" y="3.5" width="19" height="13.5" rx="2" />
      <path d="M2.5 8h19" />
      <path d="M6 5.75h.01" />
      <path d="M8.5 5.75h.01" />
      <path d="M8 20.5h8" />
      <path d="M12 17v3.5" />
    </>
  ),
  software: (
    <>
      <path d="m8 8.5-4 3.5 4 3.5" />
      <path d="m16 8.5 4 3.5-4 3.5" />
      <path d="m13.5 5-3 14" />
    </>
  ),
  mobile: (
    <>
      <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
      <path d="M10 5.5h4" />
      <path d="M11 18.5h2" />
    </>
  ),
  seo: (
    <>
      <circle cx="10.5" cy="10.5" r="7" />
      <path d="m20.5 20.5-5-5" />
      <path d="M7.5 13v-2.2" />
      <path d="M10.5 13V8.8" />
      <path d="M13.5 13v-3.5" />
    </>
  ),
  sms: (
    <>
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <path d="M8.5 11.5h.01" strokeWidth={2.4} />
      <path d="M12 11.5h.01" strokeWidth={2.4} />
      <path d="M15.5 11.5h.01" strokeWidth={2.4} />
    </>
  ),
  hosting: (
    <>
      <rect x="2.5" y="3.5" width="19" height="7" rx="2" />
      <rect x="2.5" y="13.5" width="19" height="7" rx="2" />
      <path d="M6.5 7h.01" strokeWidth={2.4} />
      <path d="M6.5 17h.01" strokeWidth={2.4} />
      <path d="M10.5 7h7" />
      <path d="M10.5 17h7" />
    </>
  ),
};

export interface ServiceIconProps extends IconProps {
  iconKey: ServiceIconKey;
}

export function ServiceIcon({
  iconKey,
  className = "h-6 w-6",
  ...rest
}: ServiceIconProps) {
  return (
    <IconBase
      className={className}
      defaultClassName="h-6 w-6"
      defaultStrokeWidth={1.75}
      {...rest}
    >
      {SERVICE_ICON_NODES[iconKey]}
    </IconBase>
  );
}

/* -------------------------------------------------------------------------- */
/*                                Social Icons                                */
/*      All 5 use unified solid fills for balanced weight in the footer.      */
/* -------------------------------------------------------------------------- */

const SOCIAL_ICON_NODES: Record<SocialLink["id"], ReactNode> = {
  facebook: (
    <path d="M13.8 21.5v-8.4h2.85l.43-3.3H13.8V7.69c0-.95.26-1.6 1.63-1.6h1.74V3.14c-.3-.04-1.33-.14-2.53-.14-2.5 0-4.22 1.53-4.22 4.33V9.8H7.58v3.3h2.84v8.4h3.38Z" />
  ),
  twitter: (
    <path d="M22.16 5.95a8.4 8.4 0 0 1-2.42.66 4.22 4.22 0 0 0 1.85-2.33 8.44 8.44 0 0 1-2.67 1.02 4.21 4.21 0 0 0-7.17 3.84 11.95 11.95 0 0 1-8.68-4.4 4.21 4.21 0 0 0 1.3 5.62 4.18 4.18 0 0 1-1.91-.53v.05a4.21 4.21 0 0 0 3.38 4.13 4.23 4.23 0 0 1-1.9.07 4.21 4.21 0 0 0 3.93 2.92A8.45 8.45 0 0 1 2.5 19.01a11.92 11.92 0 0 0 6.45 1.89c7.74 0 11.98-6.41 11.98-11.98 0-.18 0-.36-.01-.54a8.56 8.56 0 0 0 2.1-2.18l-.86-.25Z" />
  ),
  "google-plus": (
    <path d="M8.6 10.7v2.45h3.95c-.26 1.28-1.35 3.1-3.95 3.1a4.25 4.25 0 1 1 0-8.5c1.19 0 2.02.48 2.54.96l1.82-1.76C11.82 5.9 10.37 5.25 8.6 5.25a6.75 6.75 0 1 0 0 13.5c3.9 0 6.5-2.74 6.5-6.6 0-.48-.05-.96-.14-1.45H8.6Zm11.75 0V8.5h-1.95v2.2h-2.2v1.95h2.2v2.2h1.95v-2.2h2.2V10.7h-2.2Z" />
  ),
  instagram: (
    <path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6Zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
  ),
  pinterest: (
    <path d="M12.017 2C6.486 2 2 6.485 2 12.017c0 4.242 2.636 7.868 6.357 9.335-.088-.792-.167-2.01.035-2.876.183-.782 1.18-4.996 1.18-4.996s-.3-.602-.3-1.491c0-1.396.81-2.438 1.818-2.438.857 0 1.272.643 1.272 1.415 0 .862-.549 2.15-.832 3.344-.237 1 .501 1.815 1.486 1.815 1.784 0 3.155-1.88 3.155-4.595 0-2.402-1.726-4.082-4.191-4.082-2.855 0-4.53 2.142-4.53 4.355 0 .863.332 1.788.747 2.291a.3.3 0 0 1 .069.288c-.076.316-.246 1-.279 1.14-.044.184-.146.223-.337.134-1.257-.585-2.043-2.421-2.043-3.896 0-3.173 2.305-6.086 6.647-6.086 3.49 0 6.202 2.487 6.202 5.811 0 3.467-2.186 6.258-5.221 6.258-1.02 0-1.978-.53-2.306-1.156l-.627 2.39c-.227.873-.84 1.968-1.251 2.635.942.291 1.944.448 2.982.448 5.532 0 10.017-4.485 10.017-10.017C22.034 6.485 17.549 2 12.017 2Z" />
  ),
};

export interface SocialIconProps extends IconProps {
  id: SocialLink["id"];
}

export function SocialIcon({
  id,
  className = "h-4 w-4",
  ...rest
}: SocialIconProps) {
  return (
    <IconBase
      variant="solid"
      className={className}
      defaultClassName="h-4 w-4"
      {...rest}
    >
      {SOCIAL_ICON_NODES[id]}
    </IconBase>
  );
}
