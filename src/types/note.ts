export type NoteTag = 'Todo' | 'Work' | 'Personal' | 'Meeting' | 'Shopping';

export interface PostNote {
  title: string,
  content: string,
  tag: NoteTag,
}

export interface Note extends PostNote{
  id: string,
  createdAt: string,
  updatedAt: string,
}
