import { useMemo, useState } from "react";
import { PageHeaderApiContext, PageHeaderStateContext } from "./pageHeader";

export function PageHeaderProvider({ children }) {
  const [header, setHeader] = useState({ title: "Dashboard", subtitle: "" });
  const api = useMemo(() => ({ setHeader }), []);
  return (
    <PageHeaderApiContext.Provider value={api}>
      <PageHeaderStateContext.Provider value={header}>{children}</PageHeaderStateContext.Provider>
    </PageHeaderApiContext.Provider>
  );
}
