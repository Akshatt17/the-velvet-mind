import { createContext, useContext } from "react";

export const PageArrivalContext = createContext(false);

/**
 * True once the visitor has moved between pages. Entrance animations meant for
 * the first load should be skipped then, or the page would slide in empty.
 */
export const usePageArrival = (): boolean => useContext(PageArrivalContext);
