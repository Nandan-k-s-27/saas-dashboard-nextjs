// Auth helper functions for fake authentication

const TOKEN_KEY = 'auth_token';
const USER_KEY = 'user_data';

export interface User {
  email: string;
  name: string;
}

export const login = (email: string, name: string = 'User'): void => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(TOKEN_KEY, 'fake_jwt_token_' + Date.now());
    localStorage.setItem(USER_KEY, JSON.stringify({ email, name }));
  }
};

export const logout = (): void => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }
};

export const isAuthenticated = (): boolean => {
  if (typeof window !== 'undefined') {
    return !!localStorage.getItem(TOKEN_KEY);
  }
  return false;
};

export const getToken = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem(TOKEN_KEY);
  }
  return null;
};

export const getUser = (): User | null => {
  if (typeof window !== 'undefined') {
    const userData = localStorage.getItem(USER_KEY);
    if (userData) {
      try {
        return JSON.parse(userData);
      } catch {
        return null;
      }
    }
  }
  return null;
};

export const updateUser = (user: Partial<User>): void => {
  if (typeof window !== 'undefined') {
    const currentUser = getUser();
    if (currentUser) {
      const updatedUser = { ...currentUser, ...user };
      localStorage.setItem(USER_KEY, JSON.stringify(updatedUser));
    }
  }
};
