import { fontVariables } from "@/lib/fonts";
import { bodyStyle, siteMetadata } from "@/lib/site";
import "../globals.css";

export const metadata = siteMetadata;

export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontVariables}>
      <body style={{ ...bodyStyle, background: 'var(--linen)' }}>{children}</body>
    </html>
  );
}
