import { createContext, useContext, useEffect } from "react";

export const PageHeaderStateContext = createContext({ title: "Dashboard", subtitle: "" });
export const PageHeaderApiContext = createContext(null);

export function usePageHeaderState() {
  const header = useContext(PageHeaderStateContext);
  return { header };
}

export function usePageHeader({ title, subtitle = "" }) {
  const api = useContext(PageHeaderApiContext);
  useEffect(() => {
    api?.setHeader({ title, subtitle });
  }, [api, title, subtitle]);
}
