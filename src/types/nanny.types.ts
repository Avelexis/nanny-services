export interface NannyReview {
  reviewer: string;
  rating: number;
  comment: string;
}

export interface Nanny {
  id: string;
  name: string;
  avatar_url: string;
  birthday: string;
  experience: string;
  reviews: NannyReview[];
  education: string;
  kids_age: string;
  price_per_hour: number;
  location: string;
  about: string;
  characters: string[];
  rating: number;
}
