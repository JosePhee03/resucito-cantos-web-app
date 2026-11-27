import { NotFound, SongCreate, SongDetail, SongList } from "./views";

export const routes = {
  "/": SongList,
  "/songs/:id": SongDetail,
  "/create": SongCreate,
  "*": NotFound,
};
