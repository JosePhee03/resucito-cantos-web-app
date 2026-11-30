import DatabaseConnection from "../database/connection";
import SongRepository from "../repositories/song_repository.js";
import LocationService from "../services/location_service";
import { AppViewModel, SongListViewModel } from "../viewmodels";

const database = new DatabaseConnection();

// Repositories
export const songRepository = new SongRepository(database);

// Services
const locationService = new LocationService();

// Viewmodels
export const appViewModel = new AppViewModel(database);
export const songListViewModel = new SongListViewModel(
  songRepository,
  locationService,
);
