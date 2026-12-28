import { wrap } from "svelte-spa-router/wrap";
import Loading from "./views/Loading.svelte";
import SongList from "./views/SongList.svelte";

export const routes = {
  "/": SongList,
  "/stages/:slug": SongList,
  "/categories/:slug": SongList,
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
