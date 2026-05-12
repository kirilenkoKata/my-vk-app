import { Note } from '../types/Note';

const STORAGE_KEY = 'notes';

class NotesStore {
  private notes: Note[] = [];

  constructor() {
    this.loadNotes();
  }

  private loadNotes() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        this.notes = JSON.parse(stored);
      } catch (error) {
        console.error('Ошибка загрузки заметок:', error);
        this.notes = [];
      }
    }
  }

  private saveNotes() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.notes));
  }

  getAllNotes(): Note[] {
    return [...this.notes].sort((a, b) => b.date.localeCompare(a.date));
  }

  getNoteById(id: number): Note | undefined {
    return this.notes.find(note => note.id === id);
  }

  addNote(title: string, text: string): Note {
    const newNote: Note = {
      id: Date.now(),
      title: title,
      text: text,
      date: new Date().toISOString(),
      isFavorite: false,
    };
    this.notes.unshift(newNote);
    this.saveNotes();
    return newNote;
  }

  updateNote(id: number, title: string, text: string): boolean {
    const index = this.notes.findIndex(note => note.id === id);
    if (index === -1) return false;
    
    this.notes[index] = {
      ...this.notes[index],
      title: title,
      text: text,
      date: new Date().toISOString(),
    };
    this.saveNotes();
    return true;
  }

  deleteNote(id: number): boolean {
    const initialLength = this.notes.length;
    this.notes = this.notes.filter(note => note.id !== id);
    if (this.notes.length !== initialLength) {
      this.saveNotes();
      return true;
    }
    return false;
  }

  toggleFavorite(id: number): boolean {
    const index = this.notes.findIndex(note => note.id === id);
    if (index === -1) return false;
    
    this.notes[index] = {
      ...this.notes[index],
      isFavorite: !this.notes[index].isFavorite,
    };
    this.saveNotes();
    return true;
  }

  getFavorites(): Note[] {
    return this.notes.filter(note => note.isFavorite);
  }
}

export const notesStore = new NotesStore();