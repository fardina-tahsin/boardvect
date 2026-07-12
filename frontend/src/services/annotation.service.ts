import { apiRequest } from './api';

export interface ImageAsset {
  id: number;
  image: string;
  uploaded_at: string;
  polygons: { id: number; points: { x: number; y: number }[] }[];
}

export interface PolygonResponse {
  id: number;
  points: { x: number; y: number }[];
}

export const annotationService = {
  fetchImages: () =>
    apiRequest<ImageAsset[]>('/api/annotations/images/'),

  uploadImage: (file: File) => {
    const formData = new FormData();
    formData.append('image', file);
    return apiRequest<ImageAsset>('/api/annotations/images/', {
      method: 'POST',
      body: formData,
    }, true);
  },

  savePolygon: (imageId: number, points: { x: number; y: number }[]) =>
    apiRequest<PolygonResponse>(`/api/annotations/images/${imageId}/polygons/`, {
      method: 'POST',
      body: JSON.stringify({ points }),
    }),

  deletePolygon: (polygonId: number) =>
    apiRequest<void>(`/api/annotations/polygons/${polygonId}/`, {
      method: 'DELETE',
    }),

  deleteImage: (imageId: number) =>
    apiRequest<void>(`/api/annotations/images/${imageId}/`, {
      method: 'DELETE',
    }),
};
