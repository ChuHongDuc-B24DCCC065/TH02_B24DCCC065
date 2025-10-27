export interface News {
  id: number;
  title: string;
  authors?: {
    name: string;
  }[];
  url: string;
  image_url: string;
  summary: string;
  published_at: string;
}
