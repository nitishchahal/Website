// import ReactDOM from "react-dom/client";
// import { BrowserRouter } from "react-router-dom";
// import { HelmetProvider } from "react-helmet-async";
// import React, { Suspense, lazy } from "react";

// const App = lazy(() => import("./App"));
// import "./index.css";

// const rootElement = document.getElementById("root");

// const app = (
//   <HelmetProvider>
//   <div className="overflow-x-hidden">
//   <BrowserRouter>
//   <Suspense fallback={null}>
//     <App />
//   </Suspense>
// </BrowserRouter>
// </div>
//   </HelmetProvider>
// );

// // ✅ IMPORTANT for react-snap
// if (rootElement.hasChildNodes()) {
//   ReactDOM.hydrateRoot(rootElement, app);
// } else {
//   ReactDOM.createRoot(rootElement).render(app);
// }



import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import React from "react";
import App from "./App"; // ⚡ CRITICAL FIX: Direct import prevents execution waterfalls
import "./index.css";

const rootElement = document.getElementById("root");

const app = (
  <HelmetProvider>
    <div className="overflow-x-hidden antialiased">
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </div>
  </HelmetProvider>
);

if (rootElement.hasChildNodes()) {
  ReactDOM.hydrateRoot(rootElement, app);
} else {
  ReactDOM.createRoot(rootElement).render(app);
}