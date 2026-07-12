export interface Point {
  x: number;
  y: number;
}

export interface Polygon {
  id: number;
  points: Point[];
}

export interface AnnotatedImage {
  id: number;
  image: string;
  uploaded_at: string;
  polygons: Polygon[];
}
