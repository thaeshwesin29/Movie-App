import Constants from 'expo-constants';

type Extra = {
  appwriteProjectId?: string;
  appwriteDatabaseId?: string;
  appwriteCollectionId?: string;
  appwritePlatform?: string;
  appwriteEndpoint?: string;
  movieApiKey?: string;
};

function getExtra(): Extra {
  const expoConfig = Constants.expoConfig as { extra?: Extra } | null;
  const manifest = Constants.manifest as { extra?: Extra } | null;
  const manifest2 = Constants.manifest2 as
    | { extra?: { expoClient?: { extra?: Extra } } }
    | null;

  return (
    expoConfig?.extra ??
    manifest?.extra ??
    manifest2?.extra?.expoClient?.extra ??
    {}
  );
}

function readEnv(
  publicKey: string,
  extraKey: keyof Extra,
  fallback = '',
): string {
  const extra = getExtra();
  const fromProcess = process.env[publicKey];
  const fromExtra = extra[extraKey];

  return (fromProcess || fromExtra || fallback).replace(/^"|"$/g, '').trim();
}

// Fallbacks match .env / app.json so the app works even if Metro hasn't
// inlined EXPO_PUBLIC_* yet (common after config changes without -c restart).
export const ENV = {
  MOVIE_API_KEY: readEnv(
    'EXPO_PUBLIC_MOVIE_API_KEY',
    'movieApiKey',
    'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkYmIyMDkzMGVhNjc2ZDcxMzAzMDY1ZjMwZmI4NGZmZCIsIm5iZiI6MTc4NjQxMDk1NC41NjQ5OTk4LCJzdWIiOiI2YTdhNzdjYWQ3ZDhjZDk3MTQyYTNiOGEiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.vuu3Vd4vQHbp37ObG9yh6Vni7Vo3j9qDPDu8iH0NS1E',
  ),
  APPWRITE_ENDPOINT: readEnv(
    'EXPO_PUBLIC_APPWRITE_ENDPOINT',
    'appwriteEndpoint',
    'https://cloud.appwrite.io/v1',
  ),
  APPWRITE_PROJECT_ID: readEnv(
    'EXPO_PUBLIC_APPWRITE_PROJECT_ID',
    'appwriteProjectId',
    '6a79ac96002c2e78e74e',
  ),
  APPWRITE_DATABASE_ID: readEnv(
    'EXPO_PUBLIC_APPWRITE_DATABASE_ID',
    'appwriteDatabaseId',
    '6a7a99fd002e670c90a8',
  ),
  APPWRITE_COLLECTION_ID: readEnv(
    'EXPO_PUBLIC_APPWRITE_COLLECTION_ID',
    'appwriteCollectionId',
    '67ac6b7c003c78a5862b',
  ),
  APPWRITE_PLATFORM: readEnv(
    'EXPO_PUBLIC_APPWRITE_PLATFORM',
    'appwritePlatform',
    'com.mobilemovieapp',
  ),
};
