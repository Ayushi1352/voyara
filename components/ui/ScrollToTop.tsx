"use client";

import { Fragment, useEffect, useState, type ReactNode } from "react";

type Props = {
  children: ReactNode;
};

/**
 * Holds the page between the header and the footer (and the fade-in of its sections, passed in by the layout).
 * Every card of a kind opens one common details page, so a card is a normal Next.js link. A link to the page already
 * open (e.g. another service while on /services/service-details) would leave the screen as it is; such a click draws
 * the page again from the top instead. Links with a #hash, new-tab clicks and every other link are
 * left to Next.js.
 */
export const ScrollToTop = ({ children }: Props) => {
  const [round, setRound] = useState(0);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement) || link.target === "_blank") return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || url.search !== window.location.search || url.hash) return;
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "instant" });
      setRound((value) => value + 1);
    };
    // capture, so it runs before Next's own link handling
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return (
    <Fragment key={round}>
      {children}
    </Fragment>
  );
};
