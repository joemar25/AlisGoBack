import Link from "next/link";
import type { ReactNode } from "react";
import { demo } from "../lib/demo";
import { photoCredits } from "../lib/listings";

export const sourceUrl = "https://github.com/joemar25/AlisGoBack";

export function SiteHeader({ children }: { children: ReactNode }) {
  return (
    <header className="site-header">
      <div className="wrap">
        <Link className="logo" href="/">
          <span>Alis.</span>Go
        </Link>
        {children}
      </div>
    </header>
  );
}

/** The disclaimer shown at the top of every page. */
export function DemoBanner() {
  return (
    <aside className="demo-banner" aria-label="Disclaimer">
      <p>
        <strong>{demo.label}</strong> {demo.disclaimer}
      </p>
    </aside>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p className="logo">
          <span>Alis.</span>Go
        </p>
        <p>A sample site for frontend and Phantom wallet practice.</p>
        <a href={sourceUrl}>View the source on GitHub</a>
        <details className="credits">
          <summary>Photo credits</summary>
          <ul>
            {photoCredits.map((photo) => (
              <li key={photo.id}>
                <a href={photo.source}>{photo.title}</a> by {photo.author},{" "}
                <a href={photo.licenceUrl}>{photo.licence}</a>
              </li>
            ))}
          </ul>
          <p>These photos were resized and are cropped to fit.</p>
        </details>
      </div>
    </footer>
  );
}
