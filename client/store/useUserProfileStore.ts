import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { UserProfile } from "../types";

interface UserProfileState {
  profile: UserProfile | null;
  loading: boolean;
  error: string | null;

  // Actions
  setProfile: (profile: UserProfile) => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  clearProfile: () => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useUserProfileStore = create<UserProfileState>()(
  persist(
    (set, get) => ({
      profile: null,
      loading: false,
      error: null,

      setProfile: (profile) => {
        set({
          profile: {
            ...profile,
            updatedAt: new Date().toISOString(),
          },
          loading: false,
          error: null,
        });
      },

      updateProfile: (updates) => {
        const currentProfile = get().profile;
        if (!currentProfile) return;

        set({
          profile: {
            ...currentProfile,
            ...updates,
            updatedAt: new Date().toISOString(),
          },
          loading: false,
          error: null,
        });
      },

      clearProfile: () => {
        set({ profile: null, loading: false, error: null });
      },

      setLoading: (loading) => {
        set({ loading });
      },

      setError: (error) => {
        set({ error, loading: false });
      },
    }),
    {
      name: "user-profile-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);