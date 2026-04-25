export const GENRES = [
  'Fiction', 'Non-Fiction', 'Science', 'History',
  'Biography', 'Fantasy', 'Mystery', 'Self-Help', 'Technology', 'Art'
];

export const GENRE_EMOJIS = {
  Fiction: '📖', 'Non-Fiction': '📚', Science: '🔬',
  History: '🏛️', Biography: '👤', Fantasy: '✨',
  Mystery: '🔍', 'Self-Help': '💡', Technology: '💻', Art: '🎨'
};

export const SEED_BOOKS = [
  { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', genre: 'Fiction', year: 1925, isbn: '978-0743273565', pages: 180, rating: 4.1, available: true, description: 'A story of the mysteriously wealthy Jay Gatsby and his love for the beautiful Daisy Buchanan.', addedBy: 1 },
  { id: 2, title: 'Sapiens', author: 'Yuval Noah Harari', genre: 'History', year: 2011, isbn: '978-0062316097', pages: 443, rating: 4.4, available: true, description: 'A brief history of humankind from the Stone Age to the twenty-first century.', addedBy: 1 },
  { id: 3, title: 'Dune', author: 'Frank Herbert', genre: 'Fantasy', year: 1965, isbn: '978-0441013593', pages: 412, rating: 4.7, available: false, description: 'A landmark of science fiction, set in the distant future amidst a feudal interstellar society.', addedBy: 2 },
  { id: 4, title: 'Atomic Habits', author: 'James Clear', genre: 'Self-Help', year: 2018, isbn: '978-0735211292', pages: 320, rating: 4.6, available: true, description: 'An easy and proven way to build good habits and break bad ones.', addedBy: 1 },
  { id: 5, title: 'The Pragmatic Programmer', author: 'David Thomas', genre: 'Technology', year: 1999, isbn: '978-0135957059', pages: 352, rating: 4.5, available: true, description: 'Your journey to mastery in software development.', addedBy: 2 },
  { id: 6, title: 'Gone Girl', author: 'Gillian Flynn', genre: 'Mystery', year: 2012, isbn: '978-0307588371', pages: 422, rating: 3.9, available: true, description: 'A tale of a marriage gone terribly, brutally wrong.', addedBy: 1 },
  { id: 7, title: 'Brief History of Time', author: 'Stephen Hawking', genre: 'Science', year: 1988, isbn: '978-0553380163', pages: 212, rating: 4.2, available: false, description: 'An exploration of cosmology from the Big Bang to black holes.', addedBy: 2 },
  { id: 8, title: 'Steve Jobs', author: 'Walter Isaacson', genre: 'Biography', year: 2011, isbn: '978-1451648539', pages: 656, rating: 4.0, available: true, description: 'The exclusive biography of Steve Jobs based on over forty interviews.', addedBy: 1 },
  { id: 9, title: 'The Midnight Library', author: 'Matt Haig', genre: 'Fiction', year: 2020, isbn: '978-0525559474', pages: 304, rating: 4.2, available: true, description: 'Between life and death there is a library, and within that library the shelves go on forever.', addedBy: 2 },
  { id: 10, title: 'Clean Code', author: 'Robert C. Martin', genre: 'Technology', year: 2008, isbn: '978-0132350884', pages: 431, rating: 4.3, available: true, description: 'A handbook of agile software craftsmanship.', addedBy: 1 },
  { id: 11, title: '1984', author: 'George Orwell', genre: 'Fiction', year: 1949, isbn: '978-0451524935', pages: 328, rating: 4.5, available: true, description: 'A dystopian social science fiction novel about a totalitarian society.', addedBy: 1 },
  { id: 12, title: 'The Art of War', author: 'Sun Tzu', genre: 'History', year: -500, isbn: '978-1599869773', pages: 68, rating: 4.0, available: false, description: 'An ancient Chinese military treatise dating from the 5th century BC.', addedBy: 2 },
];

export const SEED_USERS = [
  { id: 1, name: 'Alice Johnson', email: 'alice@librarium.com', password: 'admin123', role: 'admin', joined: '2024-01-15', booksAdded: 7, borrowCount: 23 },
  { id: 2, name: 'Bob Smith', email: 'bob@librarium.com', password: 'user123', role: 'user', joined: '2024-03-22', booksAdded: 5, borrowCount: 11 },
];
