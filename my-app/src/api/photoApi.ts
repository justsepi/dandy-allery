import axios from "axios";
import type { GalleryItem } from "../utils/data";

export const API_BASE = "http://localhost:4000";

const api = axios.create({
  baseURL: API_BASE,
});

export const getImageUrl = (img: string) =>
  img.startsWith("/uploads/") ? `${API_BASE}${img}` : img;

export const getPhotos = async (): Promise<GalleryItem[]> => {
  const { data } = await api.get<GalleryItem[]>("/photos");
  return data;
};

export const createPhoto = async (
  file: File,
  metadata: { title?: string; description?: string; author?: string } = {},
): Promise<GalleryItem> => {
  const formData = new FormData();
  formData.append("image", file);
  formData.append("title", metadata.title ?? file.name);
  formData.append("description", metadata.description ?? "upload Image");
  formData.append("author", metadata.author ?? "@you");

  const { data } = await api.post<GalleryItem>("/photos", formData);
  return data;
};

export const updatePhoto = async (
  id: string,
  updates: Partial<GalleryItem>,
  newFile?: File,
): Promise<GalleryItem> => {
  if (newFile) {
    const formData = new FormData();
    formData.append("image", newFile);
    if (updates.title !== undefined) formData.append("title", updates.title);
    if (updates.description !== undefined)
      formData.append("description", updates.description);
    if (updates.author !== undefined) formData.append("author", updates.author);
    if (updates.featured !== undefined)
      formData.append("featured", String(updates.featured));

    const { data } = await api.patch<GalleryItem>(`/photos/${id}`, formData);
    return data;
  }

  const { data } = await api.patch<GalleryItem>(`/photos/${id}`, updates);
  return data;
};

export const deletePhoto = async (id: string): Promise<void> => {
  await api.delete(`/photos/${id}`);
};
