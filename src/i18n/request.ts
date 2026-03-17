import { getRequestConfig } from 'next-intl/server';
 
// Can be imported from a shared config
const locales = ['en', 'zh'] as const;
 
export default getRequestConfig(async ({ locale }) => {
  // Validate that the incoming `locale` parameter is valid
  // Default to 'zh' if locale is undefined or not in the list
  const validLocale = locale && locales.includes(locale as any) ? locale : 'zh';
 
  return {
    locale: validLocale,
    messages: (await import(`./locales/${validLocale}.json`)).default
  };
});