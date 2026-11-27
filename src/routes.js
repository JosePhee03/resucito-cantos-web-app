import { wrap } from "svelte-spa-router/wrap";
import Loading from "./views/Loading.svelte";

export const routes = {
  "/": wrap({
    asyncComponent: () => import("./views/SongList.svelte"),
    loadingComponent: Loading,
  }),

  "/s/:id": wrap({
    asyncComponent: () => import("./views/SongDetail.svelte"),
    loadingComponent: Loading,
  }),

  "/create": wrap({
    asyncComponent: () => import("./views/SongCreate.svelte"),
    loadingComponent: Loading,
  }),

  "*": wrap({
    asyncComponent: () => import("./views/NotFound.svelte"),
    loadingComponent: Loading,
  }),
};
