import { User } from '../types';

const USERS_KEY = 'hoasen_users';
const SESSION_KEY = 'hoasen_session';

// Simulating a backend network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const login = async (username: string, password: string): Promise<User> => {
  await delay(800); // Simulate API latency
  
  try {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '{}');
    const user = users[username];

    if (user && user.password === password) {
      const sessionUser: User = { username, name: user.name };
      localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
      return sessionUser;
    }
  } catch (e) {
    console.error("Auth Error", e);
  }
  
  throw new Error('Invalid username or password');
};

export const register = async (username: string, password: string, name: string): Promise<User> => {
  await delay(1000); // Simulate API latency
  
  const users = JSON.parse(localStorage.getItem(USERS_KEY) || '{}');
  
  if (users[username]) {
    throw new Error('Username already exists');
  }

  // Save new user to "Database"
  users[username] = { password, name };
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  
  // Auto login after register
  const sessionUser: User = { username, name };
  localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
  return sessionUser;
};

export const logout = async () => {
  await delay(200);
  localStorage.removeItem(SESSION_KEY);
};

export const getCurrentUser = (): User | null => {
  const session = localStorage.getItem(SESSION_KEY);
  return session ? JSON.parse(session) : null;
};