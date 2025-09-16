import { IntlProvider } from 'react-intl';
import tkTM from '../../shared/assets/lang/tk-TM.json';
import enUS from '../../shared/assets/lang/en-US.json';
import ruRU from '../../shared/assets/lang/ru-RU.json';
import { useAppStore } from '~shared/utils/store/appStore.ts';

const messages: any = {
  'tk-TM': tkTM,
  'en-US': enUS,
  'ru-RU': ruRU,
};

interface IntlProps {
  children: React.ReactNode;
}

export const Intl = ({ children }: IntlProps) => {
  const locale = useAppStore.use.locale();

  const Wrapper: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
    <span className={locale}>{children}</span>
  );

  let initLocaleType: 'tk' | 'en' | 'ru' = 'tk';
  if (locale === 'en-US') {
    initLocaleType = 'en';
  } else if (locale === 'ru-RU') {
    initLocaleType = 'ru';
  } else if (locale === 'tk-TM') {
    initLocaleType = 'tk';
  }

  return (
    <IntlProvider
      locale={initLocaleType}
      messages={messages[locale]}
      textComponent={Wrapper}
      onError={() => console.log('')}>
      {children}
    </IntlProvider>);
};
