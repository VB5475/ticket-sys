import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { NotificationProvider } from "./context/NotificationContext.jsx";
import { PageHeaderProvider } from "./context/PageHeaderContext.jsx";
import { SessionProvider } from "./context/SessionContext.jsx";
import { TicketStoreProvider } from "./context/TicketStore.jsx";
import ToastHost from "./components/ui/ToastHost.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <NotificationProvider>
        <SessionProvider>
          <TicketStoreProvider>
            <PageHeaderProvider>
              <App />
              <ToastHost />
            </PageHeaderProvider>
          </TicketStoreProvider>
        </SessionProvider>
      </NotificationProvider>
    </BrowserRouter>
  </StrictMode>,
);
