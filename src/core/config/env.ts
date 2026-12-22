const apiUrl = process.env.EXPO_PUBLIC_API_URL ?? '';

export const env = {
  apiUrl,
  useMockApi: process.env.EXPO_PUBLIC_USE_MOCK_API === 'true' || apiUrl.length === 0,
} as const;
