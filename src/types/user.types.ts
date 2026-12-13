export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  createdAt: number;
}

export interface UserDatabaseRecord extends UserProfile {
  favorites: Record<string, true>;
}
