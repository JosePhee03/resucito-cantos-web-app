import DatabaseConnection from "../database/connection";
import SongRepository from "../repositories/song_repository.js";
import { AppViewModel, SongListViewModel } from "../viewmodels";

const database = new DatabaseConnection();

export const songRepository = new SongRepository(database);

export const appViewModel = new AppViewModel(database);
export const songListViewModel = new SongListViewModel(songRepository);
