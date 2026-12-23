jest.mock('expo-localization', () => ({
  getLocales: () => [{ languageTag: 'es-CO', languageCode: 'es', regionCode: 'CO' }],
}));
