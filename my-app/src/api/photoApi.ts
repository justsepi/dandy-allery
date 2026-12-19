import axios from "axios";
import { type GalleryItem } from "../utils/data";

// export interface PhotoItem {
//   id: string;
//   order: number;
//   img: string;
//   title: string;
//   description: string;
//   author: string;
//   featured?: boolean;
// }

const api = axios.create({
  baseURL: "http://localhost:4000",
});

export const getPhotos = async (): Promise<GalleryItem[]> => {
  const { data } = await api.get<GalleryItem[]>("/photos");
  return data;
};

export const createPhoto = async (
  newPhoto: Omit<GalleryItem, "id">,
): Promise<GalleryItem> => {
  const { data } = await api.post<GalleryItem>("/photos", newPhoto);
  return data;
};

export const updatePhoto = async (
  id: string,
  updates: Partial<GalleryItem>,
): Promise<GalleryItem> => {
  const { data } = await api.patch<GalleryItem>(`/photos/${id}`, updates);
  return data;
};

export const deletePhoto = async (id: string): Promise<void> => {
  await api.delete(`/photos/${id}`);
};
