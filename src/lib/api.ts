// API helper functions

const BASE_URL = 'https://jsonplaceholder.typicode.com';

export interface ApiUser {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

export interface ApiError {
  message: string;
  status?: number;
}

// Generic fetch wrapper with error handling
async function fetchApi<T>(endpoint: string): Promise<T> {
  const response = await fetch(`${BASE_URL}${endpoint}`);
  
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  
  return response.json();
}

// Fetch all users
export async function fetchUsers(): Promise<ApiUser[]> {
  return fetchApi<ApiUser[]>('/users');
}

// Fetch single user by ID
export async function fetchUserById(id: number): Promise<ApiUser> {
  return fetchApi<ApiUser>(`/users/${id}`);
}

// Get unique companies from users
export function getUniqueCompanies(users: ApiUser[]): string[] {
  const companies = new Set(users.map(user => user.company.name));
  return Array.from(companies);
}

// Get unique cities from users
export function getUniqueCities(users: ApiUser[]): string[] {
  const cities = new Set(users.map(user => user.address.city));
  return Array.from(cities);
}

// Search users by name or email
export function searchUsers(users: ApiUser[], query: string): ApiUser[] {
  const lowerQuery = query.toLowerCase().trim();
  if (!lowerQuery) return users;
  
  return users.filter(
    user =>
      user.name.toLowerCase().includes(lowerQuery) ||
      user.email.toLowerCase().includes(lowerQuery)
  );
}

// Sort users
export type SortOrder = 'asc' | 'desc';
export type SortField = 'name' | 'email' | 'company';

export function sortUsers(
  users: ApiUser[],
  field: SortField,
  order: SortOrder
): ApiUser[] {
  return [...users].sort((a, b) => {
    let valueA: string;
    let valueB: string;
    
    switch (field) {
      case 'name':
        valueA = a.name;
        valueB = b.name;
        break;
      case 'email':
        valueA = a.email;
        valueB = b.email;
        break;
      case 'company':
        valueA = a.company.name;
        valueB = b.company.name;
        break;
      default:
        valueA = a.name;
        valueB = b.name;
    }
    
    const comparison = valueA.localeCompare(valueB);
    return order === 'asc' ? comparison : -comparison;
  });
}
