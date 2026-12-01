"use client";

import { useEffect } from "react";

/** Links to a section used to point at this address. Sends them to the same section of the full story. */
export default function OldSectionLinks({ ids, full }: { ids: string[]; full: string }) {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (ids.includes(id)) window.location.replace(`${full}#${id}`);
  }, [ids, full]);
  return null;
}
