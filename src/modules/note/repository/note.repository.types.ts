import type { Note, SavedNote } from '../entity/note.entity.js';

export interface INoteRepository {
  createNote: (note: Note) => Promise<SavedNote>;
  getNoteById: (noteId: string, userId: string) => Promise<SavedNote | null>;
  getAllNotes: (userId: string) => Promise<SavedNote[]>;
}
