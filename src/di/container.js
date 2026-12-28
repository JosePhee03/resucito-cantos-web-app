import { DatabaseConnection } from "../database";
import { SongRepository } from "../repositories";
import { LocationService } from "../services";
import { AppViewModel, SongListViewModel } from "../viewmodels";

const database = new DatabaseConnection();

// Repositories
export const songRepository = new SongRepository(database);

// Services
const locationService = new LocationService();

// Viewmodels
export const appViewModel = new AppViewModel(database, songRepository);
export const songListViewModel = new SongListViewModel(
  songRepository,
  locationService,
);
