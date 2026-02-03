import Home from "./pages/Home";
import DocPage from "./pages/DocPage";
import NotFound from "./pages/NotFound";

export const routers = [
    {
      path: "/",
      name: 'home',
      element: <Home />,
    },
    {
      path: "/docs/:category/:page/:subpage",
      name: 'doc-subpage',
      element: <DocPage />,
    },
    {
      path: "/docs/:category/:page",
      name: 'doc-page',
      element: <DocPage />,
    },
    {
      path: "/docs/:category",
      name: 'doc-category',
      element: <DocPage />,
    },
    /* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */
    {
      path: "*",
      name: '404',
      element: <NotFound />,
    },
];

declare global {
  interface Window {
    __routers__: typeof routers;
  }
}

window.__routers__ = routers;