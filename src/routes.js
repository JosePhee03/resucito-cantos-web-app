import { NotFound, SongCreate, SongDetail, SongList } from "./view";

export const routes = {
  "/": SongList,
  "/songs/:id": SongDetail,
  "/create": SongCreate,
  "*": NotFound,
};
