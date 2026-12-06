import axios from "axios";
import type { Note, CreateNote, NotesResponse } from "@/types/note";

const apiKey = process.env.NEXT_PUBLIC_NOTEHUB_TOKEN;

const api = axios.create({
  baseURL:
    process.env.NEXT_PUBLIC_API_URL ?? "https://notehub-public.goit.study/api",
  headers: {
    "Content-Type": "application/json",
    Authorization: "Bearer " + apiKey,
  },
});

export const fetchNotes = async (
  search: string,
  page: number,
  tag?: string,
): Promise<NotesResponse> => {
  const params = {
    search,
    page,
    perPage: 12,
    tag: tag && tag.toLowerCase() !== "all" ? tag : undefined,
  };

  const { data } = await api.get<NotesResponse>("/notes", {
    params,
  });
  return data;
};

export const fetchTags = async (): Promise<string[]> => {
  return ["Todo", "Work", "Personal", "Meeting", "Shopping"];
};

export const createNote = async (payload: CreateNote): Promise<Note> => {
  const { data } = await api.post<Note>("/notes", payload);
  return data;
};

export const deleteNote = async (noteId: Note["id"]): Promise<Note> => {
  const { data } = await api.delete<Note>(`/notes/${noteId}`);
  return data;
};

export const fetchNoteById = async (noteId: Note["id"]): Promise<Note> => {
  const { data } = await api.get<Note>(`/notes/${noteId}`);
  return data;
};
