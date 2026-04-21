export interface PDF {
  id: string;
  title: string;
  description: string;
  price: number;
  rating: number;
  download_count: number;
  seller_name: string;
  seller_avatar: string;
  thumbnail_url: string;
  category: string;
  file_url: string;
  created_at: string;
  reviews?: Review[];
}

export interface Review {
  id: string;
  user_name: string;
  user_avatar: string;
  rating: number;
  comment: string;
  created_at: string;
}
