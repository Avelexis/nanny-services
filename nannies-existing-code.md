
========================================
FILE: src/features/favorites/services/favoritesService.ts
========================================

========================================
FILE: src/features/favorites/store/favoritesStore.ts
========================================

========================================
FILE: src/features/nannies/services/nanniesService.ts
========================================

========================================
FILE: src/features/nannies/store/nanniesStore.ts
========================================

========================================
FILE: src/features/nannies/utils/sortNannies.ts
========================================

========================================
FILE: src/types/appointment.types.ts
========================================

========================================
FILE: src/types/nanny.types.ts
========================================

========================================
FILE: src/types/user.types.ts
========================================
export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  createdAt: number;
}

export interface UserDatabaseRecord extends UserProfile {
  favorites: Record<string, true>;
}
