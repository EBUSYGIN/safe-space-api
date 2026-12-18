export class Note {
  content: string;
  title: string;
  date: Date;
  userId: string;
  tags: string[];

  constructor(content: string, title: string, date: Date, userId: string, tags: string[]) {
    this.content = content;
    this.title = title;
    this.date = date;
    this.userId = userId;
    this.tags = [...tags];
  }
}

export type SavedNote = Note & {
  id: string;
  createdAt: Date;
  updatedAt: Date;
};
