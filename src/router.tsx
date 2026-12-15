import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import { installRouteAssetRecovery } from "./lib/route-asset-recovery";

installRouteAssetRecovery();

function RouteLoading() {
  return (
    <div className="shell flex min-h-48 items-center justify-center py-12" role="status" aria-live="polite">
      <span className="text-sm font-medium text-muted-foreground">Loading page…</span>
    </div>
  );
}

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreload: "intent",
    defaultPreloadStaleTime: 0,
    defaultPendingComponent: RouteLoading,
    defaultPendingMs: 150,
    defaultPendingMinMs: 0,
  });

  return router;
};
