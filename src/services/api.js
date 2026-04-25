import { ls } from '../utils/storage';
import { SEED_BOOKS, SEED_USERS } from '../utils/constants';

// Initialize storage with seed data if empty
if (!ls.get('lib_books', null)) ls.set('lib_books', SEED_BOOKS);
if (!ls.get('lib_users', null)) ls.set('lib_users', SEED_USERS);

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

export const api = {
  // ── Books ──────────────────────────────────────────
  async getBooks() {
    await delay(300);
    return ls.get('lib_books', []);
  },

  async getBook(id) {
    await delay(200);
    const books = ls.get('lib_books', []);
    const book = books.find((b) => b.id === +id);
    if (!book) throw new Error('Book not found');
    return book;
  },

  async createBook(data) {
    await delay(400);
    const books = ls.get('lib_books', []);
    const user = ls.get('lib_auth', null);
    const newBook = {
      ...data,
      id: Date.now(),
      rating: parseFloat(data.rating) || 4.0,
      available: true,
      addedBy: user?.id || 1,
    };
    books.unshift(newBook);
    ls.set('lib_books', books);
    return newBook;
  },

  async updateBook(id, data) {
    await delay(400);
    const books = ls.get('lib_books', []);
    const index = books.findIndex((b) => b.id === +id);
    if (index < 0) throw new Error('Book not found');
    books[index] = { ...books[index], ...data };
    ls.set('lib_books', books);
    return books[index];
  },

  async deleteBook(id) {
    await delay(300);
    const books = ls.get('lib_books', []);
    ls.set('lib_books', books.filter((b) => b.id !== +id));
  },

  // ── Auth ───────────────────────────────────────────
  async login(email, password) {
    await delay(500);
    const users = ls.get('lib_users', []);
    const user = users.find((u) => u.email === email && u.password === password);
    if (!user) throw new Error('Invalid email or password');
    const { password: _, ...safe } = user;
    ls.set('lib_auth', safe);
    return safe;
  },

  async register(data) {
    await delay(500);
    const users = ls.get('lib_users', []);
    if (users.find((u) => u.email === data.email)) {
      throw new Error('Email already registered');
    }
    const newUser = {
      ...data,
      id: Date.now(),
      role: 'user',
      joined: new Date().toISOString().slice(0, 10),
      booksAdded: 0,
      borrowCount: 0,
    };
    users.push(newUser);
    ls.set('lib_users', users);
    const { password: _, ...safe } = newUser;
    ls.set('lib_auth', safe);
    return safe;
  },

  logout() {
    ls.set('lib_auth', null);
  },

  // ── Users ──────────────────────────────────────────
  async getUsers() {
    await delay(200);
    return ls.get('lib_users', []).map(({ password: _, ...u }) => u);
  },
};
