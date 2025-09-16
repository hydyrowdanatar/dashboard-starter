import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { createSelectors } from '~shared/lib/zustand';
import { DEFAULT_LOCALE, LOCALE_CONFIG, LocaleTypeEnum } from '~shared/utils/constant';


interface AppState {
  locale: string;

  setLocale: (locale: string) => void;
}


function getStoredItem<T>(key: string, defaultValue: T, validator: any): T {
  const storedValue = localStorage.getItem(key);
  return validator.safeParse(storedValue).success ? (storedValue as T) : defaultValue;
}

function createAppState(set: (state: Partial<AppState>) => void): AppState {

  return {
    locale: getStoredItem(LOCALE_CONFIG, DEFAULT_LOCALE, LocaleTypeEnum),


    setLocale: (locale) => {
      localStorage.setItem(LOCALE_CONFIG, locale);
      set({ locale });
    },
  };
}


const store = create<AppState>()(
  devtools((set) => createAppState(set), { name: 'AppStore' }),
);
export const useAppStore = createSelectors(store);