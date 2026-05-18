import axios from 'axios';
import type { Note, PostNote } from '../types/note';

interface FetchNotesResponse {
  notes: Note[],
  totalPages: number,
}

const myKey = import.meta.env.VITE_NOTEHUB_TOKEN;
const BASE_URL = 'https://notehub-public.goit.study/api';

const fetchNotes = async (searchWord: string, currentPage: number) => {
  const response = await axios.get<FetchNotesResponse>(
    `${BASE_URL}/notes`,
    {
      params: {
        search: searchWord,
        page: currentPage,
        perPage: 12,
      },
      headers: {
        Authorization: `Bearer ${myKey}`,
      },
    }
  )

  return response.data
}

const createNote = async (newToDo: PostNote) => {
  const response = await axios.post(
    `${BASE_URL}/notes`,
    newToDo,
    {
      headers: {
        Authorization: `Bearer ${myKey}`,
      }
    },
  )
  return response.status === 204 || response.status === 200;
}

const deleteNote = async (id: string) => {
  const response = await axios.delete(
    `${BASE_URL}/notes/${id}`,
    {
      headers: {
        Authorization: `Bearer ${myKey}`,
      }
    },
  )
  return response.status === 204 || response.status === 200;
}

export {fetchNotes, createNote, deleteNote}