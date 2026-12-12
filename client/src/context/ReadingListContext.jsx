import { createContext, useContext, useEffect, useReducer } from 'react';

const STORAGE_KEY = 'athenaeum_reading_list';

const ReadingListContext = createContext(null);

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { items: [] };
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? { items: parsed } : { items: [] };
  } catch {
    return { items: [] };
  }
}

export function readingListReducer(state, action) {
  switch (action.type) {
    case 'ADD_BOOK': {
      const book = action.payload;
      if (!book || book.id == null) return state;
      if (state.items.some((item) => item.id === book.id)) {
        return state;
      }
      return {
        ...state,
        items: [...state.items, book],
      };
    }
    case 'REMOVE_BOOK': {
      const bookId = action.payload;
      return {
        ...state,
        items: state.items.filter((item) => item.id !== bookId),
      };
    }
    case 'CLEAR_LIST':
      return {
        ...state,
        items: [],
      };
    case 'MERGE_LIST': {
      const incoming = Array.isArray(action.payload) ? action.payload : [];
      const existingIds = new Set(state.items.map((item) => item.id));
      const merged = [...state.items];
      for (const book of incoming) {
        if (book && book.id != null && !existingIds.has(book.id)) {
          existingIds.add(book.id);
          merged.push(book);
        }
      }
      return {
        ...state,
        items: merged,
      };
    }
    default:
      return state;
  }
}

export function ReadingListProvider({ children }) {
  const [state, dispatch] = useReducer(readingListReducer, undefined, loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    } catch {
      // Ignore storage quota or serialization errors
    }
  }, [state.items]);

  const addBook = (book) => dispatch({ type: 'ADD_BOOK', payload: book });
  const removeBook = (bookId) => dispatch({ type: 'REMOVE_BOOK', payload: bookId });
  const clearList = () => dispatch({ type: 'CLEAR_LIST' });
  const mergeList = (books) => dispatch({ type: 'MERGE_LIST', payload: books });

  return (
    <ReadingListContext.Provider
      value={{
        items: state.items,
        count: state.items.length,
        dispatch,
        addBook,
        removeBook,
        clearList,
        mergeList,
      }}
    >
      {children}
    </ReadingListContext.Provider>
  );
}

export function useReadingList() {
  const ctx = useContext(ReadingListContext);
  if (!ctx) {
    throw new Error('useReadingList must be used within a ReadingListProvider');
  }
  return ctx;
}

