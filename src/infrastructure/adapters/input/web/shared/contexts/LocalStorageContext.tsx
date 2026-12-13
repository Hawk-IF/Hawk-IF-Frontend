import {
  type ReactNode,
  type Dispatch,
  type SetStateAction,
  createContext,
  useContext,
  useCallback,
} from "react";
import { useLocalStorage as useLocalStorageUseHooks } from "usehooks-ts";

export const STORAGE_KEYS = {
  QUICK_ACCESS: "hawkif:routes:quick-access",
} as const;

type LocalStorageContextData = {
  // Quick Access
  quickAccessIds: (string | null)[];
  setQuickAccessIds: Dispatch<SetStateAction<(string | null)[]>>;
  removeQuickAccessIds: () => void;

  clearAllStorage: () => void;
};

type LocalStorageProviderProps = {
  children: ReactNode;
};

const LocalStorageContext = createContext<LocalStorageContextData | null>(null);

export const LocalStorageProvider = ({
  children,
}: LocalStorageProviderProps) => {
  const [quickAccessIds, setQuickAccessIds, removeQuickAccessIds] =
    useLocalStorageUseHooks<(string | null)[]>(STORAGE_KEYS.QUICK_ACCESS, [
      null,
      null,
      null,
      null,
    ]);

  const clearAllStorage = useCallback(() => {
    removeQuickAccessIds();
  }, [removeQuickAccessIds]);

  return (
    <LocalStorageContext.Provider
      value={{
        quickAccessIds,
        setQuickAccessIds,
        removeQuickAccessIds,
        clearAllStorage,
      }}
    >
      {children}
    </LocalStorageContext.Provider>
  );
};

export const useLocalStorage = () => {
  const context = useContext(LocalStorageContext);

  if (!context) {
    throw new Error(
      "useLocalStorage deve ser usado dentro de um LocalStorageProvider",
    );
  }
  return context;
};
