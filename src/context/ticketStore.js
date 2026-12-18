import { createContext, useContext } from "react";

export const TicketStoreContext = createContext(null);

export function useTicketStore() {
  return useContext(TicketStoreContext);
}
