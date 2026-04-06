import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

const STORAGE_KEY = "gamehub-library";

interface LibraryContextValue {
  libraryIds: number[];
  addToLibrary: (gameId: number) => void;
  removeFromLibrary: (gameId: number) => void;
  toggleLibrary: (gameId: number) => void;
  isInLibrary: (gameId: number) => boolean;
}

const LibraryContext = createContext<LibraryContextValue | undefined>(undefined);

const readStoredLibrary = () => {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const rawValue = window.localStorage.getItem(STORAGE_KEY);
    if (!rawValue) {
      return [];
    }

    const parsedValue = JSON.parse(rawValue);
    if (!Array.isArray(parsedValue)) {
      return [];
    }

    return parsedValue.filter((value): value is number => typeof value === "number");
  } catch {
    return [];
  }
};

const LibraryProvider = ({ children }: { children: ReactNode }) => {
  const [libraryIds, setLibraryIds] = useState<number[]>([]);

  useEffect(() => {
    setLibraryIds(readStoredLibrary());
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(libraryIds));
  }, [libraryIds]);

  const value = useMemo<LibraryContextValue>(
    () => ({
      libraryIds,
      addToLibrary: (gameId) => {
        setLibraryIds((currentIds) =>
          currentIds.includes(gameId) ? currentIds : [...currentIds, gameId]
        );
      },
      removeFromLibrary: (gameId) => {
        setLibraryIds((currentIds) => currentIds.filter((id) => id !== gameId));
      },
      toggleLibrary: (gameId) => {
        setLibraryIds((currentIds) =>
          currentIds.includes(gameId)
            ? currentIds.filter((id) => id !== gameId)
            : [...currentIds, gameId]
        );
      },
      isInLibrary: (gameId) => libraryIds.includes(gameId),
    }),
    [libraryIds]
  );

  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>;
};

const useLibrary = () => {
  const context = useContext(LibraryContext);

  if (!context) {
    throw new Error("useLibrary must be used within a LibraryProvider");
  }

  return context;
};

export { LibraryProvider, useLibrary };
