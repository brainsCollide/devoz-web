"use client";

import { trackEvent } from "@/utils/gtag"; // pastikan path ini benar

export default function WaLink({
  href,
  children,
  className = "",
  label,
  category = "CTA",
  ...props
}) {
  const handleClick = () => {
    trackEvent("click_wa", category, label);
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className={className}
      {...props}
    >
      {children}
    </a>
  );
}