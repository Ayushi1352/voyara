/** Links to other sites open in a new tab; page, phone and e-mail links stay in this one */
export const external = (url: string) => (url.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

/** The slugs a [slug] page serves: the last part of its cards' links, each once (today every card links to the one common page) */
export const slugsOf = (items: { url: string }[] = []) => [...new Set(items.map((item) => item.url.split("/").pop() ?? ""))].filter(Boolean);

/** Whether a menu link belongs to the page being shown ("/services" is current on every service page too) */
export const isCurrent = (url: string, pathname: string) => (url === "/" ? pathname === "/" : pathname === url || pathname.startsWith(`${url}/`));
