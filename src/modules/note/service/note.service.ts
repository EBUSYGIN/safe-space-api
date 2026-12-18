import { inject, injectable } from 'inversify';
import type { ILog } from '../../../common/logger/logger.types.js';
import { DITypes } from '../../../DI.types.js';
import type { NoteDto } from '../dto/note.dto.js';
import { Note } from '../entity/note.entity.js';
import type { INoteRepository } from '../repository/note.repository.types.js';
import type { INoteService } from './note.service.types.js';

@injectable()
export class NoteService implements INoteService {
  constructor(
    @inject(DITypes.ILog) private logger: ILog,
    @inject(DITypes.INoteRepository) private noteRepository: INoteRepository,
  ) {}

  async createNote(noteDto: NoteDto, userId: string) {
    const newNote = new Note(
      noteDto.content,
      noteDto.title,
      new Date(noteDto.date),
      userId,
      noteDto.tags,
    );
    return this.noteRepository.createNote(newNote);
  }

  async getAllNotes(userId: string) {
    return this.noteRepository.getAllNotes(userId);
  }

  async getNoteById(noteId: string, userId: string) {
    const note = await this.noteRepository.getNoteById(noteId, userId);
    if (!note) {
      this.logger.error('[Note Service]: error in fetching note');
      return null;
    }
    return note;
  }
}
