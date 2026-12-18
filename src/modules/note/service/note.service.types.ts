import type { SavedNote } from '../entity/note.entity.js';
import type { NoteDto } from '../dto/note.dto.js';

export interface INoteService {
  createNote: (noteDto: NoteDto, userId: string) => Promise<SavedNote>;
  getAllNotes: (userId: string) => Promise<SavedNote[]>;
  getNoteById: (noteId: string, userId: string) => Promise<SavedNote | null>;
}
