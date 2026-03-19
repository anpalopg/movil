import { Injectable } from '@angular/core';
import { Song } from '../models/song';

@Injectable({
  providedIn: 'root'
})
export class SongsService {
  private songs: Song[] = [
    { id: '1', titulo: 'Bohemian Rhapsody', artista: 'Queen', anio: 1975, precio: 1.29 },
    { id: '2', titulo: 'Hotel California', artista: 'Eagles', anio: 1976, precio: 1.29 },
    { id: '3', titulo: 'Imagine', artista: 'John Lennon', anio: 1971, precio: 0.99 },
    { id: '4', titulo: 'Billie Jean', artista: 'Michael Jackson', anio: 1982, precio: 1.19 },
    { id: '5', titulo: 'Like a Rolling Stone', artista: 'Bob Dylan', anio: 1965, precio: 0.99 },
    { id: '6', titulo: 'Smells Like Teen Spirit', artista: 'Nirvana', anio: 1991, precio: 1.29 },
    { id: '7', titulo: 'Hey Jude', artista: 'The Beatles', anio: 1968, precio: 1.09 },
    { id: '8', titulo: 'Wonderwall', artista: 'Oasis', anio: 1995, precio: 0.99 },
    { id: '9', titulo: 'Rolling in the Deep', artista: 'Adele', anio: 2010, precio: 1.29 },
    { id: '10', titulo: 'Shape of You', artista: 'Ed Sheeran', anio: 2017, precio: 1.29 },
    { id: '11', titulo: 'Blinding Lights', artista: 'The Weeknd', anio: 2019, precio: 1.29 },
    { id: '12', titulo: 'Viva La Vida', artista: 'Coldplay', anio: 2008, precio: 1.09 },
    { id: '13', titulo: 'Seven Nation Army', artista: 'The White Stripes', anio: 2003, precio: 0.99 },
    { id: '14', titulo: 'Hips Don’t Lie', artista: 'Shakira', anio: 2006, precio: 1.09 },
    { id: '15', titulo: 'Lose Yourself', artista: 'Eminem', anio: 2002, precio: 1.19 }
  ];

  getAll(): Song[] {
    return [...this.songs];
  }

  getById(id: string): Song | undefined {
    return this.songs.find(s => s.id === id);
  }

  create(song: Omit<Song, 'id'>): Song {
    const newSong: Song = {
      ...song,
      id: Date.now().toString()
    };
    this.songs.push(newSong);
    return newSong;
  }

  update(id: string, song: Partial<Omit<Song, 'id'>>): Song | null {
    const index = this.songs.findIndex(s => s.id === id);
    if (index === -1) return null;
    this.songs[index] = { ...this.songs[index], ...song };
    return this.songs[index];
  }

  delete(id: string): boolean {
    const index = this.songs.findIndex(s => s.id === id);
    if (index === -1) return false;
    this.songs.splice(index, 1);
    return true;
  }
}
